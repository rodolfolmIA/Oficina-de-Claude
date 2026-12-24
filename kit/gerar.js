// Grava v/<id>.mp4 e v/<id>.jpg e atualiza selos.json e ../videos.js.
//   node gerar.js <pasta-audio> [fatia] [de]   grava os vídeos que já têm narração. SO=id1,id2 limita. CAPAS=1 refaz só as capas
//   node gerar.js indice [pasta-audio]         junta os selos das gravações e refaz ../videos.js. Rode sempre no fim
// Precisa de Node com Playwright e de ffmpeg. Antes, rode voz.py. Para saber o que está desatualizado: node conferir.js
const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),b=require('./base.js'),{R}=b;
const v=f=>path.join(b.raiz,'v',f);
if(process.argv[2]==='indice'){
  const S=b.SELOS(),au=process.argv[3];let n=0;
  if(au)for(const id of Object.keys(R)){const f=path.join(au,id+'.selo.json');if(fs.existsSync(f)){S.videos[id]=JSON.parse(fs.readFileSync(f));n++}}
  for(const id in S.videos)if(!R[id])delete S.videos[id];
  S.videos=Object.fromEntries(Object.keys(R).filter(id=>S.videos[id]).map(id=>[id,S.videos[id]]));
  b.gravaSelos(S);fs.writeFileSync(path.join(b.raiz,'videos.js'),b.indice(S));
  console.log(`videos.js pronto: ${Object.keys(S.videos).length} vídeos com selo, ${n} gravados agora.`);process.exit()}
const[,,au,a3=0,a4=1]=process.argv,FPS=25,capas=!!process.env.CAPAS;
if(!au){console.log('Uso: node gerar.js <pasta-audio> | node gerar.js indice [pasta-audio]');process.exit(1)}
(async()=>{const{chromium}=require('playwright'),nav=await chromium.launch(),p=await nav.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>{console.log('ERRO',e.message);process.exitCode=1});
await p.goto('file://'+__dirname+'/palco.html');await p.evaluate(()=>Promise.all(['700 40px "Familjen Grotesk"','500 20px Figtree','400 20px Figtree','600 20px Figtree','700 20px Figtree','400 20px "JetBrains Mono"','600 20px "JetBrains Mono"'].map(f=>document.fonts.load(f,'aé'))));
if(!await p.evaluate(()=>[...document.fonts].some(f=>f.family.includes('Familjen')&&f.status==='loaded')))console.log('ATENÇÃO: as fontes do curso não carregaram');
const cdp=await p.context().newCDPSession(p),F=b.icones(),D={};for(const k in F)D[k]=`<svg viewBox="0 0 100 100" style="overflow:visible">${F[k]}</svg>`;
const so=process.env.SO?.split(',');let ids=Object.keys(R).filter(id=>!so||so.includes(id)).filter((_,i)=>i%a4==a3);
for(const id of ids){const f=path.join(au,id+'.json'),ini=Date.now(),s=b.selo(id);if(!fs.existsSync(f)){console.log(id,'SEM NARRAÇÃO: rode voz.py');process.exitCode=1;continue}
 const t=JSON.parse(fs.readFileSync(f));if(t.selo.voz!==s.voz||''+t.selo.fala!==''+s.fala){console.log(id,'NARRAÇÃO ANTIGA: rode voz.py de novo');process.exitCode=1;continue}
 await p.evaluate(([v,t,F])=>carrega(v,t,F),[R[id],t,D]);
 // capa: título no alto, livre para o botão de assistir
 await p.evaluate(()=>quadro(2));const st=await p.addStyleTag({content:'.cena{align-items:flex-start!important}.abre svg{display:none}.abre .placa{margin-top:6px;padding-top:0}#leg,#pro{visibility:hidden}'});await p.screenshot({path:v(id+'.jpg'),type:'jpeg',quality:74});await st.evaluate(e=>e.remove());
 if(!capas){
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',''+FPS,'-i','-','-i',path.join(au,id+'.wav'),'-af','loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100','-c:v','libx264','-preset','medium','-tune','animation','-crf','25','-pix_fmt','yuv420p','-g','125','-c:a','aac','-b:a','80k','-ac','1','-movflags','+faststart','-shortest',v(id+'.mp4')],{stdio:['pipe','inherit','inherit']});
  const fim=new Promise(r=>ff.on('close',r));
  let ult=null,buf=null,n=0;const N=Math.floor(t.dur*FPS);for(let i=0;i<N;i++){const k=await p.evaluate(x=>quadro(x),i/FPS);if(!k||k!==ult){buf=Buffer.from((await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:92,optimizeForSpeed:true})).data,'base64');n++}ult=k||null;if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();if(await fim){console.log(id,'ERRO no ffmpeg');process.exitCode=1;continue}
  console.log(id,N,n,((Date.now()-ini)/1000).toFixed(0)+'s',(fs.statSync(v(id+'.mp4')).size/1e6).toFixed(2)+'MB')}
 // selo desta gravação. Com CAPAS=1, só vale se o vídeo já estava em dia
 const velho=b.SELOS().videos[id];if(capas&&(!velho||''+velho.fala!==''+s.fala)){console.log(id,'capa refeita, mas o vídeo ainda precisa ser gravado');continue}
 fs.writeFileSync(path.join(au,id+'.selo.json'),JSON.stringify({em:capas?velho.em:b.hoje(),...s,...(capas?{palco:velho.palco,cena:velho.cena}:{}),dur:t.dur,t:t.cenas.map(c=>c.f.map(x=>x[0])),fim:t.cenas.map(c=>c.fim),mp4:b.arquivo(`v/${id}.mp4`),jpg:b.arquivo(`v/${id}.jpg`)}))}
await nav.close()})();
