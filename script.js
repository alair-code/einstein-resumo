const SN=['Sim','Não'],SEXO=['FEMININO','MASCULINO'];
const UBS=['Consultas médicas (clínica geral / médico da família)','Atendimento de enfermagem','Aferição de pressão arterial e glicemia','Vacinação (calendário básico e campanhas)','Pré-natal e acompanhamento da gestante','Acompanhamento do crescimento e desenvolvimento infantil','Atendimento odontológico','Dispensação de medicamentos básicos','Coleta de exames laboratoriais simples','Acompanhamento de doenças crônicas (hipertensão, diabetes, etc.)','Apoio em saúde mental (acolhimento e encaminhamentos)','Ações educativas e de promoção da saúde','Visitas domiciliares','Encaminhamento para especialistas e outros níveis de atenção'];
const HOSP=['Atendimento ambulatorial especializado','Clínica médica','Pediatria','Ginecologia','Ortopedia','Cardiologia','Atendimento de urgência e emergência','Internações clínicas e cirúrgicas de média complexidade','Procedimentos cirúrgicos eletivos e de urgência (média complexidade)','Serviços de apoio diagnóstico e terapêutico (SADT)','Exames laboratoriais','Raio-X','Ultrassonografia','ECG','Atenção obstétrica (parto habitual e assistência à gestante, conforme perfil da unidade)','Atendimento pediátrico hospitalar','Atendimento odontológico hospitalar','Assistência farmacêutica hospitalar','Acompanhamento de pacientes com condições crônicas em nível hospitalar','Procedimentos terapêuticos (curativos complexos, medicações endovenosas, etc.)','Apoio multiprofissional (enfermagem, fisioterapia, nutrição, psicologia, serviço social, etc)','Regulação e encaminhamento para alta complexidade','Outro'];
const EQ=['Escolas','Creches','Praças','CRAS','CREAS','Igrejas','Delegacias','Centros esportivos','Associação comunitária','Mercado','Farmácia','Espaços de lazer e convivência','Hospital (Alta complexidade)','Outro'];
const f=document.getElementById('f'),r=document.getElementById('r'),aviso=document.getElementById('aviso');
const obrig=[];
function h(t,tag='h2'){f.insertAdjacentHTML('beforeend',`<${tag}>${t}</${tag}>`)}
const duas=['agua','lixo','energia','net','equip'];
function q(id,rot,tipo='text',ops,req){
 let c;
 if(tipo==='radio'||tipo==='checkbox')c=`<div class="o${duas.includes(id)?' c2':''}">`+ops.map(o=>`<label><input type="${tipo}" name="${id}" value="${o}"> ${o}</label>`).join('')+'</div>';
 else if(tipo==='area')c=`<textarea name="${id}" rows="3"></textarea>`;
 else c=`<input type="${tipo}" name="${id}" aria-label="${rot}">`;
 if(req)obrig.push([id,rot]);
 f.insertAdjacentHTML('beforeend',`<div class="q"><b>${rot}${req?' *':''}</b>${c}</div>`);
}
const base=[['mun','Município'],['end','Endereço'],['nome','Nome da Propriedade'],['tel','Telefone Propriedade'],['ativ','Atividade Produtiva (Cadeia Produtiva)'],['prod','Nome do Produtor Responsável'],['cpf','CPF'],['sexo','Sexo'],['nasc','Data de Nascimento'],['fone','Telefone Pessoal'],['email','Email']];

h('Cadastro da Propriedade - Regional');
q('tipoProp','Tipo de Propriedade','radio',['ATeG','Saúde no Campo']);
[['idAteg','ID da Propriedade ATEG'],['idSnc','ID da Propriedade Saúde no Campo'],['uf','UF Regional'],['modulo','Modulo'],['grupo','Grupo'],['fim','Fim do período do Modulo','date'],['r_mun','Município'],['r_end','Endereço'],['cep','CEP'],['lat','Latitude da Propriedade'],['lon','Longitude da Propriedade'],['r_nome','Nome da Propriedade'],['r_nome2','Nome da Propriedade'],['r_tel','Telefone Propriedade'],['r_ativ','Atividade Produtiva (Cadeia Produtiva)'],['r_prod','Nome do Produtor Responsável'],['r_cpf','CPF']].forEach(x=>q(...x));
q('r_sexo','Sexo','radio',SEXO);q('r_nasc','Data de Nascimento','date');q('r_fone','Telefone Pessoal');q('r_email','Email','email');
q('apres','O Programa Saúde no Campo foi apresentado para o Produtor?','radio',SN);

