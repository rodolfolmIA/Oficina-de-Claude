// CONFERIDOR: diz o que ficou desatualizado no curso e como refazer.
//   node conferir.js                    confere tudo. Sai com erro quando há algo para refazer
//   node conferir.js --fato modelos     mostra onde um fato de ../fatos.js aparece: aulas, vídeos, quizzes, documentos
//   node conferir.js --onde "Girassol"  mostra onde um texto aparece
//   node conferir.js --marcar "motivo"  avisa na página, em cada vídeo desatualizado, até ele ser gravado de novo
//   node conferir.js --selar planilhas  registra as planilhas (planilhas.py já faz isso no fim)
const fs=require('fs'),path=require('path'),b=require('./base.js'),{MARCA,FATOS,R}=b,[,,op,arg]=process.argv;
globalThis.window=globalThis;
const carrega=()=>{for(const f of['curso','duet','github','seguranca','escritorio','dicas','bonus','planilhas','docs'])new Function('window',b.le(f+'.js'))(globalThis);return MARCA.aplica({CURSO:globalThis.CURSO,DOCS:globalThis.DOCS,PLANILHAS:globalThis.PLANILHAS})};
const pronto=carrega(),C=pronto.CURSO,D=pronto.DOCS,ids=C.aulas.map(a=>a.id);
const inteira=(s,o='u')=>new RegExp('(?<![\\p{L}\\p{N}_])(?:'+s+')(?![\\p{L}\\p{N}_])',o),lit=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// todo texto do curso, com o lugar onde ele está
const textos=(K,V)=>{const l=[],anda=(x,onde,parte)=>{if(typeof x==='string')l.push([onde,parte,x]);else if(x&&typeof x==='object')for(const k in x)anda(x[k],onde,parte||(isNaN(k)?k:''))};
  K.CURSO.aulas.forEach(a=>anda(a,'aula '+a.id));
  for(const k of['assuntos','trilhas','guia','desafio','glossario','degraus','ideias','bancos','catalogo','novidades'])for(const i in K.CURSO[k])anda(K.CURSO[k][i],k==='bancos'?'pedidos prontos '+i:`${k} ${isNaN(i)?i:+i+1}`);
  for(const i in K.DOCS)anda(K.DOCS[i],'documento '+i);
  for(const i in K.PLANILHAS)anda(K.PLANILHAS[i],'planilha '+i);
  for(const i in V)V[i].c.forEach((c,n)=>anda([c.d,c.f,c.p],'vídeo '+i,'cena '+(n+1)));
  anda(MARCA.aplica(structuredClone(FATOS.grupos)),'página de fatos');return l};
const acha=(testes)=>{const g={};textos(pronto,R).forEach(([o,p,s],i)=>{for(const r of testes){const m=s.match(r);if(m){const k=Math.max(0,m.index-32);(g[o]=g[o]||[]).push(`${p?p+': ':''}…${s.slice(k,m.index+m[0].length+44).replace(/\s+/g,' ')}…`);break}}});return g};
const mostra=g=>{const k=Object.keys(g);if(!k.length)return console.log('Nada encontrado.');for(const o of k){console.log('\n'+o);[...new Set(g[o])].slice(0,6).forEach(x=>console.log('   '+x));if(g[o].length>6)console.log(`   e mais ${g[o].length-6}`)}
  const v=[...new Set(k.filter(x=>x.startsWith('vídeo ')).map(x=>x.slice(6)))];console.log(`\n${k.length} lugares.`+(v.length?` Vídeos: ${v.join(', ')}`:' Nenhum vídeo.'))};

