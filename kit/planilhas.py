# Gera ../planilhas.js (prévia, fórmulas e arquivo saem da mesma fonte). Uso: python3 planilhas.py <pasta-temporária>
# Precisa de openpyxl e do LibreOffice (soffice), que calcula o resultado de cada fórmula.
import sys,os,json,subprocess,datetime as D
from openpyxl import Workbook,load_workbook
tmp=sys.argv[1]; os.makedirs(tmp,exist_ok=True)
d=lambda s:D.date(*map(int,s.split("-")))
# célula: valor simples ou "=FÓRMULA" (nomes em inglês). fmt por coluna: m moeda, d data, p porcentagem, i inteiro, n número
def L(titulo,nota,cab,lin,fmt,larg,alerta=None,lista=None,ent=None,cel=None):
    return dict(titulo=titulo,nota=nota,cab=cab,lin=lin,fmt=fmt,larg=larg,alerta=alerta,lista=lista,ent=ent or [],cel=cel or {})
W={}
# as somas vão até a linha 1000, para as linhas novas entrarem na conta
# em toda aba: linha 1 = título, linha 2 = nota, linha 3 = cabeçalho, dados a partir da linha 4
# ---------------------------------------------------------------- fluxo de caixa
lan=[("2027-01-05","Saída","Aluguel","Aluguel do galpão",4500),("2027-01-06","Entrada","Vendas","Mercado Aurora",14200),("2027-01-07","Saída","Fornecedores","QuimiLar",9800),
("2027-01-12","Saída","Frete","Transportadora",2900),("2027-01-13","Entrada","Vendas","Rede Bom Preço",16800),("2027-01-15","Saída","Fornecedores","Embala Já",6300),
("2027-01-18","Saída","Contas","Energia e internet",1350),("2027-01-20","Entrada","Vendas","Padaria Sol",5400),("2027-01-20","Saída","Impostos","Guias do mês",7600),
("2027-01-27","Entrada","Vendas","Hotel Mirante",9700),("2027-01-29","Saída","Folha","Salários",19800),
("2027-02-03","Entrada","Vendas","Mercado Aurora",15100),("2027-02-04","Saída","Fornecedores","QuimiLar",10400),("2027-02-05","Saída","Aluguel","Aluguel do galpão",4500),
("2027-02-09","Saída","Frete","Transportadora",3100),("2027-02-10","Entrada","Vendas","Rede Bom Preço",17200),
("2027-02-17","Entrada","Vendas","Padaria Sol",5900),("2027-02-18","Saída","Contas","Energia e internet",1350),("2027-02-19","Saída","Impostos","Guias do mês",7900),
("2027-02-24","Entrada","Vendas","Hotel Mirante",12400),("2027-02-26","Saída","Folha","Salários",19800)]
F=1000; X="'Lançamentos'!"
fl=[]
for i in range(8):
    r=4+i
    fl.append([i+1,"='Parâmetros'!$B$6" if i==0 else f"=B{r-1}+7",f"=B{r}+6",f'=SUMIFS({X}$E$4:$E${F},{X}$B$4:$B${F},"Entrada",{X}$F$4:$F${F},A{r})',f'=SUMIFS({X}$E$4:$E${F},{X}$B$4:$B${F},"Saída",{X}$F$4:$F${F},A{r})',f"=D{r}-E{r}","='Parâmetros'!$B$4+F4" if i==0 else f"=G{r-1}+F{r}",f"=IF(G{r}<'Parâmetros'!$B$5,\"Abaixo do mínimo\",\"OK\")"])
