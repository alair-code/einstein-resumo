window.SNC = window.SNC || {};

SNC.storage = (function () {
  const CHAVE = 'snc-rascunho';
  const VERSAO = 1;

  function disponivel() {
    try {
      localStorage.setItem('__snc_teste', '1');
      localStorage.removeItem('__snc_teste');
      return true;
    } catch (e) {
      return false;
    }
  }

  function salvar(dados) {
    if (!disponivel()) return false;
    try {
      localStorage.setItem(CHAVE, JSON.stringify({ versao: VERSAO, salvoEm: new Date().toISOString(), dados: dados }));
      return true;
    } catch (e) {
      return false;
    }
  }

  function carregar() {
    try {
      const bruto = localStorage.getItem(CHAVE);
      if (!bruto) return null;
      const obj = JSON.parse(bruto);
      if (!obj || typeof obj !== 'object' || !obj.dados || typeof obj.dados !== 'object') return null;
      return { versao: obj.versao || 0, salvoEm: obj.salvoEm || null, dados: obj.dados };
    } catch (e) {
      return null;
    }
  }

  function existe() {
    return !!carregar();
  }

  function limpar() {
    try { localStorage.removeItem(CHAVE); } catch (e) { /* sem armazenamento */ }
  }

  return { salvar: salvar, carregar: carregar, existe: existe, limpar: limpar };
})();
