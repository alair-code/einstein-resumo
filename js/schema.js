window.SNC = window.SNC || {};

SNC.schema = (function () {
  const SIM_NAO = ['Sim', 'Não'];
  const SEXO = ['FEMININO', 'MASCULINO'];

  const SERVICOS_UBS = [
    'Consultas médicas (clínica geral / médico da família)',
    'Atendimento de enfermagem',
    'Aferição de pressão arterial e glicemia',
    'Vacinação (calendário básico e campanhas)',
    'Pré-natal e acompanhamento da gestante',
    'Acompanhamento do crescimento e desenvolvimento infantil',
    'Atendimento odontológico',
    'Dispensação de medicamentos básicos',
    'Coleta de exames laboratoriais simples',
    'Acompanhamento de doenças crônicas (hipertensão, diabetes, etc.)',
    'Apoio em saúde mental (acolhimento e encaminhamentos)',
    'Ações educativas e de promoção da saúde',
    'Visitas domiciliares',
    'Encaminhamento para especialistas e outros níveis de atenção'
  ];

  const SERVICOS_HOSPITAL = [
    'Atendimento ambulatorial especializado',
    'Clínica médica',
    'Pediatria',
    'Ginecologia',
    'Ortopedia',
    'Cardiologia',
    'Atendimento de urgência e emergência',
    'Internações clínicas e cirúrgicas de média complexidade',
    'Procedimentos cirúrgicos eletivos e de urgência (média complexidade)',
    'Serviços de apoio diagnóstico e terapêutico (SADT)',
    'Exames laboratoriais',
    'Raio-X',
    'Ultrassonografia',
    'ECG',
    'Atenção obstétrica (parto habitual e assistência à gestante, conforme perfil da unidade)',
    'Atendimento pediátrico hospitalar',
    'Atendimento odontológico hospitalar',
    'Assistência farmacêutica hospitalar',
    'Acompanhamento de pacientes com condições crônicas em nível hospitalar',
    'Procedimentos terapêuticos (curativos complexos, medicações endovenosas, etc.)',
    'Apoio multiprofissional (enfermagem, fisioterapia, nutrição, psicologia, serviço social, etc)',
    'Regulação e encaminhamento para alta complexidade',
    'Outro'
  ];

  const EQUIPAMENTOS = [
    'Escolas', 'Creches', 'Praças', 'CRAS', 'CREAS', 'Igrejas', 'Delegacias',
    'Centros esportivos', 'Associação comunitária', 'Mercado', 'Farmácia',
    'Espaços de lazer e convivência', 'Hospital (Alta complexidade)', 'Outro'
  ];

  const secoes = [
    {
      id: 'regional',
      titulo: 'Cadastro da Propriedade - Regional',
      blocos: [{
        resumoBloco: 'DADOS REGIONAIS',
        campos: [
          { id: 'tipoProp', rotulo: 'Tipo de Propriedade', tipo: 'radio', opcoes: ['ATeG', 'Saúde no Campo'] },
          { id: 'idAteg', rotulo: 'ID da Propriedade ATEG' },
          { id: 'idSnc', rotulo: 'ID da Propriedade Saúde no Campo' },
          { id: 'ufRegional', rotulo: 'UF Regional' },
          { id: 'modulo', rotulo: 'Modulo' },
          { id: 'grupo', rotulo: 'Grupo' },
          { id: 'fimModulo', rotulo: 'Fim do período do Modulo', tipo: 'date' },
          { id: 'munRegional', rotulo: 'Município', copiaPara: 'munTecnico' },
          { id: 'endRegional', rotulo: 'Endereço', copiaPara: 'endTecnico' },
          { id: 'cep', rotulo: 'CEP' },
          { id: 'latitude', rotulo: 'Latitude da Propriedade' },
          { id: 'longitude', rotulo: 'Longitude da Propriedade' },
          { id: 'nomePropriedade1', rotulo: 'Nome da Propriedade', copiaPara: 'nomeTecnico' },
          { id: 'nomePropriedade2', rotulo: 'Nome da Propriedade', resumo: { rotulo: 'Nome da Propriedade (2)' } },
          { id: 'telPropriedade', rotulo: 'Telefone Propriedade', tipo: 'tel', copiaPara: 'telTecnico' },
          { id: 'atividade', rotulo: 'Atividade Produtiva (Cadeia Produtiva)', copiaPara: 'atividadeTecnico' },
          { id: 'produtor', rotulo: 'Nome do Produtor Responsável', copiaPara: 'produtorTecnico' },
          { id: 'cpf', rotulo: 'CPF', copiaPara: 'cpfTecnico' },
          { id: 'sexo', rotulo: 'Sexo', tipo: 'radio', opcoes: SEXO, copiaPara: 'sexoTecnico' },
          { id: 'nascimento', rotulo: 'Data de Nascimento', tipo: 'date', copiaPara: 'nascimentoTecnico' },
          { id: 'fonePessoal', rotulo: 'Telefone Pessoal', tipo: 'tel', copiaPara: 'foneTecnico' },
          { id: 'email', rotulo: 'Email', tipo: 'email', copiaPara: 'emailTecnico' },
          {
            id: 'apresentado',
            rotulo: 'O Programa Saúde no Campo foi apresentado para o Produtor?',
            tipo: 'radio',
            opcoes: SIM_NAO,
            resumo: {
              tipo: 'sn',
              sim: 'O Programa Saúde no Campo foi apresentado ao produtor.',
              nao: 'O Programa Saúde no Campo não foi apresentado ao produtor.'
            }
          }
        ]
      }]
    },
    {
      id: 'tecnico',
      titulo: 'Cadastro da Propriedade - Tecnico',
      blocos: [
        {
          titulo: 'Identificação da Propriedade',
          resumoBloco: 'IDENTIFICAÇÃO',
          campos: [
            { id: 'autoPreencher', rotulo: 'AutoPreencher?', tipo: 'checkbox', opcoes: ['Sim'], obrigatorio: true, resumo: false },
            { id: 'munTecnico', rotulo: 'Município' },
            { id: 'endTecnico', rotulo: 'Endereço', obrigatorio: true },
            { id: 'nomeTecnico', rotulo: 'Nome da Propriedade' },
            { id: 'telTecnico', rotulo: 'Telefone Propriedade', tipo: 'tel' },
            { id: 'atividadeTecnico', rotulo: 'Atividade Produtiva (Cadeia Produtiva)' },
            { id: 'produtorTecnico', rotulo: 'Nome do Produtor Responsável' },
            { id: 'cpfTecnico', rotulo: 'CPF' },
            { id: 'sexoTecnico', rotulo: 'Sexo', tipo: 'radio', opcoes: SEXO, obrigatorio: true },
            { id: 'nascimentoTecnico', rotulo: 'Data de Nascimento', tipo: 'date' },
            { id: 'foneTecnico', rotulo: 'Telefone Pessoal', tipo: 'tel' },
            { id: 'emailTecnico', rotulo: 'Email', tipo: 'email' },
            {
              id: 'atendido',
              rotulo: 'O produtor responsável será atendido pelo Programa Saúde no Campo',
              tipo: 'radio',
              opcoes: SIM_NAO,
              resumo: {
                tipo: 'sn',
                sim: 'O produtor responsável será atendido pelo programa.',
                nao: 'O produtor responsável não será atendido pelo programa.'
              }
            }
          ]
        },
        {
          titulo: 'Termo de Aceite',
          resumoBloco: 'TERMO DE ACEITE',
          campos: [
            { id: 'termoFoto', rotulo: 'Foto do Termo', tipo: 'arquivo', accept: 'image/*', capture: true },
            { id: 'termoArquivo', rotulo: 'Upload de arquivo', tipo: 'arquivo' }
          ]
        }
      ]
    },
    {
      id: 'acesso',
      titulo: 'Acesso a Propriedade',
      blocos: [{
        resumoBloco: 'ACESSO À PROPRIEDADE',
        campos: [
          { id: 'acesso', rotulo: 'Tipo de acesso predominante à propriedade rural:', tipo: 'radio', opcoes: ['Pavimentado', 'Chão Batido', 'Fluvial'], obrigatorio: true },
          { id: 'dificuldade', rotulo: 'Grau de dificuldade de acesso à propriedade rural:', tipo: 'radio', opcoes: ['Fácil acesso', 'Acesso moderado / regular', 'Acesso difícil', 'Acesso muito difícil'], obrigatorio: true }
        ]
      }]
    },
    {
      id: 'estrutura',
      titulo: 'Estrutura geral da propriedade',
      blocos: [{
        resumoBloco: 'ESTRUTURA DA PROPRIEDADE',
        campos: [
          { id: 'agua', rotulo: 'Qual é a principal fonte de abastecimento de água da propriedade ?', tipo: 'radio', opcoes: ['Rede pública/Rede encanada', 'Poço ou cacimba', 'Fonte ou nascente', 'Carro pipa', 'Cisterna/Água da chuva armazenada'], obrigatorio: true, colunas: 2 },
          { id: 'lixo', rotulo: 'Qual é o principal destino dado ao lixo na propriedade ?', tipo: 'radio', opcoes: ['Coleta pública', 'Queimado', 'Enterrado', 'Descarte em terreno/área aberta'], obrigatorio: true, colunas: 2 },
          { id: 'energia', rotulo: 'A propriedade possui acesso à energia elétrica?', tipo: 'radio', opcoes: ['Sim, fornecimento regular', 'Sim, fornecimento irregular/intermitente', 'Não possui energia elétrica'], obrigatorio: true, colunas: 2 },
          { id: 'internet', rotulo: 'A propriedade possui acesso à internet?', tipo: 'radio', opcoes: ['Sim, acesso regular', 'Sim,acesso irregular/intermitente', 'Não possui acesso à internet'], obrigatorio: true, colunas: 2 },
          { id: 'residencias', rotulo: 'Nº de residências/casas/domicílios na propriedade', tipo: 'number', obrigatorio: true },
          { id: 'pessoas', rotulo: 'Nº de pessoas que moram e/ou trabalham na propriedade', tipo: 'number', obrigatorio: true }
        ]
      }]
    },
    {
      id: 'risco',
      titulo: 'Análise de risco sanitário da propriedade',
      blocos: [{
        resumoBloco: 'RISCO SANITÁRIO',
        campos: [
          { id: 'cercas', rotulo: 'Há cercas e divisões bem definidas entre áreas de moradia, cultivo e animais ?', tipo: 'radio', opcoes: SIM_NAO, obrigatorio: true },
          { id: 'estruturasAbandonadas', rotulo: 'Há estruturas abandonadas, galpões velhos ou depósitos sem uso?', tipo: 'radio', opcoes: SIM_NAO, obrigatorio: true },
          { id: 'areasAlagadas', rotulo: 'A propriedade possui áreas alagadas, brejos ou águas paradas?', tipo: 'radio', opcoes: SIM_NAO, obrigatorio: true },
          { id: 'zoonoses', rotulo: 'A propriedade já registrou casos de animais com zoonoses?', tipo: 'radio', opcoes: SIM_NAO, obrigatorio: true }
        ]
      }]
    },
    {
      id: 'mapeamento',
      titulo: 'Mapeamento do território',
      blocos: [
        {
          titulo: 'Unidade Básica de Saúde',
          resumoBloco: 'UNIDADE BÁSICA DE SAÚDE',
          campos: [
            { id: 'ubsNome', rotulo: 'Nome' },
            { id: 'ubsServicos', rotulo: 'Serviços ofertados:', tipo: 'checkbox', opcoes: SERVICOS_UBS, resumo: { tipo: 'lista', rotulo: 'Serviços ofertados' } },
            { id: 'ubsTelefone', rotulo: 'Telefone UBS', tipo: 'tel' },
            { id: 'ubsDistancia', rotulo: 'Distância até a Unidade Básica de Saúde referência para a propriedade (km)', tipo: 'number' },
            { id: 'ubsObservacoes', rotulo: 'Observações', tipo: 'area' },
            { id: 'ubsEsf', rotulo: 'A propriedade está dentro da área de abrangência da Equipe de Saúde da Família (eSF)?', tipo: 'radio', opcoes: SIM_NAO }
          ]
        },
        {
          titulo: 'Hospital Referência',
          resumoBloco: 'HOSPITAL REFERÊNCIA',
          campos: [
            { id: 'hospNome', rotulo: 'Nome' },
            { id: 'hospServicos', rotulo: 'Serviços ofertados:', tipo: 'checkbox', opcoes: SERVICOS_HOSPITAL, resumo: { tipo: 'lista', rotulo: 'Serviços ofertados' } },
            { id: 'hospTelefone', rotulo: 'Telefone UBS', tipo: 'tel' },
            { id: 'hospDistancia', rotulo: 'Distância até o Hospital (km)', tipo: 'number' },
            { id: 'hospObservacoes', rotulo: 'Observações', tipo: 'area' }
          ]
        },
        {
          resumoBloco: 'EQUIPAMENTOS ACESSÍVEIS',
          campos: [
            { id: 'equipamentos', rotulo: 'Quais equipamentos públicos, coletivos ou privados de interesse coletivo estão disponíveis ou acessíveis à propriedade?', tipo: 'checkbox', opcoes: EQUIPAMENTOS, colunas: 2, resumo: { tipo: 'lista', rotulo: 'Disponíveis' } }
          ]
        },
        {
          resumoBloco: 'KIT DA PROPRIEDADE',
          campos: [
            { id: 'kitEntregue', rotulo: 'Foi entregue o kit da propriedade', tipo: 'radio', opcoes: SIM_NAO, obrigatorio: true }
          ]
        }
      ]
    }
  ];

  let plana = null;

  function campos() {
    if (!plana) {
      plana = [];
      secoes.forEach(function (secao) {
        secao.blocos.forEach(function (bloco) {
          bloco.campos.forEach(function (c) {
            plana.push(Object.assign({}, c, { secaoId: secao.id, secaoTitulo: secao.titulo, subsecaoTitulo: bloco.titulo || '' }));
          });
        });
      });
    }
    return plana;
  }

  function campo(id) {
    return campos().filter(function (c) { return c.id === id; })[0] || null;
  }

  function obrigatorios() {
    return campos().filter(function (c) { return c.obrigatorio; });
  }

  return { versao: 1, secoes: secoes, campos: campos, campo: campo, obrigatorios: obrigatorios };
})();