ext=[("2027-01-05","ALUGUEL GALPAO",-4500,-4500),("2027-01-06","PIX MERCADO AURORA",14200,14200),("2027-01-07","QUIMILAR",-9800,-8900),("2027-01-08","TARIFA PACOTE",-89.9,0),("2027-01-12","FRETE",-2900,-2900),("2027-01-13","PIX REDE BOM PRECO",16800,16800),("2027-01-15","EMBALA JA",-6300,-6300),("2027-01-15","EMBALA JA",-6300,0)]
W["fluxo-de-caixa"]=[
("Parâmetros",L("Fluxo de caixa: parâmetros","Troque os valores em amarelo. O resto da planilha se ajusta.",["Item","Valor"],[["Saldo inicial",18500],["Caixa mínimo",10000],["Primeira segunda-feira",d("2027-01-04")]],["","m"],[30,18],ent=[1],cel={"B6":"d"})),
("Lançamentos",L("Lançamentos previstos","Uma linha por entrada ou saída. A semana é calculada pela data.",["Data","Tipo","Categoria","Descrição","Valor","Semana"],[[d(a),b,c,e,v,f"=INT((A{4+i}-'Parâmetros'!$B$6)/7)+1"] for i,(a,b,c,e,v) in enumerate(lan)],["d","","","","m","i"],[13,11,16,24,15,10],lista={1:["Entrada","Saída"]},ent=[0,1,2,3,4])),
("Fluxo",L("Saldo por semana","Olhe a coluna Situação primeiro. Ela avisa quando o saldo fica abaixo do mínimo.",["Semana","Início","Fim","Entradas","Saídas","Resultado","Saldo final","Situação"],fl,["i","d","d","m","m","m","m",""],[10,13,13,15,15,15,15,19],alerta=[7,"OK"])),
("Categorias",L("Para onde vai o dinheiro","Total de cada categoria nas oito semanas.",["Categoria","Total","Parte das saídas"],[[c,f'=SUMIFS({X}$E$4:$E${F},{X}$C$4:$C${F},A{4+i},{X}$B$4:$B${F},"Saída")',f'=B{4+i}/SUMIFS({X}$E$4:$E${F},{X}$B$4:$B${F},"Saída")'] for i,c in enumerate(["Folha","Fornecedores","Impostos","Aluguel","Frete","Contas"])],["","m","p"],[20,16,18])),
("Conciliação",L("Extrato e controle, lado a lado","Cole o extrato, ponha o valor do seu controle ao lado e filtre o que não bate.",["Data","Descrição no extrato","Extrato","Controle","Diferença","Situação"],[[d(a),b,c,e,f"=C{4+i}-D{4+i}",f'=IF(ABS(E{4+i})<0.01,"OK","Conferir")'] for i,(a,b,c,e) in enumerate(ext)],["d","","m","m","m",""],[13,26,15,15,15,14],alerta=[5,"OK"],ent=[0,1,2,3])),
]
# ---------------------------------------------------------------- faturamento
fat=[(1038,"Loja Canto Limpo","2026-10-20",1850,0),(1041,"Mercado Aurora","2026-11-10",3200,0),(1044,"Hotel Mirante","2026-12-05",4600,2600),(1047,"Padaria Sol","2026-12-20",1270,1270),(1049,"Rede Bom Preço","2026-12-23",7400,0),(1052,"Mercado Aurora","2027-01-10",5100,0),(1055,"Hotel Mirante","2027-01-15",9700,9700),(1058,"Padaria Sol","2027-01-22",2350,0),(1060,"Rede Bom Preço","2027-02-05",16800,0),(1061,"Loja Canto Limpo","2027-02-12",2180,0),(1063,"Mercado Aurora","2027-02-19",15100,0)]
G=1000; Y="Faturas!"; H="'Parâmetros'!$B$4"
ff=[]
for i,(n,c,v,val,rec) in enumerate(fat):
    r=4+i; ve=d(v)
    ff.append([n,c,f"=D{r}-30",ve,val,rec,f"=E{r}-F{r}",f"=IF(AND(G{r}>0.009,D{r}<{H}),{H}-D{r},0)",f'=IF(G{r}<=0.009,"Recebida",IF(H{r}=0,"A vencer",IF(H{r}<=30,"1 a 30 dias",IF(H{r}<=60,"31 a 60 dias",IF(H{r}<=90,"61 a 90 dias","Mais de 90 dias")))))'])