if(op==='--onde'){mostra(acha([new RegExp(lit(arg||''),'iu')]));process.exit()}
if(op==='--fato'){const g=FATOS.grupos.find(x=>x.id===arg);if(!g){console.log('Fatos: '+FATOS.grupos.map(x=>x.id).join(', '));process.exit(1)}
  const donos={modelos:/^(opus|fable|sonnet|haiku|mythos|id-|api-)/,lojas:/^(play|apple)-/,github:/^gh-/,duet:/^duet-/,anpd:/^anpd-/},fi=Object.keys(FATOS.fichas).filter(k=>donos[g.id]?.test(k));
  console.log(`${g.t}. Conferido em ${g.visto}. Fontes: ${g.fonte.map(x=>x[1]).join(' ')}`);
  if(fi.length)console.log('Fichas (mude em fatos.js, e o curso inteiro acompanha): '+fi.map(k=>`{${k}} = ${FATOS.fichas[k]}`).join('; '));
  console.log('Aulas que dependem dele: '+g.usa.join(', '));
  const r=acha(g.procura.map(x=>new RegExp(x,'iu')));delete r['página de fatos'];mostra(r);process.exit()}
if(op==='--selar'){const S=b.SELOS();S.planilhas={em:b.hoje(),fonte:b.arquivo('kit/planilhas.py'),saida:b.arquivo('planilhas.js')};b.gravaSelos(S);console.log('Planilhas registradas.');process.exit()}

