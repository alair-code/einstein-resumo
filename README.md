# einstein-resumo

Aplicativo offline que reproduz o formulário **Propriedade** do site Saúde no Campo
(Einstein/Senar) para o técnico de saúde rural preencher durante a visita e gerar o
**Breve Resumo** pronto para colar de volta no site.

- Sem banco de dados, sem servidor: os dados ficam somente no aparelho (localStorage).
- Funciona aberto como arquivo local (`file://`) e também hospedado (PWA offline).
- Especificação de referência: `Documentos/SDE - Saúde no Campo.pdf`.

## Como usar

1. Abra `index.html` no navegador (ou acesse a versão hospedada).
2. **Nova visita** para começar ou **Continuar rascunho** para retomar.
3. Preencha o formulário (ou importe dados do site - veja abaixo) e clique em **Gerar resumo**.
4. **Copiar resumo** e cole no campo "Breve Resumo" do site.

O rascunho é salvo automaticamente no aparelho. `Limpar formulário` (com confirmação em
dois cliques) apaga tudo. Anexos de foto/arquivo não entram no rascunho salvo - se
precisar deles depois, anexe novamente.

## Importar dados do site

- **Colar a página (mais fácil)**: no Einstein, Ctrl+A e Ctrl+C (no celular: selecionar
  tudo > copiar) e cole em "Importar dados (opcional)". O app lê a versão HTML copiada
  (valores e opções marcadas) e completa o que faltar com o texto.
- **Colar texto da página**: copie só o texto; campos de texto/data/número são
  preenchidos e as opções marcadas vão para a revisão rápida.
- **Revisão rápida**: depois de importar, o app mostra só as opções pendentes para
  você marcar o que estava selecionado no site.

O texto/JSON nunca sai do aparelho; o atalho apenas lê a página aberta e copia os dados
para a área de transferência.

## Estrutura

```
index.html          telas de início e do formulário
css/style.css
js/schema.js        campos, opções e seções do PDF (altere aqui para mudar o formulário)
js/render.js        monta o formulário a partir do schema
js/resumo.js        gera o resumo a partir do schema + valores
js/storage.js       rascunho local (localStorage)
js/importar.js      parser do texto/página colada
js/app.js           navegação, copiar, autosave, importação
img/                logo e ícones extraídos do PDF
manifest.json, sw.js  PWA/offline quando hospedado
build.py            gera dist/saude-no-campo.html (arquivo único de entrega)
```

## Como adicionar um campo novo

1. Em `js/schema.js`, adicione o campo no bloco desejado:

```js
{ id: 'novoCampo', rotulo: 'Texto do rótulo', tipo: 'text', obrigatorio: false,
  resumo: { tipo: 'sn', sim: 'Frase quando Sim.', nao: 'Frase quando Não.' } }
```

Tipos suportados: `text`, `tel`, `email`, `number`, `date`, `radio`, `checkbox`, `area`, `arquivo`.
`opcoes` para radio/checkbox, `colunas: 2` para duas colunas, `copiaPara` para o
AutoPreencher (Regional -> Técnico) e `resumo: false` para não aparecer no resumo.

2. Nada mais precisa ser alterado: o formulário, o resumo, o rascunho e a importação
   passam a considerar o campo automaticamente.

## Testar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Abrir `index.html` direto também funciona (o PWA só ativa quando hospedado).

## Gerar a versão de entrega (arquivo único)

```bash
python3 build.py
# gera dist/saude-no-campo.html - um único arquivo para enviar ao cliente
```

## Publicar no GitHub Pages

1. Envie o repositório para o GitHub.
2. Settings > Pages > Deploy from a branch > `main` / `/ (root)`.
3. O app fica disponível em `https://<usuario>.github.io/einstein-resumo/`.
   Depois da primeira visita online ele passa a funcionar offline (service worker).
