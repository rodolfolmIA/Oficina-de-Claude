// Gera v/<id>.mp4, v/<id>.jpg e ../videos.js. Uso: node gerar.js <pasta-audio> <pasta-saida> [fatia de] | node gerar.js indice <pasta-audio>
// SO=id1,id2 limita aos vídeos citados; CAPAS=1 refaz só as capas.
const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),R=require('./roteiros.js');
const [,,a1,a2,a3,a4]=process.argv,dir=__dirname;
const icones=()=>{const h=fs.readFileSync(dir+'/../index.html','utf8'),m=h.match(/const F=(\{[\s\S]*?\n?\});/);const F=eval('('+m[1]+')');for(const k in F)F[k]=`<svg viewBox="0 0 100 100" style="overflow:visible">${F[k]}</svg>`;return F};
if(a1==='indice'){const o={};for(const[id,v]of Object.entries(R)){const t=JSON.parse(fs.readFileSync(`${a2}/${id}.json`));o[id]={t:v.t,a:v.a,v:v.v,dur:t.dur,f:v.c.flatMap((c,i)=>c.f.map((x,j)=>[t.cenas[i].f[j][0],x])),p:v.c.flatMap((c,i)=>c.p?[{t:+(t.cenas[i].fim-.35).toFixed(2),...c.p}]:[])}}
 fs.writeFileSync(dir+'/../videos.js','// GERADO por kit/gerar.js a partir de kit/roteiros.js. Não edite à mão.\nwindow.VIDEOS = {\n'+Object.entries(o).map(([k,v])=>JSON.stringify(k)+': '+JSON.stringify(v)).join(',\n')+'\n};\n');console.log('videos.js',Object.keys(o).length);process.exit()}
(async()=>{const{chromium}=require('playwright'),b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERRO',e.message));
await p.goto('file://'+dir+'/palco.html');await p.evaluate(()=>Promise.all(['700 40px "Familjen Grotesk"','500 20px Figtree','400 20px Figtree','600 20px Figtree','700 20px Figtree','400 20px "JetBrains Mono"','600 20px "JetBrains Mono"'].map(f=>document.fonts.load(f,'aé'))));
const cdp=await p.context().newCDPSession(p),F=icones(),FPS=25;let ids=Object.keys(R);if(process.env.SO)ids=process.env.SO.split(',');else if(a4)ids=ids.filter((_,i)=>i%a4==a3);
for(const id of ids){const v=R[id],t=JSON.parse(fs.readFileSync(`${a1}/${id}.json`)),ini=Date.now();await p.evaluate(([v,t,F])=>carrega(v,t,F),[v,t,F]);
 // capa: título no alto, livre para o botão de assistir
 await p.evaluate(()=>quadro(2));const st=await p.addStyleTag({content:'.cena{align-items:flex-start!important}.abre svg{display:none}.abre .placa{margin-top:6px;padding-top:0}#leg,#pro{visibility:hidden}'});await p.screenshot({path:`${a2}/${id}.jpg`,type:'jpeg',quality:74});await st.evaluate(e=>e.remove());if(process.env.CAPAS)continue;
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',''+FPS,'-i','-','-i',`${a1}/${id}.wav`,'-af','loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100','-c:v','libx264','-preset','medium','-tune','animation','-crf','25','-pix_fmt','yuv420p','-g','125','-c:a','aac','-b:a','80k','-ac','1','-movflags','+faststart','-shortest',`${a2}/${id}.mp4`],{stdio:['pipe','inherit','inherit']});
 let ult=null,buf=null,n=0;const N=Math.floor(t.dur*FPS);for(let i=0;i<N;i++){const k=await p.evaluate(x=>quadro(x),i/FPS);if(!k||k!==ult){buf=Buffer.from((await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:92,optimizeForSpeed:true})).data,'base64');n++}ult=k||null;if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(id,N,n,((Date.now()-ini)/1000).toFixed(0)+'s',(fs.statSync(`${a2}/${id}.mp4`).size/1e6).toFixed(2)+'MB')}
await b.close()})();