const S=b.SELOS(),erros=[],avisos=[],bom=[],erro=(t,l,f)=>l.length?erros.push([t,l,f]):0,ok=(t,l)=>{if(!l.length)bom.push(t)};
// 1. vídeos e capas
const ruins=Object.keys(R).map(id=>[id,b.mudou(id,S.videos[id])]).filter(x=>x[1].length),lr=ruins.map(x=>x[0]),so=lr.length<Object.keys(R).length?`SO=${lr.join(',')} `:'';
if(op==='--marcar'){fs.writeFileSync(path.join(b.raiz,'videos.js'),b.indice(S,arg||1));console.log(lr.length?`Aviso ligado em ${lr.length} vídeos: ${lr.join(', ')}`:'Nenhum vídeo desatualizado: os avisos saíram.');process.exit()}
erro('Vídeos para gravar de novo',ruins.map(([id,m])=>`${id}: ${m.join('; ')}`),['Dentro de kit/:',`   ${so}python voz.py <modelos> <audio>`,`   ${so}node gerar.js <audio>`,'   node gerar.js indice <audio>','Enquanto não grava, avise na página: node conferir.js --marcar']);
ok(`${Object.keys(R).length} vídeos e capas em dia com os roteiros`,ruins);
const sobra=fs.existsSync(path.join(b.raiz,'v'))?fs.readdirSync(path.join(b.raiz,'v')).filter(f=>!R[f.replace(/\.\w+$/,'')]):[];erro('Arquivos em v/ que nenhum roteiro usa',sobra);
// 2. índice dos vídeos
const velho=b.le('videos.js'),x=/"x":("(?:[^"\\]|\\.)*")/.exec(velho),certo=velho===b.indice(S,x?JSON.parse(x[1]):1);erro('Índice dos vídeos',certo?[]:['videos.js não é o que os roteiros e os selos dizem'],['Dentro de kit/: node gerar.js indice']);ok('videos.js confere com roteiros e selos',certo?[]:[1]);
// 3. planilhas e cópias
const pl=[];if(!S.planilhas.fonte)pl.push('as planilhas ainda não têm registro');else{if(S.planilhas.fonte!==b.arquivo('kit/planilhas.py'))pl.push('planilhas.py mudou depois que as planilhas foram feitas');if(S.planilhas.saida!==b.arquivo('planilhas.js'))pl.push('planilhas.js não é o que o programa gerou')}
erro('Planilhas para refazer',pl,['Dentro de kit/: python planilhas.py <pasta-temporária>']);ok('Planilhas em dia. Documentos do Word e certificado são montados na hora, a partir do texto atual',pl);
const cop=[['palco.html','palco.txt'],['voz.py','voz.txt'],['planilhas.py','planilhas.txt']].filter(([a,c])=>b.tem('kit/'+c)&&b.arquivo('kit/'+a)!==b.arquivo('kit/'+c)).map(([a,c])=>`kit/${c} está diferente de kit/${a}`);erro('Cópias em texto',cop,['Copie de novo o arquivo original por cima do .txt']);
// imagem de prévia do link, e quem aponta para ela
const pv=[],sp=S.previa||{};if(!b.tem('previa.png'))pv.push('previa.png não existe');else{if(sp.fonte!==require('./previa.js').fonte())pv.push('o nome, a frase ou um desenho mudou depois que previa.png foi feita');if(sp.saida!==b.arquivo('previa.png'))pv.push('previa.png não é a que o programa fez')}
erro('Imagem de prévia do link',pv,['Dentro de kit/: node previa.js']);ok('Imagem de prévia do link em dia',pv);
// 4. nomes antigos e empresas reais, em todo arquivo de texto
const arqs=[],lista=(p='')=>{for(const f of fs.readdirSync(path.join(b.raiz,p),{withFileTypes:true})){const q=p?p+'/'+f.name:f.name;if(f.isDirectory()){if(!/^(v|\.git|node_modules)$/.test(f.name))lista(q)}else if(/\.(js|html|md|gs|txt|py|json|yml)$|^(LICENSE|NOTICE)$/.test(f.name)&&q!=='marca.js')arqs.push(q)}};lista();
const nomes=[];for(const n of[...MARCA.antigos,...MARCA.semCaso]){const r=inteira(lit(n));for(const f of arqs)if(r.test(b.le(f)))nomes.push(`“${n}” ainda está em ${f}`)}
erro('Nomes que não podem aparecer',nomes,['A lista fica em marca.js: antigos e semCaso']);ok('Nenhum nome antigo e nenhuma empresa real nos casos',nomes);
// 5. fato que muda dentro de vídeo
const fala=[];for(const id in R)R[id].c.forEach((c,i)=>{const t=JSON.stringify([c.d,c.f,c.p||0]),m=t.match(/US\$ ?\d[\d.,]*|(?:Opus|Fable|Sonnet|Haiku) \d[\d.]*|(?<![\p{L}\p{N}])(?:plano (?:Free|Pro|Max|Ultra|Team|Enterprise)|Enterprise)(?![\p{L}\p{N}])/u);if(m)fala.push(`${id}, cena ${i+1}: “${m[0]}”`)});
erro('Preço, versão ou plano dentro de vídeo',fala,['Tire do roteiro e aponte para a página “Preços e limites”']);ok('Nenhum vídeo fala preço, versão de modelo ou plano',fala);
// 6. estrutura
const F=b.icones(),e=[],conta={};C.assuntos.forEach(a=>a.aulas.forEach(i=>{conta[i]=(conta[i]||0)+1;if(!ids.includes(i))e.push(`assunto ${a.id}: a aula ${i} não existe`)}));
C.aulas.forEach(a=>{const p=t=>e.push(`aula ${a.id}: ${t}`);if(conta[a.id]!==1)p('precisa estar em um assunto, e só um');if(!F[a.icone])p(`o desenho ${a.icone} não existe`);for(const t of['teoria','exemplo'])if(!R[`${a.id}-${t}`])p('falta o vídeo de '+t);(a.docs||[]).forEach(d=>D[d]||p(`o documento ${d} não existe`));
  if(a.quiz?.length!==5||a.quiz.some(q=>q[1].length!==3||!q[2]))p('o quiz precisa de 5 perguntas, com 3 opções e explicação');if(!a.ex)p('falta o exercício');if(!a.fonte?.length||a.fonte.some(f=>!/^https:\/\//.test(f[1])))p('fonte sem link')});
for(const id in R){if(R[id].a!=='boasvindas'&&!ids.includes(R[id].a))e.push(`vídeo ${id}: a aula ${R[id].a} não existe`);if(!F[R[id].i])e.push(`vídeo ${id}: o desenho ${R[id].i} não existe`);if(!MARCA.pessoas[R[id].v])e.push(`vídeo ${id}: ninguém apresenta (${R[id].v})`)}
C.trilhas.forEach(t=>t[2].forEach(i=>ids.includes(i)||e.push(`trilha ${t[0]}: a aula ${i} não existe`)));[['guia',2],['desafio',2],['glossario',2]].forEach(([k,n])=>C[k].forEach(g=>ids.includes(g[n])||e.push(`${k}: a aula ${g[n]} não existe`)));FATOS.grupos.forEach(g=>g.usa.forEach(i=>ids.includes(i)||e.push(`fatos ${g.id}: a aula ${i} não existe`)));
textos(pronto,R).forEach(([o,p,s])=>{const m=s.match(/\{(curso|teoria|exemplo|[a-z]+-[a-z-]+|opus|fable|sonnet|haiku|mythos)\}/);if(m)e.push(`${o}: a ficha ${m[0]} não existe em marca.js nem em fatos.js`)});
erro('Estrutura do curso',e);ok(`${C.aulas.length} aulas em ${C.assuntos.length} assuntos, ${Object.keys(D).length} arquivos e ${C.desafio.length} perguntas no desafio, sem ponta solta`,e);
// 7. números e nome nos textos fixos
const T={aulas:C.aulas.length,assuntos:C.assuntos.length,'v[ií]deos|videoaulas':Object.keys(R).length,arquivos:Object.keys(D).length},fx=[];
for(const f of['index.html','README.md','acesso/LEIA.md','acesso/CLOUDFLARE.md','kit/LEIA.txt','LICENSE','CREDITOS.md'])if(b.tem(f)){const s=b.le(f);if(!s.toLowerCase().includes(MARCA.curso.toLowerCase()))fx.push(`${f}: falta o nome do curso`);if(/^(index|README)/.test(f))for(const[k,n]of Object.entries(T)){const m=s.match(new RegExp('(\\d+) (?:'+k+')'));if(m&&+m[1]!==n)fx.push(`${f}: diz “${m[0]}”, e o certo é ${n}`)}}
if(b.tem('README.md')){if(!b.le('README.md').includes(MARCA.site))fx.push('README.md: falta o endereço do site');if(!b.le('index.html').includes(`property="og:image" content="${MARCA.site}previa.png"`))fx.push('index.html: a prévia do link não aponta para '+MARCA.site+'previa.png')}
if(!b.le('index.html').includes('rel="artifact-thumbnail" href="previa.png"'))fx.push('index.html: falta a linha da imagem de prévia, artifact-thumbnail');
for(const f of['LICENSE','README.md'])if(b.tem(f)&&!b.le(f).includes(MARCA.direitos))fx.push(`${f}: falta a linha “${MARCA.direitos}”`);
erro('Textos fixos',fx,['Nome e números também ficam escritos no começo do index.html, no README.md e nos avisos']);ok('Nome, autoria, números e prévia do link certos no index.html e nos textos do repositório',fx);
// 8. fatos com data
FATOS.grupos.forEach(g=>{const n=FATOS.idade(g.visto);if(n>FATOS.validade)avisos.push(`${g.id}: conferido há ${n} dias. Fonte: ${g.fonte[0][1]}`)});if(!avisos.length)bom.push(`Preços, planos e prazos conferidos há menos de ${FATOS.validade} dias (o mais antigo é de ${FATOS.visto})`);

const gh=process.env.GITHUB_ACTIONS;console.log(`${MARCA.curso}: conferência de ${b.hoje()}\n`);bom.forEach(t=>console.log('  em dia    '+t));
erros.forEach(([t,l,f])=>{console.log(`\n  REFAZER   ${t} (${l.length})`);l.slice(0,90).forEach(i=>console.log('     '+i));(f||[]).forEach(i=>console.log('     > '+i));if(gh)console.log(`::error::${t}: ${l.length}`)});
if(avisos.length){console.log(`\n  CONFERIR  Fatos com mais de ${FATOS.validade} dias (${avisos.length})`);avisos.forEach(i=>console.log('     '+i));console.log('     > Abra a fonte, corrija fatos.js, troque a data em "visto" e rode --fato <id> para achar os textos');if(gh)console.log(`::warning::${avisos.length} fatos com mais de ${FATOS.validade} dias`)}
console.log(erros.length?'\nHá mídia ou texto desatualizado.':'\nTudo em dia.');process.exit(erros.length?1:0);