h('Cadastro da Propriedade - Tecnico');h('Identificação da Propriedade','h3');
q('auto','AutoPreencher?','checkbox',['Sim'],true);
base.forEach(([id,rot])=>id==='sexo'?q(id,rot,'radio',SEXO,true):q(id,rot,id==='nasc'?'date':'text',null,id==='end'));
q('atendido','O produtor responsável será atendido pelo Programa Saúde no Campo','radio',SN);
h('Termo de Aceite','h3');f.insertAdjacentHTML('beforeend','<div class="q"><b>Foto do Termo</b><label class="arq">Tirar foto<input type="file" name="foto" accept="image/*" capture></label></div><div class="q"><b>Upload de arquivo</b><input type="file" name="arquivo"></div>');

h('Acesso a Propriedade');
q('acesso','Tipo de acesso predominante à propriedade rural:','radio',['Pavimentado','Chão Batido','Fluvial'],true);
q('dific','Grau de dificuldade de acesso à propriedade rural:','radio',['Fácil acesso','Acesso moderado / regular','Acesso difícil','Acesso muito difícil'],true);
h('Estrutura geral da propriedade');
q('agua','Qual é a principal fonte de abastecimento de água da propriedade ?','radio',['Rede pública/Rede encanada','Poço ou cacimba','Fonte ou nascente','Carro pipa','Cisterna/Água da chuva armazenada'],true);
q('lixo','Qual é o principal destino dado ao lixo na propriedade ?','radio',['Coleta pública','Queimado','Enterrado','Descarte em terreno/área aberta'],true);
q('energia','A propriedade possui acesso à energia elétrica?','radio',['Sim, fornecimento regular','Sim, fornecimento irregular/intermitente','Não possui energia elétrica'],true);
q('net','A propriedade possui acesso à internet?','radio',['Sim, acesso regular','Sim, acesso irregular/intermitente','Não possui acesso à internet'],true);
q('casas','Nº de residências/casas/domicílios na propriedade','number',null,true);
q('pessoas','Nº de pessoas que moram e/ou trabalham na propriedade','number',null,true);
h('Análise de risco sanitário da propriedade');
q('cercas','Há cercas e divisões bem definidas entre áreas de moradia, cultivo e animais ?','radio',SN,true);
q('aband','Há estruturas abandonadas, galpões velhos ou depósitos sem uso?','radio',SN,true);
q('alag','A propriedade possui áreas alagadas, brejos ou águas paradas?','radio',SN,true);
q('zoo','A propriedade já registrou casos de animais com zoonoses?','radio',SN,true);
h('Mapeamento do território');h('Unidade Básica de Saúde','h3');
q('ubs','Nome');q('ubsServ','Serviços ofertados:','checkbox',UBS);q('ubsTel','Telefone UBS');
q('ubsKm','Distância até a Unidade Básica de Saúde referência para a propriedade (km)','number');q('ubsObs','Observações','area');
q('esf','A propriedade está dentro da área de abrangência da Equipe de Saúde da Família (eSF)?','radio',SN);
h('Hospital Referência','h3');
q('hosp','Nome');q('hServ','Serviços ofertados:','checkbox',HOSP);q('hTel','Telefone UBS');
q('hKm','Distância até o Hospital (km)','number');q('hObs','Observações','area');

q('equip','Quais equipamentos públicos, coletivos ou privados de interesse coletivo estão disponíveis ou acessíveis à propriedade?','checkbox',EQ);

q('kit','Foi entregue o kit da propriedade','radio',SN,true);

const el=n=>f.querySelectorAll(`[name="${n}"]`);
const v=n=>{const e=el(n);if(!e.length)return'';if(e[0].type==='radio'||e[0].type==='checkbox')return[...e].find(x=>x.checked)?.value||'';return e[0].value.trim()};
const lista=n=>[...el(n)].filter(x=>x.checked).map(x=>x.value).join('; ');

