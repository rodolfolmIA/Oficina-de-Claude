# Narração das videoaulas com Kokoro (vozes sintéticas em pt-BR). Uso: python voz.py <pasta-modelos> <pasta-audio> <fatia> <de>
# Modelos: github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0 (kokoro-v1.0.onnx e voices-v1.0.bin)
import sys,json,re,os,hashlib,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
mod,out,fatia,de=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
aqui=os.path.dirname(os.path.abspath(__file__)); os.makedirs(out,exist_ok=True)
R=json.loads(subprocess.check_output(["node","-e","process.stdout.write(JSON.stringify(require('./roteiros.js')))"],cwd=aqui))
VOZ={"dora":("pf_dora",.97),"alex":("pm_alex",1.0)}
# ajustes de texto antes de fonetizar
TXT=[(r"GitHub","guíti rábi"),(r"Commit changes","comíti tchêindjis"),(r"\b[Cc]ommits\b","comítis"),(r"\b[Cc]ommit\b","comíti"),(r"\b[Bb]ranches\b","brêntchis"),(r"\b[Bb]ranch\b","brêntchi"),(r"[Pp]ull requests","pul ricuéstis"),(r"[Pp]ull request","pul ricuésti"),(r"\b[Ii]ssues\b","íchus"),(r"\b[Ii]ssue\b","íchu"),(r"\b[Mm]erge\b","mârdji"),(r"\bActions\b","équichons"),(r"\bPages\b","pêidjis"),(r"\bProjects\b","prójectis"),(r"README","ridimí"),(r"\bRevert\b","rivârti"),(r"\bmain\b","mêin"),(r"\bSecrets\b","sícretis"),(r"code owners","côudi ôuners"),(r"REVIEW\.md","riviú eme dê"),(r"Markdown","márqui dáun"),
(r"PowerPoint","páuer póinti"),(r"\bWord\b","uôrdi"),(r"Outlook","áuti lúqui"),(r"\bOffice\b","ófici"),(r"OneDrive","uãn dráivi"),(r"World Wide Technology","uôrdi uáidi tecnólodji"),(r"\bJamf\b","djémfi"),(r"T-Mobile","ti môubail"),
(r"SKILL\.md","skill eme dê"),(r"CLAUDE\.md","Claude eme dê"),(r"\bAPI\b","á-pê-i"),(r"\bIA\b","i á"),(r"[“”]",""),(r"\bMCP\b","eme cê pê"),(r"\beval\b","ival"),
(r"\bTI\b","tê-i"),(r"\bABC\b","á-bê-cê"),(r"\bCNPJ\b","cê-ene-pê-jota"),(r"App Store","épi istór"),(r"Google Play","gúgou plêi"),(r"\b[Aa]pps\b","épis"),(r"\b[Aa]pp\b","épi"),(r"AppSheet","épi chíti"),(r"SharePoint","xér póinti"),(r"Power BI","páuer bi-ái"),(r"Power Automate","páuer ótomeiti"),(r"Power","páuer"),(r"Apps Script","épis iscrípti"),(r"Workspace","uôrk ispêici"),(r"Expo","ékspo"),(r"Flutter","fláter"),(r"Google","gúgou"),(r"Teams","tímis"),(r"iPhone","aifône"),(r"Android","androide"),(r"\bDuet\b","duéti"),(r"\bWindows\b","uíndous"),(r"\bTeam\b","tími"),(r"\bPro\b","prou"),(r"\bLink\b","línki"),(r"[Nn]ewsletters?","niuslétter"),(r"\bJess\b","djéssi"),(r"\bMya\b","máia")]
# correções fonéticas de nomes em inglês
FON={"klˈaʊdʒy":"klˈɔdʒy","klˈaʊdʒj":"klˈɔdʒj","xˌidʒimˈi":"xˌidmˈi","esˈɛʊ":"eksˈɛʊ","zlˈaɪdʒy":"izlˈaɪdʒy","opˈus":"ˈɔpus","fˈably":"fˈeɪbow","soŋnˈɛtʃ":"sˈɔnetʃy","aɪkˈu":"xaɪkˈu","ʃˈatʃ":"tʃˈætʃy","skˈil":"iskˈiw","skˈils":"iskˈiws",
"ˌaɾətʃifˈaktʃ":"ˈaɾtʃifɛktʃy","ˌaɾətʃifˈakts":"ˈaɾtʃifɛkts","kˈɔdʒy":"kˈoʊdʒy","ˈʊk":"xˈuky","oˈoks":"xˈuks","pluʒˈin":"plˈuɡin","zlˈak":"izlˈɛky","ʒemˈeɪl":"dʒimˈeɪw","imˈeɪl":"imˈeɪw","wˈɛb":"uˈɛby","zlˈaɪdʒys":"izlˈaɪdʒys","tˈaɡ":"tˈæɡy","ʒˈitʃ":"ɡˈitʃy","bˈuɡ":"bˈɐɡy","lˈʊp":"lˈupy","prˈomptʃ":"prˈomptʃy","krˈowmi":"krˈoʊmy"}
k=Kokoro(mod+"/kokoro-v1.0.onnx",mod+"/voices-v1.0.bin")
def fon(t):
    for a,b in TXT: t=re.sub(a,b,t)
    p=k.tokenizer.phonemize(t,"pt-br")
    return "".join(FON.get(w,w) for w in re.split(r"([ .,:;!?…—()]+)",p))
SR=24000; sil=lambda s:np.zeros(int(s*SR),dtype=np.float32)
so=os.environ.get("SO"); R={k_:v_ for k_,v_ in R.items() if not so or k_ in so.split(",")}  # SO=id1,id2 limita aos vídeos citados
for i,(id,v) in enumerate(R.items()):
    if i%de!=fatia: continue
    voz,vel=VOZ[v["v"]]; som=[]; t=0.; cenas=[]
    def poe(a):
        global t; som.append(a); t+=len(a)/SR
    for c in v["c"]:
        ini=t; poe(sil(.45)); fr=[]
        for j,f in enumerate(c["f"]):
            h=out+"/f_"+hashlib.md5((voz+str(vel)+fon(f)).encode()).hexdigest()+".wav"
            if not os.path.exists(h):
                a,_=k.create(fon(f),voice=voz,speed=vel,lang="pt-br",is_phonemes=True); sf.write(h,a,SR)
            a,_=sf.read(h,dtype="float32"); a0=t; poe(a); fr.append([round(a0,3),round(t,3)]); poe(sil(.30))
        poe(sil(.5)); cenas.append({"ini":round(ini,3),"fim":round(t,3),"f":fr})
    poe(sil(.5)); a=np.concatenate(som); sf.write(f"{out}/{id}.wav",a,SR)
    n=SR//10; e=np.array([np.sqrt(np.mean(a[x:x+n]**2)) for x in range(0,len(a),n)]); m=np.percentile(e[e>.005],85)
    json.dump({"dur":round(t,3),"cenas":cenas,"boca":[0 if x<.22*m else 1 if x<.7*m else 2 for x in e]},open(f"{out}/{id}.json","w"))
    print(id,round(t,1),flush=True)
