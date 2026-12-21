window.SNC = window.SNC || {};

SNC.render = (function () {
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function estrela(c) {
    return c.obrigatorio ? '<span class="obrig" aria-hidden="true"> *</span>' : '';
  }

  function atributosExtras(c) {
    let a = '';
    if (c.obrigatorio) a += ' aria-required="true"';
    if (c.placeholder) a += ' placeholder="' + esc(c.placeholder) + '"';
    if (c.tipo === 'number') a += ' inputmode="decimal" step="any" min="0"';
    return a;
  }

  function campoHTML(c) {
    const rot = esc(c.rotulo) + estrela(c);
    const id = esc(c.id);

    if (c.tipo === 'radio' || c.tipo === 'checkbox') {
      const exigido = c.obrigatorio ? ' aria-required="true"' : '';
      const opcoes = c.opcoes.map(function (o) {
        return '<label><input type="' + c.tipo + '" name="' + id + '" value="' + esc(o) + '"' + exigido + '> ' + esc(o) + '</label>';
      }).join('');
      return '<fieldset class="q grupo" data-campo="' + id + '">' +
        '<legend class="qrot">' + rot + '</legend>' +
        '<div class="o' + (c.colunas === 2 ? ' c2' : '') + '">' + opcoes + '</div>' +
        '</fieldset>';
    }

    if (c.tipo === 'area') {
      return '<div class="q" data-campo="' + id + '">' +
        '<label class="qrot" for="' + id + '">' + rot + '</label>' +
        '<textarea id="' + id + '" name="' + id + '" rows="3"' + atributosExtras(c) + '></textarea>' +
        '</div>';
    }

    if (c.tipo === 'arquivo') {
      let extra = '';
      if (c.accept) extra += ' accept="' + esc(c.accept) + '"';
      if (c.capture) extra += ' capture';
      return '<div class="q" data-campo="' + id + '">' +
        '<label class="qrot" for="' + id + '">' + rot + '</label>' +
        '<input id="' + id + '" name="' + id + '" type="file"' + extra + '>' +
        '</div>';
    }

    const tipo = c.tipo || 'text';
    return '<div class="q" data-campo="' + id + '">' +
      '<label class="qrot" for="' + id + '">' + rot + '</label>' +
      '<input id="' + id + '" name="' + id + '" type="' + esc(tipo) + '"' + atributosExtras(c) + '>' +
      '</div>';
  }

  function montar(container) {
    SNC.schema.secoes.forEach(function (secao) {
      container.insertAdjacentHTML('beforeend', '<h2 class="secao" id="sec-' + esc(secao.id) + '">' + esc(secao.titulo) + '</h2>');
      secao.blocos.forEach(function (bloco) {
        if (bloco.titulo) {
          container.insertAdjacentHTML('beforeend', '<h3 class="subsecao">' + esc(bloco.titulo) + '</h3>');
        }
        bloco.campos.forEach(function (c) {
          container.insertAdjacentHTML('beforeend', campoHTML(c));
        });
      });
    });
  }

  return { montar: montar, campoHTML: campoHTML, esc: esc };
})();