f.addEventListener('change',e=>{
 if(e.target.name==='auto'&&e.target.checked)base.forEach(([id])=>{
  if(id==='sexo'){el(id).forEach(x=>x.checked=x.value===v('r_sexo'))}else el(id)[0].value=v('r_'+id);
 });
});
f.addEventListener('submit',e=>e.preventDefault());

function resumo(){
 const p=[],add=(t,l)=>{l=l.filter(Boolean);if(l.length)p.push(t+': '+l.join(' '))};
 const s=(rot,val)=>val?`${rot}: ${val.replace(/\.$/,'')}.`:'';
 const sn=(n,sim,nao)=>v(n)==='Sim'?sim:v(n)==='Não'?nao:'';
 add('IDENTIFICAÇÃO',[s('Propriedade',v('nome')),s('Endereço',v('end')),s('Município',v('mun')),s('Atividade produtiva',v('ativ')),s('Produtor responsável',v('prod')),
  sn('apres','O Programa Saúde no Campo foi apresentado ao produtor.','O Programa Saúde no Campo não foi apresentado ao produtor.'),
  sn('atendido','O produtor responsável será atendido pelo programa.','O produtor responsável não será atendido pelo programa.')]);
 add('ACESSO',[s('Tipo de acesso predominante',v('acesso')),s('Grau de dificuldade',v('dific'))]);
 add('ESTRUTURA',[s('Abastecimento de água',v('agua')),s('Destino do lixo',v('lixo')),s('Energia elétrica',v('energia')),s('Internet',v('net')),s('Residências',v('casas')),s('Pessoas que moram e/ou trabalham',v('pessoas'))]);
 add('RISCO SANITÁRIO',[
  sn('cercas','Há divisões bem definidas entre moradia, cultivo e animais.','Não há divisões bem definidas entre moradia, cultivo e animais.'),
  sn('aband','Há estruturas abandonadas ou depósitos sem uso.','Não há estruturas abandonadas ou depósitos sem uso.'),
  sn('alag','Há áreas alagadas, brejos ou águas paradas.','Não há áreas alagadas, brejos ou águas paradas.'),
  sn('zoo','Há registro de animais com zoonoses.','Não há registro de animais com zoonoses.')]);
 add('UNIDADE BÁSICA DE SAÚDE',[s('Referência',v('ubs')),s('Distância (km)',v('ubsKm')),s('Telefone',v('ubsTel')),s('Serviços ofertados',lista('ubsServ')),
  sn('esf','Propriedade dentro da área de abrangência da eSF.','Propriedade fora da área de abrangência da eSF.'),s('Observações',v('ubsObs'))]);
 add('HOSPITAL REFERÊNCIA',[s('Referência',v('hosp')),s('Distância (km)',v('hKm')),s('Telefone',v('hTel')),s('Serviços ofertados',lista('hServ')),s('Observações',v('hObs'))]);
 add('EQUIPAMENTOS ACESSÍVEIS',[s('Disponíveis',lista('equip'))]);
 add('KIT DA PROPRIEDADE',[sn('kit','Kit entregue.','Kit não entregue.')]);
 return p.length?'RESUMO TÉCNICO DA VISITA\n\n'+p.join('\n\n'):'';
}
document.getElementById('gerar').onclick=()=>{
 r.value=resumo();
 const falta=obrig.filter(([id])=>!v(id)).map(x=>x[1]);
 aviso.textContent=!r.value?'Preencha o formulário antes de gerar o resumo.':falta.length?'Resumo gerado. Ainda faltam campos obrigatórios: '+falta.join(' | '):'Resumo gerado.';
};
document.getElementById('copiar').onclick=()=>{
 if(!r.value){aviso.textContent='Gere o resumo antes de copiar.';return}
 r.select();aviso.textContent=document.execCommand('copy')?'Resumo copiado.':'Pressione Ctrl+C para copiar.';
};
let armado=false;
document.getElementById('limpar').onclick=e=>{
 const b=e.target;
 if(!armado){armado=true;b.textContent='Clique de novo para apagar tudo';setTimeout(()=>{armado=false;b.textContent='Limpar formulário'},4000);return}
 f.reset();r.value='';document.getElementById('sol').value='';aviso.textContent='Formulário limpo.';armado=false;b.textContent='Limpar formulário';scrollTo(0,0);
};