fx=["A vencer","1 a 30 dias","31 a 60 dias","61 a 90 dias","Mais de 90 dias"]
cli=["Mercado Aurora","Rede Bom Preço","Hotel Mirante","Loja Canto Limpo","Padaria Sol"]
ped=[("P-301","Mercado Aurora",5100,1052,5100),("P-302","Padaria Sol",2350,1058,2350),("P-303","Rede Bom Preço",16800,1060,16800),("P-304","Hotel Mirante",3900,None,None),("P-305","Loja Canto Limpo",2810,1061,2180),("P-306","Mercado Aurora",15100,1063,15100),("P-307","Rede Bom Preço",4250,None,None),("P-308","Padaria Sol",1270,1047,1270)]
W["controle-de-faturamento"]=[
("Parâmetros",L("Faturamento: parâmetros","A data está fixa para o exemplo. No uso real, troque por =HOJE().",["Item","Valor"],[["Data de referência",d("2027-01-29")]],["","d"],[30,18],ent=[1])),
("Faturas",L("Faturas emitidas","Uma linha por nota. Preencha o valor recebido, mesmo que seja só uma parte.",["Nota","Cliente","Emissão","Vencimento","Valor","Recebido","Em aberto","Dias de atraso","Faixa"],ff,["i","","d","d","m","m","m","i",""],[9,21,13,13,15,15,15,15,17],ent=[0,1,3,4,5])),
("Por atraso",L("Quanto está atrasado, e há quanto tempo","É por aqui que a cobrança começa: valor alto e atraso recente têm mais chance de voltar.",["Faixa","Em aberto","Parte do total"],[[a,f"=SUMIFS({Y}$G$4:$G${G},{Y}$I$4:$I${G},A{4+i})",f"=B{4+i}/SUM($B$4:$B$8)"] for i,a in enumerate(fx)]+[["Total","=SUM(B4:B8)","=SUM(C4:C8)"]],["","m","p"],[20,16,16])),
("Por cliente",L("Situação de cada cliente","O maior atraso ajuda a escolher o tom da mensagem.",["Cliente","Em aberto","Vencido","Maior atraso (dias)"],[[c,f"=SUMIFS({Y}$G$4:$G${G},{Y}$B$4:$B${G},A{4+i})",f'=SUMIFS({Y}$G$4:$G${G},{Y}$B$4:$B${G},A{4+i},{Y}$H$4:$H${G},">0")',f"=SUMPRODUCT(MAX(({Y}$B$4:$B${G}=A{4+i})*{Y}$H$4:$H${G}))"] for i,c in enumerate(cli)],["","m","m","i"],[21,16,16,20])),
("Pedidos e notas",L("Tudo que saiu foi cobrado?","Compare cada pedido entregue com a nota emitida.",["Pedido","Cliente","Valor entregue","Nota","Valor da nota","Diferença","Situação"],[[a,b,c,n,v,f"=C{4+i}-E{4+i}",f'=IF(D{4+i}="","Entregue sem nota",IF(ABS(F{4+i})>0.009,"Valor diferente","OK"))'] for i,(a,b,c,n,v) in enumerate(ped)]+[["Total","","=SUM(C4:C11)","","=SUM(E4:E11)","=SUM(F4:F11)",""]],["","","m","i","m","m",""],[10,21,16,9,16,15,20],alerta=[6,"OK"],ent=[0,1,2,3,4])),
]
# ---------------------------------------------------------------- estoque
it=[("DET-5L","Detergente 5 L",18.5,240,12,10,40),("AGU-1L","Água sanitária 1 L",3.2,600,35,7,70),("SAB-1K","Sabão em pó 1 kg",9.8,180,9,12,30),("ESP-4","Esponja, pacote com 4",4.1,380,14,15,40),("LUV-M","Luva M, par",5.6,150,4,20,20),("PAP-8","Papel-toalha, fardo com 8",22,90,6,5,10)]
mov=[("2027-01-05","Saída","DET-5L",60,"P-288"),("2027-01-06","Saída","AGU-1L",210,"P-289"),("2027-01-07","Entrada","PAP-8",40,"NF 7702"),("2027-01-08","Saída","ESP-4",70,"P-291"),("2027-01-11","Saída","DET-5L",55,"P-293"),("2027-01-12","Saída","SAB-1K",48,"P-294"),("2027-01-13","Entrada","AGU-1L",200,"NF 7718"),("2027-01-14","Saída","AGU-1L",240,"P-296"),("2027-01-15","Saída","LUV-M",22,"P-297"),("2027-01-18","Saída","PAP-8",75,"P-299"),("2027-01-19","Entrada","DET-5L",60,"NF 7731"),("2027-01-20","Saída","DET-5L",50,"P-301"),("2027-01-21","Saída","ESP-4",45,"P-303"),("2027-01-22","Saída","SAB-1K",20,"P-305")]
M=1000; Z="Movimentos!"
ii=[]
for i,(c,n,cu,s,co,pr,se) in enumerate(it):
    r=4+i; so=lambda t:f'SUMIFS({Z}$D$4:$D${M},{Z}$C$4:$C${M},A{r},{Z}$B$4:$B${M},"{t}")'
    ii.append([c,n,cu,s,co,pr,se,f"=E{r}*F{r}+G{r}",f"=D{r}+{so('Entrada')}-{so('Saída')}",f"=I{r}/E{r}",f'=IF(I{r}<=H{r},"Comprar agora","OK")',f"=IF(I{r}<=H{r},E{r}*'Parâmetros'!$B$4+G{r}-I{r},0)",f"=I{r}*C{r}"])
