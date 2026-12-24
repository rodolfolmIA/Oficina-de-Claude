// IMAGEM DE PRÉVIA: o cartão que aparece quando alguém recebe o link do curso (WhatsApp, e-mail, galeria do Claude).
//   node previa.js     desenha ../previa.png com o nome e a frase de marca.js e registra o selo
// Precisa de Node com Playwright. Depois, rode node conferir.js.
const path=require('path'),b=require('./base.js'),{MARCA}=b,L=1200,A=630;
const E=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
// parede de ferramentas em volta da placa. O nome fica no quadrado do meio, porque alguns aplicativos cortam as laterais
const PAREDE=[['lanterna','motor','canivete','esquadro','cadeado','martelo','relogio','tomada'],['caixa','engrenagem',,,,,'capacete','lupa'],['trena','rolo',,,,,'chave','furadeira'],['balanca','campainha','planta','lapis','prumo','extintor','carimbo','alicate']];
const X=[70,208,361,514,686,839,992,1130],Y=[68,233,397,562],T=92;
const html=()=>{const F=b.icones();return`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@700&family=Figtree:wght@400;600&display=block"><style>
*{box-sizing:border-box;margin:0}body{position:relative;width:${L}px;height:${A}px;overflow:hidden;font-family:Figtree,sans-serif;background:#ffc825 radial-gradient(circle,#dfa600 4px,transparent 4.8px) 0 0/40px 40px}
svg{position:absolute;width:${T}px;height:${T}px;overflow:visible}
div{position:absolute;left:270px;top:134px;width:660px;height:362px;border-radius:24px;background:#1b1a17;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
h1{font:700 92px/1.02 "Familjen Grotesk",sans-serif;letter-spacing:-.01em;color:#ffc825;white-space:pre}p{font-size:34px;font-weight:600;line-height:1.2;margin-top:20px;max-width:600px;text-wrap:balance}small{font-size:25px;margin-top:10px;color:#d8d3c5}
</style></head><body>${PAREDE.map((l,i)=>l.map((k,j)=>`<svg viewBox="0 0 100 100" style="left:${X[j]-T/2}px;top:${Y[i]-T/2}px">${F[k]}</svg>`).join('')).join('')}
<div><h1>${E(MARCA.curso)}</h1><p>${E(MARCA.subtitulo.split(/[,.]/)[0])}</p><small>Curso independente, em português</small></div>
<script>
// o nome em duas linhas parecidas, sem terminar linha em palavra curta (“ao”, “de”), no maior tamanho que cabe
document.fonts.load('700 92px "Familjen Grotesk"','aé').then(()=>document.fonts.ready).then(()=>{const h=document.querySelector('h1'),w=h.textContent.split(' '),c=document.createElement('canvas').getContext('2d'),m=s=>c.measureText(s).width;c.font='700 100px "Familjen Grotesk"';
let o=[m(h.textContent),h.textContent];for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),z=w.slice(i).join(' '),x=Math.max(m(a),m(z));if(w[i-1].length>2&&x<o[0])o=[x,a+'\\n'+z]}
h.textContent=o[1];h.style.fontSize=Math.min(96,59000/o[0]).toFixed(1)+'px';document.body.dataset.pronta=1})
</script></body></html>`};
const fonte=()=>b.resumo(html());
module.exports={fonte};
if(require.main===module)(async()=>{const{chromium}=require('playwright'),n=await chromium.launch(),p=await n.newPage({viewport:{width:L,height:A}});
  await p.setContent(html(),{waitUntil:'networkidle'});await p.waitForSelector('body[data-pronta]',{timeout:15000});
  if(!await p.evaluate(()=>['Familjen','Figtree'].every(x=>[...document.fonts].some(f=>f.family.includes(x)&&f.status==='loaded')))){console.log('NÃO GRAVADA: as fontes do curso não carregaram. Confira a internet e rode de novo');await n.close();process.exit(1)}
  await p.screenshot({path:path.join(b.raiz,'previa.png')});await n.close();
  const S=b.SELOS();S.previa={em:b.hoje(),fonte:fonte(),saida:b.arquivo('previa.png')};b.gravaSelos(S);
  console.log(`previa.png pronta: ${L}x${A}, ${Math.round(require('fs').statSync(path.join(b.raiz,'previa.png')).size/1024)} KB, com selo.`)})();
