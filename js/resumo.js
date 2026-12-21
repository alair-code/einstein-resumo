window.SNC = window.SNC || {};

SNC.resumo = (function () {
  function dataBR(iso) {
    const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? m[3] + '/' + m[2] + '/' + m[1] : iso;
  }

  function formatar(c, valor) {
    if (Array.isArray(valor)) return valor.join('; ');
    const v = String(valor == null ? '' : valor).trim();
    if (c.tipo === 'date' && v) return dataBR(v);
    return v;
  }

  function ehSimNao(c, r) {
    if (r && r.tipo === 'sn') return true;
    return c.tipo === 'radio' && Array.isArray(c.opcoes) && c.opcoes.length === 2 && c.opcoes[0] === 'Sim' && c.opcoes[1] === 'Não';
  }

  function linha(c, valor) {
    const r = c.resumo;
    if (r === false) return '';
    if (valor == null) return '';
    if (Array.isArray(valor) && !valor.length) return '';
    let v = formatar(c, valor);
    if (!v) return '';

    if (ehSimNao(c, r)) {
      if (v === 'Sim') return (r && r.sim) || (c.rotulo.replace(/\s*\?$/, '') + ': Sim.');
      if (v === 'Não') return (r && r.nao) || (c.rotulo.replace(/\s*\?$/, '') + ': Não.');
    }

    const rotulo = (r && r.rotulo) || c.rotulo;
    const limpo = rotulo.replace(/\s*:\s*$/, '');
    if (/\?$/.test(limpo)) return limpo + ' ' + v.replace(/\.$/, '') + '.';
    return limpo + ': ' + v.replace(/\.$/, '') + '.';
  }

  function gerar(valores, opcoes) {
    valores = valores || {};
    opcoes = opcoes || {};
    const blocos = [];
    let atual = null;

    SNC.schema.secoes.forEach(function (secao) {
      secao.blocos.forEach(function (bloco) {
        const linhas = [];
        bloco.campos.forEach(function (c) {
          const l = linha(c, valores[c.id]);
          if (l) linhas.push(l);
        });
        if (!linhas.length) return;
        const titulo = bloco.resumoBloco || secao.titulo;
        if (!atual || atual.titulo !== titulo) {
          atual = { titulo: titulo, linhas: [] };
          blocos.push(atual);
        }
        linhas.forEach(function (l) { atual.linhas.push(l); });
      });
    });

    const cabecalho = [];
    if (opcoes.solicitacao) cabecalho.push('Solicitação nº ' + opcoes.solicitacao + '.');
    if (opcoes.instituicao) cabecalho.push('Instituição: ' + opcoes.instituicao + '.');

    if (!blocos.length) return '';

    let out = 'RESUMO TÉCNICO DA VISITA';
    if (cabecalho.length) out += '\n\n' + cabecalho.join('\n');
    blocos.forEach(function (b) {
      out += '\n\n' + b.titulo + '\n' + b.linhas.join('\n');
    });
    return out;
  }

  return { gerar: gerar, linha: linha };
})();
