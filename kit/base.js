// BASE COMUM do kit: roteiros já com os nomes da marca, texto falado, selo de cada vídeo e índice dos vídeos.
// Quem usa: voz.py (narração), gerar.js (imagem), previa.js (cartão do link) e conferir.js (o que está desatualizado).
// Selo = resumo de tudo que entrou na gravação. Mudou a fala, a cena, a voz, o desenho ou o arquivo, o selo deixa de bater.
const fs=require('fs'),path=require('path'),cr=require('crypto'),dir=__dirname,raiz=path.join(dir,'..');
// o Git do Windows pode trocar a quebra de linha (\r\n). Texto é lido sempre do mesmo jeito, para o selo não mudar à toa
const le=f=>fs.readFileSync(path.join(raiz,f),'utf8').replace(/\r\n/g,'\n'),tem=f=>fs.existsSync(path.join(raiz,f));
const resumo=x=>cr.createHash('sha256').update(Buffer.isBuffer(x)?x:typeof x==='string'?x:JSON.stringify(x)).digest('hex').slice(0,12);
const arquivo=f=>tem(f)?resumo(/\.(js|json|py|html|txt)$/.test(f)?le(f):fs.readFileSync(path.join(raiz,f))):null;
const FATOS=require('../fatos.js'),MARCA=require('../marca.js'),bruto=require('./roteiros.js'),PR=JSON.parse(le('kit/pronuncia.json'));
const R=MARCA.aplica(structuredClone(bruto));

// ---- narração
const BORDA={ini:'(?<![\\p{L}\\p{N}_])',fim:'(?![\\p{L}\\p{N}_])'};
const TX=PR.texto.map(([a,b])=>[new RegExp(a.replace(/^\\b/,BORDA.ini).replace(/\\b$/,BORDA.fim),'gu'),b]);
const SO=PR.som.map(([p,de,para])=>[new RegExp(BORDA.ini+p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+BORDA.fim,'iu'),de,para]);
const falado=f=>TX.reduce((s,[a,b])=>s.replace(a,b),f);
const sons=f=>SO.filter(([r])=>r.test(f)).map(([,de,para])=>[de,para]);
const PAUSA={antes:.45,frase:.30,depois:.5,fim:.5}; // segundos de silêncio
const narra=id=>{const p=MARCA.pessoas[R[id].v];return{voz:p.voz,vel:p.velocidade,c:R[id].c.map(c=>c.f.map(f=>{const t=falado(f);return{t,s:sons(t)}}))}};

// ---- desenhos das ferramentas, os mesmos da página
let F=null;
const icones=()=>{if(F)return F;const m=le('index.html').match(/const F=(\{[\s\S]*?\n?\});/);F=eval('('+m[1]+')');return F};

// ---- selo: um resumo por cena, para dizer exatamente o que mudou
const selo=id=>{const v=R[id],n=narra(id);return{
  voz:resumo([n.voz,n.vel,PAUSA]),
  fala:n.c.map(resumo),
  palco:resumo([le('kit/palco.html'),icones()[v.i],v.v]),
  cena:v.c.map(c=>resumo([c.k,c.d,c.f]))}};
const SELOS=()=>tem('kit/selos.json')?JSON.parse(le('kit/selos.json')):{videos:{},planilhas:{}};
const gravaSelos=s=>{const l=o=>Object.keys(o).map(k=>JSON.stringify(k)+': '+JSON.stringify(o[k])).join(',\n');
  fs.writeFileSync(path.join(raiz,'kit/selos.json'),`{\n"leia": "Gerado por gerar.js, planilhas.py e previa.js. É o que entrou em cada vídeo, capa e planilha e na imagem de prévia. Não edite à mão: rode node conferir.js.",\n"videos": {\n${l(s.videos)}\n},\n"planilhas": ${JSON.stringify(s.planilhas)},\n"previa": ${JSON.stringify(s.previa||{})}\n}\n`)};
// o que mudou desde a gravação: lista de frases prontas, vazia quando está em dia. rapido=true não lê os arquivos de vídeo
const mudou=(id,s,rapido)=>{if(!s)return['nunca foi gravado'];const n=selo(id),m=[],dif=(a,b)=>a.map((x,i)=>x===b[i]?0:i+1).filter(Boolean),lista=l=>(l.length>1?'cenas ':'cena ')+l.join(', ');
  if(n.voz!==s.voz)m.push('a voz ou o ritmo da narração mudou');
  if(n.fala.length!==s.fala.length)m.push(`tinha ${s.fala.length} cenas e agora tem ${n.fala.length}`);
  else{const f=dif(n.fala,s.fala),c=dif(n.cena,s.cena);if(f.length)m.push('a fala mudou: '+lista(f));if(c.length&&''+c!==''+f)m.push('a imagem mudou: '+lista(c))}
  if(n.palco!==s.palco)m.push('o palco, a pessoa ou o desenho mudou');
  if(!rapido)for(const[k,x]of[['mp4','o vídeo'],['jpg','a capa']]){const a=arquivo(`v/${id}.${k}`);if(!a)m.push(x+' não está na pasta v/');else if(a!==s[k])m.push(x+' na pasta v/ não é o que foi gravado')}
  return m};
// ../videos.js nasce daqui: transcrição e perguntas do roteiro, tempos do selo. Vídeo desatualizado fica com o texto antigo e o aviso "x"
const velhos=()=>{const g={};try{new Function('window',le('videos.js'))(g)}catch{}return g.VIDEOS||{}};
const indice=(S=SELOS(),motivo=1)=>{const V=velhos(),o={};
  for(const id of Object.keys(R)){const v=R[id],s=S.videos[id],m=mudou(id,s,true);
    if(m.length){if(V[id])o[id]={...V[id],a:v.a,v:v.v,x:motivo};continue}
    o[id]={t:v.t,a:v.a,v:v.v,dur:s.dur,f:v.c.flatMap((c,i)=>c.f.map((x,j)=>[s.t[i][j],x])),p:v.c.flatMap((c,i)=>c.p?[{t:+(s.fim[i]-.35).toFixed(2),...c.p}]:[])}}
  return'// GERADO por kit/gerar.js a partir de roteiros.js e selos.json. Não edite à mão.\nwindow.VIDEOS = {\n'+Object.entries(o).map(([k,v])=>JSON.stringify(k)+': '+JSON.stringify(v)).join(',\n')+'\n};\n'};
const hoje=()=>new Date().toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'});
module.exports={dir,raiz,le,tem,resumo,arquivo,FATOS,MARCA,bruto,R,PR,PAUSA,falado,sons,narra,icones,selo,SELOS,gravaSelos,mudou,indice,hoje};
// voz.py chama: node base.js voz
if(require.main===module&&process.argv[2]==='voz')process.stdout.write(JSON.stringify({pausa:PAUSA,videos:Object.fromEntries(Object.keys(R).map(id=>[id,{...narra(id),selo:(({voz,fala})=>({voz,fala}))(selo(id))}]))}));
