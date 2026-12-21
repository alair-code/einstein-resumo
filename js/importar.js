window.SNC = window.SNC || {};

SNC.importar = (function () {
  const IGNORAR = ['selecione uma opcao', '_//_', '//', 'nenhum arquivo escolhido', 'selecionar arquivo'];

  function norm(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[\s*:?]+$/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function dataIso(s) {
    const v = String(s).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
    const m = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return m ? m[3] + '-' + String(m[2]).padStart(2, '0') + '-' + String(m[1]).padStart(2, '0') : null;
  }

  function limparValor(c, v) {
    v = String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
    if (!v || IGNORAR.indexOf(norm(v)) >= 0) return '';
    if (c.tipo === 'date') return dataIso(v) || '';
    if (c.tipo === 'number') {
      const n = v.match(/-?\d+([.,]\d+)?/);
      return n ? n[0].replace(',', '.') : '';
    }
    return v;
  }

  function mapaRotulos() {
    const mapa = new Map();
    SNC.schema.campos().forEach(function (c) {
      if (c.id === 'autoPreencher' || c.tipo === 'arquivo') return;
      const rotulos = (c.origem && c.origem.rotulos) || [c.rotulo];
      rotulos.forEach(function (r) {
        const k = norm(r);
        if (!mapa.has(k)) mapa.set(k, []);
        mapa.get(k).push(c);
      });
    });
    return mapa;
  }

  function casarOpcao(c, marcado) {
    const nm = norm(marcado);
    if (!nm) return null;
    const opcoes = c.opcoes || [];
    let i;
    for (i = 0; i < opcoes.length; i++) if (norm(opcoes[i]) === nm) return opcoes[i];
    for (i = 0; i < opcoes.length; i++) {
      const no = norm(opcoes[i]);
      if (no.indexOf(nm) >= 0 || nm.indexOf(no) >= 0) return opcoes[i];
    }
    return null;
  }

  function extrair(doc) {
    var norm = function (s) { return String(s || '').replace(/\s+/g, ' ').trim(); };
    var cabecalhos = Array.prototype.slice.call(doc.querySelectorAll('h1,h2,h3,h4,h5,legend'));
    var secao = function (el) {
      var txt = '';
      for (var i = 0; i < cabecalhos.length; i++) {
        var h = cabecalhos[i];
        if (h.compareDocumentPosition(el) & 4) { txt = norm(h.innerText || h.textContent); }
        else if (txt) { break; }
      }
      return txt;
    };
    var rotulo = function (el) {
      if (el.labels && el.labels.length) { return norm(el.labels[0].innerText || el.labels[0].textContent); }
      var l = el.closest ? el.closest('label') : null;
      if (l) { return norm(l.innerText || l.textContent); }
      var a = el.getAttribute('aria-label');
      if (a) { return norm(a); }
      if (el.placeholder) { return norm(el.placeholder); }
      var cont = el.closest ? el.closest('.form-group,fieldset,.input-group,.controls,td') : null;
      if (!cont) { cont = el.parentElement; }
      if (cont) {
        var lb = cont.querySelector('label');
        if (lb) { return norm(lb.innerText || lb.textContent); }
      }
      var ant = el.previousElementSibling;
      return ant ? norm(ant.innerText || ant.textContent) : '';
    };
    var rotuloGrupo = function (el) {
      var fs = el.closest ? el.closest('fieldset') : null;
      if (fs && fs.querySelector('legend')) { return norm(fs.querySelector('legend').innerText || fs.querySelector('legend').textContent); }
      var cont = el.closest ? el.closest('.form-group,td,.controls') : null;
      if (!cont) { cont = el.parentElement; }
      if (cont) {
        var ls = cont.querySelectorAll('label,legend,.control-label,h3,h4');
        for (var i = 0; i < ls.length; i++) {
          if (ls[i].querySelector('input,select,textarea')) { continue; }
          var t = norm(ls[i].innerText || ls[i].textContent);
          if (t) { return t; }
        }
      }
      var ant = el.parentElement ? el.parentElement.previousElementSibling : null;
      return ant ? norm(ant.innerText || ant.textContent) : '';
    };
    var textoOpcao = function (op) {
      if (op.labels && op.labels.length) { return norm(op.labels[0].innerText || op.labels[0].textContent) || norm(op.value); }
      var l = op.closest ? op.closest('label') : null;
      if (l) { return norm(l.innerText || l.textContent) || norm(op.value); }
      return norm(op.value);
    };
    var els = doc.querySelectorAll('input,select,textarea');
    var campos = [];
    var vistos = {};
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var tipo = (el.type || '').toLowerCase();
      if (tipo === 'hidden' || tipo === 'submit' || tipo === 'button' || tipo === 'reset' || tipo === 'file' || tipo === 'image' || tipo === 'password') { continue; }
      if (el.disabled) { continue; }
      var chave = (tipo === 'radio' || tipo === 'checkbox') && el.name ? 'g:' + el.name : 'f:' + (el.id || el.name || i);
      if (vistos[chave]) { continue; }
      vistos[chave] = 1;
      var marcados = [];
      var valor = '';
      if (tipo === 'radio' || tipo === 'checkbox') {
        var todos = el.name ? doc.getElementsByName(el.name) : [el];
        for (var k = 0; k < todos.length; k++) { if (todos[k].checked) { marcados.push(textoOpcao(todos[k])); } }
        valor = marcados.join('; ');
      } else if (el.tagName === 'SELECT') {
        if (el.multiple) {
          for (var o = 0; o < el.options.length; o++) { if (el.options[o].selected) { marcados.push(norm(el.options[o].text)); } }
          valor = marcados.join('; ');
        } else {
          valor = el.selectedIndex >= 0 ? norm(el.options[el.selectedIndex].text) : '';
        }
      } else {
        valor = el.value || '';
      }
      var rot = (tipo === 'radio' || tipo === 'checkbox') ? rotuloGrupo(el) : rotulo(el);
      if (!rot && !valor) { continue; }
      campos.push({ secao: secao(el), rotulo: rot, name: el.name || '', id: el.id || '', tipo: tipo, valor: valor, marcados: marcados });
    }
    return {
      app: 'SNC-import',
      versao: 1,
      url: doc.location ? doc.location.href : '',
      titulo: doc.title || '',
      exportadoEm: new Date().toISOString(),
      campos: campos
    };
  }

  function texto(txt) {
    const linhas = String(txt || '').split(/\r?\n/)
      .map(function (l) { return l.replace(/\s+/g, ' ').trim(); })
      .filter(Boolean);
    const mapa = mapaRotulos();
    const conhecidos = new Set(mapa.keys());
    const usados = new Set();
    const valores = {};
    const revisar = [];

    function casarLinha(linha) {
      const palavras = linha.split(' ');
      let acc = '';
      let melhor = null;
      for (let k = 0; k < palavras.length; k++) {
        acc = acc ? acc + ' ' + palavras[k] : palavras[k];
        const na = norm(acc);
        if (conhecidos.has(na)) melhor = { rotulo: na, resto: palavras.slice(k + 1).join(' ') };
      }
      return melhor;
    }

    function escolher(rotulo) {
      const fila = mapa.get(rotulo) || [];
      for (let i = 0; i < fila.length; i++) if (!usados.has(fila[i].id)) return fila[i];
      return null;
    }

    const titulos = new Set();
    SNC.schema.secoes.forEach(function (s) {
      titulos.add(norm(s.titulo));
      s.blocos.forEach(function (b) { if (b.titulo) titulos.add(norm(b.titulo)); });
    });

    let i = 0;
    while (i < linhas.length) {
      const m = casarLinha(linhas[i]);
      if (!m) { i++; continue; }
      let partes = [];
      if (m.resto) partes.push(m.resto);
      let j = i + 1;
      while (j < linhas.length && !casarLinha(linhas[j])) {
        partes.push(linhas[j]);
        j++;
      }
      const corte = partes.findIndex(function (p) { return titulos.has(norm(p)); });
      if (corte >= 0) partes = partes.slice(0, corte);
      const c = escolher(m.rotulo);
      if (c) {
        usados.add(c.id);
        if (c.tipo === 'radio' || c.tipo === 'checkbox') {
          if (revisar.indexOf(c.id) < 0) revisar.push(c.id);
        } else if (c.tipo !== 'arquivo') {
          const aceitas = c.tipo === 'area' ? partes : partes.slice(0, 1);
          const v = limparValor(c, aceitas.join(' '));
          if (v) valores[c.id] = v;
        }
      }
      i = j;
    }
    return { valores: valores, revisar: revisar };
  }

  function dados(entrada) {
    let obj = entrada;
    if (typeof obj === 'string') {
      try { obj = JSON.parse(obj); } catch (e) { return null; }
    }
    if (!obj || typeof obj !== 'object') return null;
    const lista = obj.campos || obj.fields || [];
    if (!Array.isArray(lista)) return null;

    const mapa = mapaRotulos();
    const usados = new Set();
    const valores = {};
    const revisar = [];

    lista.forEach(function (item) {
      const rot = norm(item.rotulo || item.label || '');
      if (!rot || !mapa.has(rot)) return;
      const fila = mapa.get(rot).filter(function (c) { return !usados.has(c.id); });
      if (!fila.length) return;
      const secItem = norm(item.secao || item.section || '');
      let c = null;
      if (secItem) {
        c = fila.filter(function (x) { return norm(x.secaoTitulo) === secItem || norm(x.subsecaoTitulo) === secItem; })[0] || null;
      }
      if (!c) c = fila[0];

      if (c.tipo === 'radio' || c.tipo === 'checkbox') {
        let marcados = item.marcados;
        if (!Array.isArray(marcados)) marcados = item.valor ? [item.valor] : [];
        marcados = marcados.map(String).filter(Boolean);
        const casados = [];
        marcados.forEach(function (m) {
          const o = casarOpcao(c, m);
          if (o) casados.push(o);
          else if (revisar.indexOf(c.id) < 0) revisar.push(c.id);
        });
        if (casados.length) {
          if (c.tipo === 'radio') valores[c.id] = casados[0];
          else valores[c.id] = casados;
        }
      } else if (c.tipo !== 'arquivo') {
        const v = limparValor(c, item.valor);
        if (v) valores[c.id] = v;
      }
      usados.add(c.id);
    });

    return { valores: valores, revisar: revisar };
  }

  function pagina(html, textoPlano) {
    if (typeof DOMParser === 'undefined') return null;
    let doc;
    try {
      doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    } catch (e) {
      return null;
    }
    const res = dados(extrair(doc)) || { valores: {}, revisar: [] };
    if (textoPlano) {
      const t = texto(textoPlano);
      Object.keys(t.valores).forEach(function (k) {
        if (res.valores[k] == null) res.valores[k] = t.valores[k];
      });
      t.revisar.forEach(function (id) {
        if (res.valores[id] == null && res.revisar.indexOf(id) < 0) res.revisar.push(id);
      });
    }
    return res;
  }

  return { texto: texto, dados: dados, pagina: pagina, extrair: extrair, norm: norm };
})();
