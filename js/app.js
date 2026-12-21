(function () {
  var S, R, RS, ST, IM;
  var form, resumoEl, avisoEl, solicitacaoEl, revisaoEl;
  var telaInicio, telaFormulario, btnContinuar;
  var timerSalvar = null;
  var armado = false;
  var timerArmado = null;

  function $(id) { return document.getElementById(id); }

  function iniciar() {
    S = SNC.schema; R = SNC.render; RS = SNC.resumo; ST = SNC.storage; IM = SNC.importar;
    form = $('formulario');
    resumoEl = $('resumoTexto');
    avisoEl = $('aviso');
    solicitacaoEl = $('solicitacao');
    revisaoEl = $('revisao');
    telaInicio = $('telaInicio');
    telaFormulario = $('telaFormulario');
    btnContinuar = $('btnContinuar');

    R.montar(form);
    ligarEventos();
    restaurar();
    atualizarInicio();
    registrarSW();
  }

  function ligarEventos() {
    $('btnNova').addEventListener('click', novaVisita);
    btnContinuar.addEventListener('click', function () { mostrar('formulario'); });
    $('btnVoltar').addEventListener('click', function (e) { e.preventDefault(); salvarAgora(); mostrar('inicio'); });
    $('irInicio').addEventListener('click', function (e) { e.preventDefault(); salvarAgora(); mostrar('inicio'); });
    $('btnGerar').addEventListener('click', gerar);
    $('btnCopiar').addEventListener('click', copiar);
    $('btnLimpar').addEventListener('click', limparComConfirmacao);
    $('btnImportar').addEventListener('click', importar);
    $('importarTexto').addEventListener('paste', colarPagina);
    revisaoEl.addEventListener('change', aoRevisar);

    form.addEventListener('input', agendarSalvar);
    form.addEventListener('change', function (e) {
      if (e.target && e.target.name === 'autoPreencher' && e.target.checked) copiarRegional();
      agendarSalvar();
    });
    solicitacaoEl.addEventListener('input', agendarSalvar);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    window.addEventListener('beforeunload', function () { if (timerSalvar) salvarAgora(); });
  }

  function mostrar(tela) {
    telaInicio.hidden = tela !== 'inicio';
    telaFormulario.hidden = tela !== 'formulario';
    window.scrollTo(0, 0);
  }

  function aviso(msg, tipo) {
    avisoEl.textContent = msg;
    avisoEl.className = tipo || '';
  }

  function novaVisita() {
    if (ST.existe() && confirm('Descartar o rascunho salvo e começar uma nova visita?')) {
      limparTudo();
    }
    mostrar('formulario');
  }

  function atualizarInicio() {
    var r = ST.carregar();
    btnContinuar.hidden = !r;
    if (r && r.salvoEm) {
      var d = new Date(r.salvoEm);
      btnContinuar.textContent = 'Continuar rascunho (' + d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + ')';
    } else {
      btnContinuar.textContent = 'Continuar rascunho';
    }
  }

  function agendarSalvar() {
    clearTimeout(timerSalvar);
    timerSalvar = setTimeout(salvarAgora, 400);
  }

  function salvarAgora() {
    clearTimeout(timerSalvar);
    timerSalvar = null;
    var dados = { solicitacao: solicitacaoEl.value.trim(), valores: lerDados() };
    ST.salvar(dados);
    atualizarInicio();
  }

  function restaurar() {
    var r = ST.carregar();
    if (!r) return;
    var d = r.dados || {};
    if (d.solicitacao) solicitacaoEl.value = d.solicitacao;
    if (d.valores) preencher(d.valores);
  }

  function lerDados() {
    var d = {};
    S.campos().forEach(function (c) {
      if (c.tipo === 'arquivo') {
        var el = $(c.id);
        if (el && el.files && el.files[0]) d[c.id] = el.files[0].name;
        return;
      }
      if (c.tipo === 'radio') {
        var m = form.querySelector('input[name="' + c.id + '"]:checked');
        if (m) d[c.id] = m.value;
      } else if (c.tipo === 'checkbox') {
        var arr = Array.prototype.slice.call(form.querySelectorAll('input[name="' + c.id + '"]:checked')).map(function (x) { return x.value; });
        if (arr.length) d[c.id] = arr;
      } else {
        var campo = $(c.id);
        if (campo && campo.value.trim()) d[c.id] = campo.value.trim();
      }
    });
    return d;
  }

  function marcarOpcao(raiz, nome, valor) {
    var els = raiz.querySelectorAll('input[name="' + nome + '"]');
    for (var i = 0; i < els.length; i++) {
      if (els[i].value === valor) els[i].checked = true;
    }
  }

  function preencher(dados) {
    S.campos().forEach(function (c) {
      var v = dados[c.id];
      if (v == null) return;
      if (c.tipo === 'radio') {
        marcarOpcao(form, c.id, v);
      } else if (c.tipo === 'checkbox') {
        (Array.isArray(v) ? v : [v]).forEach(function (x) { marcarOpcao(form, c.id, x); });
      } else if (c.tipo !== 'arquivo') {
        var el = $(c.id);
        if (el) el.value = v;
      }
    });
  }

  function copiarRegional() {
    S.campos().forEach(function (c) {
      if (!c.copiaPara) return;
      if (c.tipo === 'radio') {
        var m = form.querySelector('input[name="' + c.id + '"]:checked');
        if (m) marcarOpcao(form, c.copiaPara, m.value);
        return;
      }
      var origem = $(c.id);
      var destino = $(c.copiaPara);
      if (!origem || !destino) return;
      if (destino.type === 'radio') marcarOpcao(form, c.copiaPara, origem.value);
      else destino.value = origem.value;
    });
  }

  function gerar() {
    var dados = lerDados();
    var texto = RS.gerar(dados, { solicitacao: solicitacaoEl.value.trim() });
    resumoEl.value = texto;
    salvarAgora();

    var vistos = {};
    S.obrigatorios().forEach(function (c) { vistos[c.rotulo] = (vistos[c.rotulo] || 0) + 1; });
    var falta = S.obrigatorios().filter(function (c) {
      var v = dados[c.id];
      return Array.isArray(v) ? !v.length : !(v && String(v).trim());
    }).map(function (c) {
      if (vistos[c.rotulo] > 1) return c.rotulo + ' (' + (c.subsecaoTitulo || c.secaoTitulo) + ')';
      return c.rotulo;
    });

    if (!texto) aviso('Preencha o formulário antes de gerar o resumo.', 'erro');
    else if (falta.length) aviso('Resumo gerado. Ainda faltam campos obrigatórios: ' + falta.join(' | '), 'erro');
    else aviso('Resumo gerado.', 'ok');
  }

  function copiar() {
    if (!resumoEl.value) { aviso('Gere o resumo antes de copiar.', 'erro'); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(resumoEl.value).then(function () {
        aviso('Resumo copiado.', 'ok');
      }, function () {
        copiarAlternativa();
      });
    } else {
      copiarAlternativa();
    }
  }

  function copiarAlternativa() {
    resumoEl.focus();
    resumoEl.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    if (ok) {
      try { resumoEl.setSelectionRange(0, 0); } catch (e) { /* seleção parcial */ }
    }
    aviso(ok ? 'Resumo copiado.' : 'Pressione Ctrl+C para copiar.', ok ? 'ok' : 'erro');
  }

  function limparComConfirmacao(e) {
    var b = e.target;
    if (!armado) {
      armado = true;
      b.textContent = 'Clique de novo para apagar tudo';
      timerArmado = setTimeout(function () {
        armado = false;
        b.textContent = 'Limpar formulário';
      }, 4000);
      return;
    }
    clearTimeout(timerArmado);
    armado = false;
    b.textContent = 'Limpar formulário';
    limparTudo();
    aviso('Formulário limpo.', 'ok');
    window.scrollTo(0, 0);
  }

  function limparTudo() {
    form.reset();
    resumoEl.value = '';
    solicitacaoEl.value = '';
    $('importarTexto').value = '';
    form.querySelectorAll('.revisar').forEach(function (el) { el.classList.remove('revisar'); });
    revisaoEl.innerHTML = '';
    revisaoEl.hidden = true;
    ST.limpar();
    atualizarInicio();
  }

  function marcarRevisar(ids) {
    form.querySelectorAll('.revisar').forEach(function (el) { el.classList.remove('revisar'); });
    (ids || []).forEach(function (id) {
      var el = form.querySelector('[data-campo="' + id + '"]');
      if (el) el.classList.add('revisar');
    });
  }

  function importar() {
    var caixa = $('importarTexto');
    var txt = caixa.value.trim();
    if (!txt) { aviso('Cole os dados antes de importar.', 'erro'); return; }
    var res = null;
    if (txt.charAt(0) === '[' || txt.charAt(0) === '{') res = IM.dados(txt);
    else if (/^\s*</.test(txt)) res = IM.pagina(txt);
    else res = IM.texto(txt);
    if (!res) { aviso('Não consegui entender os dados colados.', 'erro'); return; }
    caixa.value = '';
    aplicar(res);
  }

  function aplicar(res) {
    preencher(res.valores);
    marcarRevisar(res.revisar);
    mostrarRevisao(res.revisar);
    if (form.querySelector('input[name="autoPreencher"]:checked')) copiarRegional();
    salvarAgora();
    var n = Object.keys(res.valores).length;
    if (!n && !res.revisar.length) aviso('Nenhum campo reconhecido nos dados colados.', 'erro');
    else if (res.revisar.length) aviso('Importado: ' + n + ' campo(s). Revise os ' + res.revisar.length + ' campo(s) pendente(s) abaixo.', 'alerta');
    else aviso('Importado: ' + n + ' campo(s) preenchido(s).', 'ok');
  }

  function colarPagina(e) {
    var dt = e.clipboardData;
    if (!dt) return;
    var html = dt.getData('text/html');
    if (!html) return;
    e.preventDefault();
    var res = IM.pagina(html, dt.getData('text/plain'));
    if (res && (Object.keys(res.valores).length || res.revisar.length)) {
      $('importarTexto').value = '';
      aplicar(res);
    } else {
      $('importarTexto').value = dt.getData('text/plain') || '';
      aviso('Não consegui ler a página colada; usei o texto. Clique em Importar.', 'erro');
    }
  }

  function mostrarRevisao(ids) {
    revisaoEl.innerHTML = '';
    if (!ids || !ids.length) { revisaoEl.hidden = true; return; }
    revisaoEl.hidden = false;
    var contagem = {};
    S.campos().forEach(function (c) { contagem[c.rotulo] = (contagem[c.rotulo] || 0) + 1; });
    var html = '<h2 class="revisaoTitulo">Revisar opções marcadas no site</h2><p class="nota">Marque o que estava selecionado. Isso completa os campos que a importação não conseguiu identificar.</p>';
    ids.forEach(function (id) {
      var c = S.campo(id);
      if (!c || !c.opcoes) return;
      var rot = c.rotulo + (contagem[c.rotulo] > 1 ? ' (' + (c.subsecaoTitulo || c.secaoTitulo) + ')' : '');
      html += '<div class="item"><div class="qrot">' + R.esc(rot) + '</div><div class="opcoes">';
      c.opcoes.forEach(function (o) {
        html += '<label><input type="' + (c.tipo === 'radio' ? 'radio' : 'checkbox') + '" name="rev_' + id + '" value="' + R.esc(o) + '"> ' + R.esc(o) + '</label>';
      });
      html += '</div></div>';
    });
    html += '<button type="button" class="btn" id="btnFecharRevisao">Concluir revisão</button>';
    revisaoEl.innerHTML = html;
    $('btnFecharRevisao').addEventListener('click', function () { revisaoEl.hidden = true; });
  }

  function aoRevisar(e) {
    var inp = e.target;
    if (!inp || !inp.name || inp.name.indexOf('rev_') !== 0) return;
    var id = inp.name.slice(4);
    var c = S.campo(id);
    if (!c) return;
    if (c.tipo === 'radio') {
      marcarOpcao(form, id, inp.value);
    } else {
      var marcados = Array.prototype.slice.call(revisaoEl.querySelectorAll('input[name="rev_' + id + '"]:checked')).map(function (x) { return x.value; });
      form.querySelectorAll('input[name="' + id + '"]').forEach(function (x) { x.checked = marcados.indexOf(x.value) >= 0; });
    }
    var cont = form.querySelector('[data-campo="' + id + '"]');
    if (cont) cont.classList.remove('revisar');
    agendarSalvar();
  }

  function registrarSW() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline opcional */ });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