abc=["DET-5L","PAP-8","AGU-1L","SAB-1K","ESP-4","LUV-M"]
ab=[[c,f"=INDEX(Itens!$B$4:$B$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))",f"=INDEX(Itens!$E$4:$E$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))*'Parâmetros'!$B$5*INDEX(Itens!$C$4:$C$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))",f"=C{4+i}/SUM($C$4:$C$9)",f"=SUM($D$4:D{4+i})",f'=IF(E{4+i}<=0.8,"A",IF(E{4+i}<=0.95,"B","C"))'] for i,c in enumerate(abc)]
cont=[("DET-5L",135),("AGU-1L",338),("SAB-1K",96),("ESP-4",256),("LUV-M",218),("PAP-8",55)]
W["controle-de-estoque"]=[
("Parâmetros",L("Estoque: parâmetros","Troque os valores em amarelo.",["Item","Valor"],[["Dias de venda para comprar",30],["Dias de venda no ano",300],["Diferença aceita na contagem",0.05]],["","i"],[32,14],ent=[1],cel={"B6":"p"})),
("Itens",L("Itens e ponto de pedido","Ponto de pedido = consumo por dia × prazo de entrega + estoque de segurança.",["Código","Item","Custo médio","Saldo inicial","Consumo por dia","Prazo (dias)","Segurança","Ponto de pedido","Saldo hoje","Cobertura (dias)","Situação","Comprar","Valor em estoque"],ii,["","","m","i","i","i","i","i","i","n","","i","m"],[10,27,13,13,13,12,11,13,12,13,16,11,16],alerta=[10,"OK"],ent=[0,1,2,3,4,5,6])),
("Movimentos",L("Entradas e saídas","Uma linha por movimento, sempre com o documento. Ajuste de contagem também entra aqui, com o motivo.",["Data","Tipo","Código","Quantidade","Documento"],[[d(a),b,c,q,o] for a,b,c,q,o in mov],["d","","","i",""],[13,11,12,13,15],lista={1:["Entrada","Saída"]},ent=[0,1,2,3,4])),
("Curva ABC",L("Poucos itens levam quase todo o dinheiro","Ordene pelo valor, do maior para o menor. Até 80% acumulado é A; até 95%, B; o resto, C.",["Código","Item","Valor vendido no ano, a custo","Parte","Acumulado","Classe"],ab,["","","m","p","p",""],[10,27,22,11,13,10])),
("Contagem",L("Contagem física","Conte sem olhar o saldo. Diferença grande pede nova contagem antes de qualquer ajuste.",["Código","Saldo no sistema","Contado","Diferença","Diferença %","Valor da diferença","Situação"],[[c,f"=INDEX(Itens!$I$4:$I$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))",q,f"=C{4+i}-B{4+i}",f"=D{4+i}/B{4+i}",f"=D{4+i}*INDEX(Itens!$C$4:$C$9,MATCH(A{4+i},Itens!$A$4:$A$9,0))",f"=IF(ABS(E{4+i})>'Parâmetros'!$B$6,\"Recontar\",\"OK\")"] for i,(c,q) in enumerate(cont)],["","i","i","i","p","m",""],[10,17,12,12,13,18,13],alerta=[6,"OK"],ent=[0,2])),
]
# ---------------------------------------------------------------- projeto de IA
op=[("Digitar pedidos que chegam por e-mail","120 por semana, digitados por duas pessoas",5,4,2),("Conferir pedidos e notas","Conferência só no fim do mês",5,3,3),("Resumir reuniões","Decisões se perdem",3,5,1),("Responder dúvidas frequentes","Mesmas dez perguntas",4,3,3),("Relatório mensal da diretoria","Um dia inteiro de copiar e colar",3,4,2),("Decidir limite de crédito","Critério na cabeça de uma pessoa",4,2,5)]
ri=[("Dado pessoal enviado sem necessidade",3,4,"Remover nome e documento antes; regra na política","Encarregado de dados"),("Erro de leitura vira pedido errado",3,4,"Conferência humana antes de gravar","Dona do processo"),("Equipe usa conta pessoal",4,3,"Contas da empresa e treinamento","TI"),("Só uma pessoa sabe manter",3,3,"Dois responsáveis e passo a passo escrito","Dona do processo"),("Fornecedor muda preço ou recurso",2,2,"Revisão a cada três meses","Patrocinadora")]
pl=[("1 e 2","Medir como é hoje","Tempo e erros de 100 pedidos","Dona do processo"),("3","Regras e acessos","Política assinada e contas criadas","TI"),("4","Treino com tarefa real","Cinco pessoas treinadas","Usuária-chave"),("5 a 8","Piloto com conferência","Planilha de medição preenchida toda sexta","Equipe do piloto"),("9","Decisão","Seguir, ajustar ou parar, com números","Patrocinadora"),("10 a 12","Ampliar","Skill compartilhada e segunda equipe","Dona do processo"),("13","Revisão","O que parou de ser usado e por quê","Patrocinadora")]
W["projeto-de-ia"]=[
("Oportunidades",L("Por onde começar","Notas de 1 a 5. Risco 5 é o mais alto. Nota = impacto × 2 + facilidade − risco.",["Processo","Como é hoje","Impacto","Facilidade","Risco","Nota","Ordem"],[[a,b,x,y,z,f"=C{4+i}*2+D{4+i}-E{4+i}",f"=RANK(F{4+i},$F$4:$F$9)"] for i,(a,b,x,y,z) in enumerate(op)],["","","i","i","i","i","i"],[38,40,11,12,9,9,10],ent=[0,1,2,3,4])),
("Retorno",L("O piloto se paga?","Valores ilustrativos. Troque os amarelos pelos seus.",["Item","Valor"],[["Tarefas por semana",120],["Minutos por tarefa, hoje",6],["Minutos por tarefa, com o Claude e a conferência",2],["Parte da equipe que usa de verdade",0.8],["Custo de uma hora de trabalho",35],["Licenças",5],["Custo mensal por licença",140],["Treinamento, uma vez",2000],["Horas liberadas por mês","=B4*(B5-B6)/60*4.33*B7"],["Valor das horas","=B12*B8"],["Custo mensal","=B9*B10"],["Resultado por mês","=B13-B14"],["Meses para pagar o treinamento",'=IF(B15>0,B11/B15,"Não se paga")']],["","n"],[48,16],ent=[1],cel={"B4":"i","B5":"i","B6":"i","B7":"p","B8":"m","B9":"i","B10":"m","B11":"m","B13":"m","B14":"m","B15":"m"})),
("Antes e depois",L("Medição do piloto","Sem a coluna Antes, ninguém consegue provar nada depois.",["Medida","Antes","Depois","Variação"],[["Minutos por pedido",6,2,"=C4/B4-1"],["Pedidos com erro, em cada 100",5,2,"=C5/B5-1"],["Horas entre o e-mail e o pedido gravado",9,3,"=C6/B6-1"],["Nota da equipe, de 0 a 10",5,8,"=C7/B7-1"]],["","n","n","p"],[42,12,12,12],ent=[0,1,2])),
("Riscos",L("Riscos e respostas","Probabilidade e impacto de 1 a 5. Nota de 12 para cima precisa de resposta antes do piloto.",["Risco","Probabilidade","Impacto","Nota","Nível","Resposta","Dono"],[[a,p,m_,f"=B{4+i}*C{4+i}",f'=IF(D{4+i}>=12,"Alto",IF(D{4+i}>=6,"Médio","Baixo"))',re,do] for i,(a,p,m_,re,do) in enumerate(ri)],["","i","i","i","","",""],[38,14,11,9,10,46,20],ent=[0,1,2,5,6])),
("90 dias",L("Plano de 90 dias","Cada etapa termina com algo que dá para mostrar.",["Semana","Etapa","Entrega","Quem responde"],[list(x) for x in pl],["","","",""],[11,28,42,20],ent=[0,1,2,3])),
]
# ---------------------------------------------------------------- treino do Excel (aula office-excel): os erros são de propósito, não corrija
desp=[("Aluguel",3200,3200,3200,3200,3200,3200),("Energia",1480,1390,1520,1410,1365,1310),("Água",210,198,225,240,215,205),("Internet",320,320,320,320,320,320),
("Limpeza",1150,1150,1150,1150,1150,1150),("Café e copa",410,385,440,402,"418",395),("Correio",96,104,88,1040,92,110),("Papelaria",275,310,290,265,330,280),("Manutenção",600,0,750,380,0,420),("Seguro",265,265,265,265,265,265)]
tl=[]
for i,x in enumerate(desp):
    r=4+i; f=f"=SUM(B{r}:G{r})"
    if x[0]=="Limpeza": f=f"=SUM(B{r}:E{r})"      # erro 1: para em abril
    if x[0]=="Energia": f=8745                      # erro 2: total digitado
    tl.append([*x,f])                               # erro 3: 418 gravado como texto; erro 4: 1040 no lugar de 104
