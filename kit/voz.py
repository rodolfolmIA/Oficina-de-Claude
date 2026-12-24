# Narração das videoaulas com Kokoro (vozes sintéticas em português do Brasil).
#   python voz.py <pasta-modelos> <pasta-audio> [fatia] [de]   grava a narração. SO=id1,id2 limita aos vídeos citados
#   python voz.py fonemas "frase"                              mostra como a frase é lida (para criar regra em pronuncia.json)
# Os modelos estão em github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0 (kokoro-v1.0.onnx e voices-v1.0.bin).
# Nome, voz e ritmo de quem fala vêm de ../marca.js. Pronúncia vem de pronuncia.json. base.js junta tudo.
import sys,json,re,os,hashlib,subprocess
aqui=os.path.dirname(os.path.abspath(__file__))
B=json.loads(subprocess.check_output(["node","base.js","voz"],cwd=aqui)); R,P=B["videos"],B["pausa"]
CORTE=re.compile(r"([ .,:;!?…—()]+)")
if len(sys.argv)>2 and sys.argv[1]=="fonemas":
    from kokoro_onnx.tokenizer import Tokenizer
    f=json.loads(subprocess.check_output(["node","-e","const b=require('./base.js'),t=b.falado(process.argv[1]);process.stdout.write(JSON.stringify({t,s:b.sons(t)}))",sys.argv[2]],cwd=aqui))
    p=Tokenizer().phonemize(f["t"],"pt-br"); s=dict(f["s"])
    print("lido como:",f["t"]); print("fonemas:  ",p); print("corrigido:","".join(s.get(w,w) for w in CORTE.split(p))); sys.exit()
import numpy as np,soundfile as sf,onnxruntime as rt
from kokoro_onnx import Kokoro
mod,out=sys.argv[1],sys.argv[2]; fatia,de=(int(x) for x in (sys.argv[3:5] or (0,1))); os.makedirs(out,exist_ok=True)
# divide os núcleos do computador entre as fatias: sem isso, elas disputam o processador e tudo demora o dobro
o=rt.SessionOptions(); o.intra_op_num_threads=max(1,(os.cpu_count() or 1)//de)
k=Kokoro.from_session(rt.InferenceSession(mod+"/kokoro-v1.0.onnx",o,providers=["CPUExecutionProvider"]),mod+"/voices-v1.0.bin")
def fon(f):
    s=dict(f["s"]); return "".join(s.get(w,w) for w in CORTE.split(k.tokenizer.phonemize(f["t"],"pt-br")))
SR=24000; sil=lambda s:np.zeros(int(s*SR),dtype=np.float32)
so=os.environ.get("SO"); ids=[i for i in R if not so or i in so.split(",")]
if so and len(ids)!=len(so.split(",")): sys.exit("Vídeo que não existe em roteiros.js: "+", ".join(set(so.split(","))-set(ids)))
for id in ids[fatia::de]:
    v=R[id]; som=[]; t=0.; cenas=[]
    def poe(a):
        global t; som.append(a); t+=len(a)/SR
    for c in v["c"]:
        ini=t; poe(sil(P["antes"])); fr=[]
        for f in c:
            x=fon(f); h=out+"/f_"+hashlib.md5((v["voz"]+str(v["vel"])+x).encode()).hexdigest()+".wav"
            if not os.path.exists(h):
                a,_=k.create(x,voice=v["voz"],speed=v["vel"],lang="pt-br",is_phonemes=True); sf.write(h+f".{fatia}.wav",a,SR); os.replace(h+f".{fatia}.wav",h)
            a,_=sf.read(h,dtype="float32"); a0=t; poe(a); fr.append([round(a0,3),round(t,3)]); poe(sil(P["frase"]))
        poe(sil(P["depois"])); cenas.append({"ini":round(ini,3),"fim":round(t,3),"f":fr})
    poe(sil(P["fim"])); a=np.concatenate(som); sf.write(f"{out}/{id}.wav",a,SR)
    # volume a cada décimo de segundo: move a boca de quem apresenta
    n=SR//10; e=np.array([np.sqrt(np.mean(a[x:x+n]**2)) for x in range(0,len(a),n)]); m=np.percentile(e[e>.005],85)
    json.dump({"dur":round(t,3),"cenas":cenas,"boca":[0 if x<.22*m else 1 if x<.7*m else 2 for x in e],"selo":v["selo"]},open(f"{out}/{id}.json","w"))
    print(id,round(t,1),flush=True)
