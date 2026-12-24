// MARCA DO CURSO: nome, autoria, subtítulo, avisos, personagens e endereços moram só aqui.
// Página, documentos, planilhas, vídeos, painel do administrador e certificado leem deste arquivo.
// Nos textos do curso use {curso}, {teoria} e {exemplo}. Os fatos que mudam (modelos, preços, planos) ficam em fatos.js.
// Mudou algo aqui? Dentro de kit/, rode "node conferir.js": ele diz quais vídeos, capas e arquivos precisam ser refeitos.
(raiz=>{
const MARCA={
  curso:'IA do Zero ao Especialista',
  subtitulo:'Aprenda a usar o Claude na prática, do primeiro pedido aos projetos da empresa. Curso independente.',
  aviso:'Curso independente. Não é produzido, patrocinado nem certificado pela Anthropic. Claude e Anthropic são marcas da Anthropic, PBC, citadas apenas para identificar a ferramenta ensinada.',
  outrasMarcas:'Microsoft, Google, GitHub, Apple e as demais marcas citadas pertencem aos seus donos e também aparecem só para identificar as ferramentas. Nenhuma dessas empresas tem relação com o curso.',
  // quem responde pelo curso: aparece nos direitos, no certificado e na página de privacidade. É público: não ponha e-mail aqui
  autor:'Rodolfo Martins',papelAutor:'Responsável pelo curso',ano:2026,
  // quem dá aula: "teoria" e "exemplo" são as chaves usadas nos roteiros e em videos.js
  pessoas:{
    teoria:{nome:'Stella',artigo:'a',papel:'Teoria',voz:'pf_dora',velocidade:.97},
    exemplo:{nome:'Vasco',artigo:'o',papel:'Exemplo',voz:'pm_alex',velocidade:1}},
  site:'https://rodolfolmia.github.io/IA-do-Zero-ao-Especialista/',
  repositorio:'https://github.com/rodolfolmIA/IA-do-Zero-ao-Especialista',
  // nomes que o curso já teve e que não podem mais aparecer em nenhum texto, vídeo ou arquivo
  antigos:['Oficina de Claude','Oficina-de-Claude','Dora','Alex'],
  // empresas e pessoas reais que já foram usadas em casos. Os casos do curso são todos inventados
  semCaso:['Doctolib','T-Mobile','Capitec','TrueNAS','Jamf','Miro','World Wide Technology','WWT','MVB Bank','Advantage Solutions','Cyera','Provencher','Pro Homes','Shahs of Kabob','Ebrahimi','Mya Dalton','Rillet','Uberoi','Snyk','Ruhel','Pave','Gresham','Chelsea Larsson','Boris Cherny']};
// frases montadas com os nomes, para não repetir nome em dois lugares
const{teoria:T,exemplo:X}=MARCA.pessoas;
[T,X].forEach(p=>{p.rotulo=`${p.papel} com ${p.artigo} ${p.nome}`});
MARCA.direitos=`© ${MARCA.ano} ${MARCA.autor}. Todos os direitos reservados.`;
MARCA.boasVindas=`Conheça ${T.artigo} ${T.nome} e ${X.artigo} ${X.nome}`;

// troca {curso}, {teoria}, {exemplo} e os fatos de fatos.js pelo texto de verdade, em qualquer objeto
MARCA.fichas=()=>({curso:MARCA.curso,teoria:MARCA.pessoas.teoria.nome,exemplo:MARCA.pessoas.exemplo.nome,...(raiz.FATOS?.fichas||{})});
MARCA.texto=(s,f=MARCA.fichas())=>s.replace(/\{([a-z][a-z0-9-]*)\}/g,(m,k)=>k in f?f[k]:m);
MARCA.aplica=(x,f=MARCA.fichas())=>{if(typeof x==='string')return MARCA.texto(x,f);if(x&&typeof x==='object')for(const k in x)x[k]=MARCA.aplica(x[k],f);return x};
raiz.MARCA=MARCA;if(typeof module==='object')module.exports=MARCA;
})(typeof window==='object'?window:globalThis);