tl.append(["Total"]+[f"=SUM({c}4:{c}{12 if c=='D' else 13})" for c in "BCDEFGH"])  # erro 5: março sem a última linha
mes=["Janeiro","Fevereiro","Março","Abril","Maio","Junho"]
certo=[[(104 if (x[0]=="Correio" and j==4) else int(x[j])) for x in desp] for j in range(1,7)]
W["treino-excel"]=[
("Despesas",L("Treino: despesas do escritório, de janeiro a junho","Há cinco erros de propósito nesta aba. Ache antes de abrir o gabarito.",["Despesa",*mes,"Total"],tl,["","m","m","m","m","m","m","m"],[16,13,13,13,13,13,13,14],ent=[1,2,3,4,5,6])),
("Banco",L("O que saiu do banco","Diferença zero quer dizer que o mês bate. As outras dizem em que mês procurar.",["Mês","Saiu do banco","Total da planilha","Diferença","Situação"],[[mes[j],sum(certo[j]),f"='Despesas'!{'BCDEFG'[j]}14",f"=C{4+j}-B{4+j}",f'=IF(ABS(D{4+j})<0.01,"OK","Conferir")'] for j in range(6)],["","m","m","m",""],[14,16,18,14,14],alerta=[4,"OK"],ent=[1])),
("Gabarito",L("Os cinco erros","Só abra depois de tentar.",["Célula","O que está errado","Mostra","O certo","Como achar"],[
["H8","A soma da limpeza para em abril",4600,6900,"Compare a fórmula com a da linha de cima"],
["H5","O total da energia foi digitado por cima da fórmula",8745,8475,"Procure número onde as vizinhas têm fórmula"],
["F9","O valor de maio está gravado como texto e fica fora da soma",0,418,"A diferença de maio é exatamente esse valor"],
["E10","Um zero a mais no correio de abril",1040,104,"Procure o mês que foge do padrão e confira a nota"],
["D14","A soma de março não pega a última linha, o seguro",7983,8248,"A diferença de março é o valor do seguro"]],["","","m","m",""],[10,44,13,13,46])),
]
# ---------------------------------------------------------------- controle administrativo
HJ="'Parâmetros'!$B$4"; JN="'Parâmetros'!$B$5"
ct=[("Imobiliária Sol Nascente","Aluguel do galpão",4500,"2027-06-30",90,"Paulo"),("Rede Clara","Internet e telefone",890,"2027-02-01",30,"Renata"),("Limpa Bem","Limpeza do galpão",2380,"2027-03-01",45,"Renata"),("Seguradora Farol","Seguro do galpão",265,"2027-02-27",30,"Paulo"),
("Copa & Cia","Café e água",410,"2027-09-10",30,"Renata"),("Frota Leve","Aluguel de uma van",3100,"2027-04-05",60,"Paulo"),("Sistema Nota Certa","Emissão de notas",349,"2027-11-30",30,"Financeiro"),("Vigia 24h","Alarme e câmeras",620,"2026-12-20",30,"Paulo")]
li=[("Alvará de funcionamento","Prefeitura","2027-03-31",60,"Paulo"),("Licença dos bombeiros","Corpo de Bombeiros","2027-01-29",60,"Paulo"),("Licença sanitária","Vigilância sanitária","2027-08-15",90,"Renata"),("Certificado digital da empresa","Autoridade certificadora","2027-02-10",30,"Financeiro"),("Certidão negativa federal","Receita Federal","2027-05-18",15,"Financeiro"),("Recarga dos extintores","Empresa credenciada","2027-01-10",20,"Renata")]
co=[("Valor por mês",2380,2150,2490),("Produtos por mês",0,380,0),("Taxa de início",0,300,0),("Meses de contrato",12,12,12)]
ta=[("Terceira cotação da copa","Renata","2027-01-08","Não"),("Fechar o restaurante para 25 pessoas","Paulo","2026-12-30","Sim"),("Consertar a porta do galpão","",None,"Não"),("Enviar documentos ao contador","Renata","2026-12-28","Não"),("Renovar a licença dos bombeiros","Paulo","2027-01-15","Não")]
W["controle-administrativo"]=[
("Parâmetros",L("Controle administrativo: parâmetros","A data está fixa para o exemplo. No uso real, troque por =HOJE().",["Item","Valor"],[["Data de referência",d("2027-01-04")],["Dias para começar a preparar",45]],["","d"],[32,16],ent=[1],cel={"B5":"i"})),
("Contratos",L("Contratos: quando avisar","A data que importa é a data-limite para avisar, e não o vencimento.",["Fornecedor","Objeto","Valor por mês","Vencimento","Dias de aviso","Data-limite","Dias que faltam","Situação","Responsável"],[[a,b,c,d(v),n,f"=D{4+i}-E{4+i}",f"=F{4+i}-{HJ}",f'=IF(D{4+i}<{HJ},"Vencido",IF(G{4+i}<=0,"Avisar agora",IF(G{4+i}<={JN},"Preparar","Em dia")))',q] for i,(a,b,c,v,n,q) in enumerate(ct)],["","","m","d","i","d","i","",""],[26,22,14,13,10,13,11,15,14],alerta=[7,"Em dia"],ent=[0,1,2,3,4,8])),
("Licenças",L("Alvarás, licenças e certidões","Os prazos são do exemplo. Confirme os seus com cada órgão e com o contador.",["Documento","Quem emite","Vence em","Dias para renovar","Começar em","Situação","Responsável"],[[a,b,d(v),n,f"=C{4+i}-D{4+i}",f'=IF(C{4+i}<{HJ},"Vencido",IF(E{4+i}<={HJ},"Começar agora",IF(E{4+i}-{HJ}<={JN},"Preparar","Em dia")))',q] for i,(a,b,v,n,q) in enumerate(li)],["","","d","i","d","",""],[32,26,13,12,13,16,14],alerta=[5,"Em dia"],ent=[0,1,2,3,6])),
("Cotações",L("Três propostas na mesma régua","Compare o custo total do período, e não o preço da capa.",["Item","Limpa Bem","Brilho Total","Casa Clara"],[*[list(x) for x in co],["Custo total",*[f"=({c}4+{c}5)*{c}7+{c}6" for c in "BCD"]],["Diferença para a menor",*[f"={c}8-MIN($B$8:$D$8)" for c in "BCD"]]],["","m","m","m"],[26,16,16,16],ent=[1,2,3],cel={"B7":"i","C7":"i","D7":"i"})),
("Tarefas",L("Pendências das reuniões","Sem dono ou sem prazo, a tarefa não anda. A situação mostra as duas coisas.",["O quê","Quem","Até quando","Feito?","Situação"],[[a,q,d(v) if v else None,f,f'=IF(D{4+i}="Sim","OK",IF(OR(B{4+i}="",C{4+i}=""),"Falta dono ou prazo",IF(C{4+i}<{HJ},"Atrasada","No prazo")))'] for i,(a,q,v,f) in enumerate(ta)],["","","d","",""],[40,14,14,10,22],lista={3:["Sim","Não"]},ent=[0,1,2,3])),
]
# ================================================================ grava, calcula, confere e exporta
FMT={"m":'"R$" #,##0.00',"d":"dd/mm/yyyy","p":"0.0%","i":"#,##0","n":"#,##0.0"}
out={}
for nome,abas in W.items():
    wb=Workbook(); wb.remove(wb.active)
    for n,a in abas:
        ws=wb.create_sheet(n); ws["A1"]=a["titulo"]; ws["A2"]=a["nota"]
        for j,c in enumerate(a["cab"]): ws.cell(3,j+1,c)
        for i,l in enumerate(a["lin"]):
            for j,v in enumerate(l):
                if v is not None and v!="": ws.cell(4+i,j+1,v)
    p=f"{tmp}/{nome}.xlsx"; wb.save(p)
    subprocess.run(["soffice","--headless","--convert-to","xlsx:Calc MS Excel 2007 XML","--outdir",tmp+"/calc",p],check=True,capture_output=True)
    v=load_workbook(f"{tmp}/calc/{nome}.xlsx",data_only=True)
    r=[]
    for n,a in abas:
        ws=v[n]; ln=[]
        for i,l in enumerate(a["lin"]):
            o=[]
            for j,c in enumerate(l):
                ref=ws.cell(4+i,j+1); x=ref.value; fm=a["cel"].get(ref.coordinate,a["fmt"][j])
                if isinstance(c,str) and c.startswith("="):
                    if x is None or (isinstance(x,str) and x.startswith("#")): raise SystemExit(f"ERRO {nome} {n} {ref.coordinate} {c} -> {x}")
                    if isinstance(x,(D.datetime,D.date)): x=x.strftime("%Y-%m-%d")
                    elif isinstance(x,float): x=round(x,10)
                    if fm=="d" and isinstance(x,(int,float)): x=(D.date(1899,12,30)+D.timedelta(days=int(x))).isoformat()
                    o.append({"f":c[1:],"v":x,**({"n":fm} if fm!=a["fmt"][j] else {})})
                else:
                    y=c.isoformat() if isinstance(c,D.date) else c
                    o.append({"v":y,"n":fm} if fm!=a["fmt"][j] else y)
            ln.append(o)
        r.append({"n":n,"t":a["titulo"],"o":a["nota"],"cab":a["cab"],"fmt":a["fmt"],"larg":a["larg"],"ent":a["ent"],**({"al":a["alerta"]} if a["alerta"] else {}),**({"lista":a["lista"]} if a["lista"] else {}),"lin":ln})
    out[nome]=r
aqui=os.path.dirname(os.path.abspath(__file__))
open(aqui+"/../planilhas.js","w").write("// Gerado por kit/planilhas.py. Não edite à mão.\nwindow.PLANILHAS="+json.dumps(out,ensure_ascii=False,separators=(",",":"))+";\n")
subprocess.run(["node",aqui+"/conferir.js","--selar","planilhas"],check=True)  # registra em selos.json que as planilhas estão em dia
for k,a in out.items():
    print("==",k)
    for s in a:
        print("  --",s["n"])
        for l in s["lin"]: print("    ",[ (c.get("v") if isinstance(c,dict) else c) for c in l])
