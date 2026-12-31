/* L'ECRITURE ARABE DE LA MARQUE. Extrait du moteur de la charte (coufi.js) : un mot tape ou choisi devient le dessin de la marque.
   arabe9(francais, arabe) rend ce que le site garde : un trace, des points, des hamzas, des mesures ; jamais de code. Il faut la police CBT, chargee par polices9(). */
const arabe9 = (() => {
/* L'ARABE DU LOGO, etendu a tout l'alphabet utile. Un seul trait, aussi large que le vide entre deux jambes.
   Unites : 1 = largeur du trait. x va vers la gauche, y vers le haut, la ligne est a 0. Tete a 4,6, dent a 2,8 comme dans le logo. */
const KT=2.8,KA=4.6,KPENTE=.095;
const kTete=(x,w)=>[['M',x,0],['L',x,2.5],['C',x,3.85,x+.13*w,4.6,x+.36*w,4.6],['C',x+.68*w,4.6,x+.88*w,2.8,x+.965*w,.34]];
const kColline=(x,w=3.1,h=3.05)=>[['M',x,0],['L',x,h*.42],['C',x,h*.80,x+.13*w,h,x+.38*w,h],['C',x+.72*w,h,x+.88*w,h*.62,x+.955*w,.34]];
const kLigne=(a,b)=>[['M',a,0],['L',b,0]],kJambe=(x,h=KT,b=0)=>[['M',x,h],['L',x,b]];
const kBol=x=>[['L',x,-.1],['C',x+.15,-1.9,x+1.3,-3,x+3,-3],['C',x+4.7,-3,x+5.8,-1.8,x+5.8,-.2],['L',x+5.8,.7]];
const kRoue=(x)=>[['L',x,-.1],['C',x+.15,-1.9,x+1.6,-3.05,x+3.35,-3.05],['C',x+5.1,-3.05,x+6.35,-1.7,x+6.35,-.1],['C',x+6.35,1.6,x+5.2,2.8,x+3.7,2.8],['L',x+2.5,2.8]];
const kWaw=x=>[[['M',x,0],['L',x,2.6],['C',x,3.9,x+.5,4.6,x+1.4,4.6],['C',x+2.7,4.6,x+3.7,3.4,x+3.7,1.75],['C',x+3.7,.6,x+3.1,0,x+2.1,0],['L',x,0],['Z']],[['M',x+.57,0],['L',x+.57,-1.25]]];
const kOuvert=x=>[['M',x,0],['L',x,3],['C',x,4.1,x+.35,4.6,x+.95,4.6],['C',x+1.9,4.6,x+2.57,3.6,x+2.57,2.6],['C',x+2.57,1.55,x+2.25,1,x+1.55,.92]];
const kHa=x=>[['M',x+3.3,2.95],['L',x+1.9,2.95],['C',x+.7,2.95,x,2.3,x,1.25],['L',x,0]];
const kCorps={
 dent:{I:x=>[.5,1.5,[[['M',.5,KT],['L',.5,0],['L',1.5,0]]]],M:()=>[1,2,[kLigne(0,2),kJambe(1)]],F:()=>[3,6.2,[[['M',0,0],['L',4.6,0],['C',5.4,0,5.7,.4,5.7,1.1],['L',5.7,KT-.6]],kJambe(1)]],S:()=>[2.8,5.8,[[['M',.5,KT],['L',.5,0],['L',4.3,0],['C',5.1,0,5.3,.4,5.3,1.1],['L',5.3,KT-.6]]]]},
 alif:{S:()=>[.5,1,[kJambe(.5,KA)]],F:()=>[1,1.5,[[['M',0,0],['L',1,0],['L',1,KA]]]]},
 lam:{I:()=>[.5,1.5,[[['M',.5,KA],['L',.5,0],['L',1.5,0]]]],M:()=>[1,2,[kLigne(0,2),kJambe(1,KA)]],F:()=>[1,7.3,[kLigne(0,1),[['M',1,KA],...kBol(1)]]],S:()=>[.5,6.8,[[['M',.5,KA],...kBol(.5)]]]},
 lamalif:{F:()=>[2,3.6,[[['M',0,0],['L',3.1,0],['L',3.1,KA-.8]],kJambe(1,KA)]],S:()=>[1.5,3.1,[[['M',.5,KA],['L',.5,0],['L',2.6,0],['L',2.6,KA-.8]]]]},
 ha:{I:()=>[2.4,4.6,[[...kHa(.5),['L',4.6,0]]]],M:()=>[2.9,5.1,[kLigne(0,5.1),kHa(1)]]},
 dal:{S:()=>[1.5,3.6,[[['M',2.35,3.25],['C',1.2,2.95,.5,1.95,.5,.55],['L',.5,0],['L',3.1,0]]]],F:()=>[2,4.1,[kLigne(0,3.6),[['M',2.85,3.25],['C',1.7,2.95,1,1.95,1,.55],['L',1,0]]]]},
 ra:{S:()=>[.5,1.1,[[['M',.5,KT],['L',.5,-.7],['C',.5,-1.3,.7,-1.6,1.25,-1.68]]]],F:()=>[1,1.6,[kLigne(0,1),[['M',1,KT],['L',1,-.7],['C',1,-1.3,1.2,-1.6,1.75,-1.68]]]]},
 sin:{I:()=>[2.5,5.5,[[['M',.5,KT],['L',.5,0],['L',5.5,0]],kJambe(2.5),kJambe(4.5)]],M:()=>[3,6,[kLigne(0,6),kJambe(1),kJambe(3),kJambe(5)]]},
 sad:{I:()=>[1.55,6.78,[kTete(.5,3.54),kLigne(.5,6.78),kJambe(5.78)]],M:()=>[2.05,7.28,[kTete(1,3.54),kLigne(0,7.28),kJambe(6.28)]],F:()=>[2.05,13.1,[kTete(1,3.54),kLigne(0,6.28),[['M',6.28,KT],...kRoue(6.28)]]]},
 ta:{I:()=>[2.5,5.2,[kColline(.5,4,3.3),kLigne(.5,5.2),kJambe(3.7,KA)]],M:()=>[3,5.7,[kColline(1,4,3.3),kLigne(0,5.7),kJambe(4.2,KA)]]},
 ayn:{I:()=>[2.4,5.3,[[['M',.95,2.75],['C',1.45,3.2,1.95,3.35,2.4,3.35],['C',3.45,3.35,4.1,2.6,4.1,1.65],['C',4.1,1.15,4,.7,3.75,.3]],kLigne(.5,5.3)]],M:()=>[2.4,4.8,[kLigne(0,4.8),[['M',2.4,.3],['C',1.7,1,1.2,1.8,1.1,2.7],['L',3.7,2.7],['C',3.6,1.8,3.1,1,2.4,.3]]]]},
 fa:{I:()=>[1.45,4.3,[kOuvert(.5),kLigne(.5,4.3)]],M:()=>[2.1,5.0,[kTete(1,3),kLigne(0,5.0)]]},
 kaf:{I:()=>[2.4,4.9,[[['M',.8,4.75],['L',3.7,3.2],['L',3.7,2.95],['L',1.05,1.4],['C',.4,1,.45,0,1.4,0],['L',4.9,0]]]],M:()=>[2.9,5.4,[[['M',1.3,4.75],['L',4.2,3.2],['L',4.2,2.95],['L',1.55,1.4],['C',.9,1,.95,0,1.9,0],['L',5.4,0]],kLigne(0,2)]],S:()=>[3,6.4,[[['M',.5,KA],['L',.5,0],['L',4.7,0],['C',5.6,0,5.9,.4,5.9,1.2],['L',5.9,KT-.5]],]]},
 mim:{I:()=>[2,4.9,[kColline(.5),kLigne(.5,4.9)]],M:()=>[2.5,5.4,[kColline(1),kLigne(0,5.4)]],F:()=>[2.5,4.7,[kColline(1),[['M',0,0],['L',4.1,0],['L',4.1,-2.4]]]],S:()=>[2,4.2,[kColline(.5),[['M',.5,0],['L',3.6,0],['L',3.6,-2.4]]]]},
 nun:{F:()=>[3.9,7.3,[kLigne(0,1),[['M',1,KT],...kBol(1)]]],S:()=>[3.4,6.8,[[['M',.5,KT],...kBol(.5)]]]},
 waw:{F:()=>[2.4,5.2,[kLigne(0,1),...kWaw(1)]],S:()=>[1.9,4.7,kWaw(.5)]},
 ta_:{S:()=>[2.1,4.2,[[['M',2.1,0],['C',1.1,0,.5,.7,.5,1.75],['C',.5,2.95,1.25,3.75,2.1,3.75],['C',2.95,3.75,3.7,2.95,3.7,1.75],['C',3.7,.7,3.1,0,2.1,0],['Z']]]],F:()=>[2.4,4.4,[kLigne(0,1),[['M',1,3.4],['L',1,0],['L',2.3,0],['C',3.3,0,3.9,.65,3.9,1.6],['C',3.9,2.7,2.9,3.3,1,3.3]]]]},
 ya:{S:()=>[3.5,7.1,[[['M',.95,2.7],['C',1.5,3.15,2.1,3.3,2.65,3.3],['C',3.6,3.3,4.1,2.75,4.1,2],['C',4.1,1.3,3.6,.9,2.9,.62],['L',1.9,.22],['C',1,-.14,.5,-.6,.5,-1.25],['C',.5,-2.4,1.7,-3,3.6,-3],['C',5.6,-3,6.6,-2.1,6.6,-.7],['L',6.6,.4]]]],F:()=>[4.3,8.1,[[['M',0,0],['L',.35,0],['C',1,0,1.25,-.35,1.35,-.9],['C',1.6,-2.3,2.8,-3.05,4.25,-3.05],['C',6,-3.05,7.2,-1.75,7.2,-.1],['C',7.2,1.55,6.1,2.8,4.6,2.8],['L',3.3,2.8]]]]}
};
kCorps.vide={S:()=>[.95,1.9,[]]};
kCorps.madda={S:()=>[1.7,3.3,[kJambe(1.65,KA),[['M',.35,KA+1.35],['C',.75,KA+1.95,1.2,KA+1.95,1.65,KA+1.6],['C',2.1,KA+1.25,2.55,KA+1.25,2.95,KA+1.85]]]],F:()=>[2.2,3.8,[[['M',0,0],['L',2.15,0],['L',2.15,KA]],[['M',.85,KA+1.35],['C',1.25,KA+1.95,1.7,KA+1.95,2.15,KA+1.6],['C',2.6,KA+1.25,3.05,KA+1.25,3.45,KA+1.85]]]]};
const kAnse=(x,y=2.95)=>[['L',x+.1,y],['C',x+2.2,y-.7,x+3.8,y-2.1,x+3.8,-.9],['C',x+3.8,-2.4,x+2.7,-3.1,x+1.5,-3.1],['L',x+.2,-3.1]];
kCorps.ha.S=()=>[2.3,4.9,[[['M',3.75,2.95],...kAnse(.5)]]];kCorps.ha.F=()=>[2.8,5.4,[kLigne(0,4.55),[['M',4.25,2.95],...kAnse(1)]]];
kCorps.ayn.S=()=>[2.4,5.3,[[['M',1,3.05],['C',1.45,3.35,1.9,3.45,2.3,3.45],['C',3.15,3.45,3.65,2.95,3.65,2.25],['C',3.65,1.35,2.85,.8,1.3,.8],['L',1.6,.8],['C',3.5,.8,4.75,-.2,4.75,-1.4],['C',4.75,-2.5,3.75,-3.1,2.5,-3.1],['L',1.1,-3.1]]]];
kCorps.ayn.F=()=>[2.4,5.2,[[['M',2.4,.3],['C',1.7,1,1.2,1.8,1.1,2.7],['L',3.7,2.7],['C',3.6,1.8,3.1,1,2.4,.3]],[['M',0,0],['L',2.3,0],['C',3.75,0,4.65,-.6,4.65,-1.6],['C',4.65,-2.6,3.7,-3.1,2.5,-3.1],['L',1.1,-3.1]]]];
kCorps.ta.I=()=>[2,5.2,[kColline(.5,4,3.3),kLigne(.5,5.2),kJambe(3.7,KA)]];kCorps.ta.M=()=>[2.5,5.7,[kColline(1,4,3.3),kLigne(0,5.7),kJambe(4.2,KA)]];kCorps.ta.S=()=>[2,5,[kColline(.5,4,3.3),kLigne(.5,4.5),kJambe(3.7,KA)]];kCorps.ta.F=()=>[2.5,5.5,[kColline(1,4,3.3),kLigne(0,5),kJambe(4.2,KA)]];
kCorps.sad.S=()=>[1.55,12.6,[kTete(.5,3.54),kLigne(.5,5.78),[['M',5.78,KT],...kRoue(5.78)]]];
/* lettre -> corps, points dessus (+) ou dessous (-) */
const KL={'ا':['alif'],'أ':['alif','h'],'إ':['alif','b'],'ب':['dent',-1],'ت':['dent',2],'ث':['dent',3],'ن':['nun',1],'ي':['ya',-2],'ل':['lam'],'ج':['ha',-1],'ح':['ha'],'خ':['ha',1],'د':['dal'],'ذ':['dal',1],'ر':['ra'],'ز':['ra',1],'س':['sin'],'ش':['sin',3],'ص':['sad'],'ض':['sad',1],'ط':['ta'],'ع':['ayn'],'غ':['ayn',1],'ف':['fa',1],'ق':['fa',2],'ڨ':['fa',3],'ك':['kaf','k'],'م':['mim'],'و':['waw'],'ة':['ta_',2],'ﻻ':['lamalif'],'ﻷ':['lamalif','h'],'ﻹ':['lamalif','b'],'ظ':['ta',1],'ى':['ya'],'آ':['madda'],'ء':['vide','h'],'ؤ':['waw','h'],'ئ':['ya','h'],'پ':['dent',-3],'ڤ':['fa',3]};
/* les chiffres et les signes, de la meme plume : dessines de gauche a droite, hauts comme l'alif, puis retournes comme les lettres. [largeur, traits, points] */
const KNUM='0123456789.,:/%+-!؟،()«»"';
{const s6=[['M',2.35,4.35],['C',2.1,4.52,1.85,4.6,1.6,4.6],['C',.55,4.6,0,3.4,0,1.9],['C',0,.75,.5,0,1.4,0],['C',2.25,0,2.8,.6,2.8,1.4],['C',2.8,2.2,2.25,2.75,1.45,2.75],['C',.7,2.75,0,2.35,0,1.55]],rond=(x,y,a,b)=>[['M',x,y+b],['C',x-a*.55,y+b,x-a,y+b*.55,x-a,y],['C',x-a,y-b*.55,x-a*.55,y-b,x,y-b],['C',x+a*.55,y-b,x+a,y-b*.55,x+a,y],['C',x+a,y+b*.55,x+a*.55,y+b,x,y+b],['Z']];
const N={
0:[2.9,[[['M',1.45,4.6],['C',.55,4.6,0,3.75,0,2.3],['C',0,.85,.55,0,1.45,0],['C',2.35,0,2.9,.85,2.9,2.3],['C',2.9,3.75,2.35,4.6,1.45,4.6],['Z']]]],
1:[1.25,[[['M',0,3.75],['L',1.25,4.6],['L',1.25,0]]]],
2:[2.75,[[['M',.05,3.35],['C',.15,4.15,.7,4.6,1.35,4.6],['C',2.15,4.6,2.65,4.05,2.65,3.3],['C',2.65,2.35,1.6,1.5,0,0],['L',2.75,0]]]],
3:[2.75,[[['M',.1,3.7],['C',.3,4.25,.75,4.6,1.35,4.6],['C',2.1,4.6,2.55,4.1,2.55,3.5],['C',2.55,2.85,2.05,2.45,1.2,2.45],['C',2.2,2.45,2.75,1.95,2.75,1.25],['C',2.75,.5,2.15,0,1.35,0],['C',.7,0,.2,.35,0,1]]]],
4:[3.05,[[['M',1.9,4.6],['L',0,1.35],['L',3.05,1.35]],[['M',2.15,2.6],['L',2.15,0]]]],
5:[2.75,[[['M',2.5,4.6],['L',.5,4.6],['L',.34,2.74],['C',.66,2.81,1,2.85,1.35,2.85],['C',2.2,2.85,2.75,2.25,2.75,1.42],['C',2.75,.55,2.15,0,1.3,0],['C',.7,0,.2,.35,0,.95]]]],
6:[2.8,[s6]],7:[2.7,[[['M',0,4.6],['L',2.7,4.6],['L',.85,0]]]],
8:[2.8,[[['M',1.4,2.5],['C',.7,2.5,.25,2.95,.25,3.55],['C',.25,4.15,.7,4.6,1.4,4.6],['C',2.1,4.6,2.55,4.15,2.55,3.55],['C',2.55,2.95,2.1,2.5,1.4,2.5],['C',.55,2.5,0,2,0,1.25],['C',0,.5,.55,0,1.4,0],['C',2.25,0,2.8,.5,2.8,1.25],['C',2.8,2,2.25,2.5,1.4,2.5]]]],
9:[2.8,[s6.map(q=>[q[0],...q.slice(1).map((v,i)=>i%2?4.6-v:2.8-v)])]],
'.':[.48,[],[[.24,.24]]],':':[.48,[],[[.24,.24],[.24,2.9]]],'!':[.48,[[['M',.24,4.6],['L',.24,2.05]]],[[.24,.24]]],
'؟':[2.6,[[['M',2.6,3.45],['C',2.5,4.2,1.9,4.6,1.25,4.6],['C',.5,4.6,0,4.1,0,3.4],['C',0,2.6,1.25,2.75,1.25,2.05]]],[[1.25,.24]]],
',':[.45,[[['M',.45,.3],['L',0,-.95]]]],'،':[.5,[[['M',0,.05],['L',.5,1.3]]]],'-':[1.5,[[['M',0,2.1],['L',1.5,2.1]]]],'/':[1.9,[[['M',0,-.2],['L',1.9,4.8]]]],
'(':[1.05,[[['M',0,5],['C',.7,4.1,1.05,3.1,1.05,2.1],['C',1.05,1.1,.7,.1,0,-.8]]]],')':[1.05,[[['M',1.05,5],['C',.35,4.1,0,3.1,0,2.1],['C',0,1.1,.35,.1,1.05,-.8]]]],
'«':[2.1,[[['M',0,3.35],['L',.85,2.1],['L',0,.85]],[['M',1.25,3.35],['L',2.1,2.1],['L',1.25,.85]]]],'»':[2.1,[[['M',.85,3.35],['L',0,2.1],['L',.85,.85]],[['M',2.1,3.35],['L',1.25,2.1],['L',2.1,.85]]]],'"':[1.1,[[['M',0,4.8],['L',0,3.7]],[['M',1.1,4.8],['L',1.1,3.7]]]],
'+':[2.2,[[['M',0,2.1],['L',2.2,2.1]],[['M',1.1,1],['L',1.1,3.2]]]],'%':[3.9,[rond(.85,3.55,.85,1.05),[['M',.75,0],['L',3.15,4.6]],rond(3.05,1.05,.85,1.05)]]};
for(const l of KNUM){const[w,tr,pt=[]]=N[l],x=v=>+(.5+w-v).toFixed(3),R=[0,w+1,tr.map(t=>t.map(q=>[q[0],...q.slice(1).map((v,i)=>i%2?v:x(v))])),pt.map(q=>[x(q[0]),q[1]])];kCorps['n'+l]={S:()=>R};KL[l]=['n'+l]}}
const KSEUL='اأإآدذرزوؤةءىﻻﻷﻹ'+KNUM;
/* un nombre se lit de gauche a droite au milieu de l'arabe : la plume, qui avance vers la gauche, le prend par la fin */
const kSens=t=>t.replace(/[+\-]?\d+(?:[.,:\/]\d+)*%?/g,n=>[...n].reverse().join(''));
const kPoints=(n,x,y,r,h)=>n===1?[[x,y]]:n===2?[[x-.92,y],[x+.92,y]]:h?[[x-.92,y],[x+.92,y],[x,y+1.55]]:[[x-.92,y],[x+.92,y],[x,y-1.55]];
/* un texte tape au clavier : on garde les lettres qu'on sait dessiner */
const arNet=t=>[...String(t).normalize('NFC').replace(/[\u064B-\u0652\u0640\u200c-\u200f]/g,'').replace(/ک/g,'ك').replace(/ی/g,'ي').replace(/[گݣڭ]/g,'ڨ').replace(/ٱ/g,'ا').replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٪/g,'%').replace(/\?/g,'؟').replace(/[“”„]/g,'"').replace(/ہ|ھ/g,'ه').replace(/ل[أآ]/g,'ﻷ').replace(/لإ/g,'ﻹ').replace(/لا/g,'ﻻ')].filter(l=>l===' '||KL[l]).join('').replace(/ +/g,' ').trim();
/* mot -> traits en unites. e = etirement en plus apres chaque liaison (tableau ou fonction de l'indice) */
const KCACHE={};
const kSuit=(s,dx)=>{const o=[];let p=null;for(const q of s){if(q[0]==='M')p=[q[1],q[2]];else if(q[0]==='L'){const n=Math.max(1,Math.ceil(Math.hypot(q[1]-p[0],q[2]-p[1])/.4));for(let i=1;i<=n;i++)o.push([p[0]+(q[1]-p[0])*i/n+dx,p[1]+(q[2]-p[1])*i/n]);p=[q[1],q[2]]}else if(q[0]==='C'){for(let i=1;i<=10;i++){const t=i/10,u=1-t;o.push([u**3*p[0]+3*u*u*t*q[1]+3*u*t*t*q[3]+t**3*q[5]+dx,u**3*p[1]+3*u*u*t*q[2]+3*u*t*t*q[4]+t**3*q[6]])}p=[q[5],q[6]]}}return o};
function kMot(t,e=[],esp=2.2,air=.42,o=0){t=arNet(t);const cle=t+'|'+(typeof e==='function'?Math.random():e.map(v=>v?.toFixed?.(3)).join())+'|'+esp+'|'+air+'|'+o;if(KCACHE[cle])return KCACHE[cle];const r=.74,ec=air+o,T=[],D=[],J=[],PR=[];let X=0;const L=[...kSens(t)];
 L.forEach((l,i)=>{if(l===' '){X+=esp;return}const[co,pt]=KL[l],av=L[i-1],ap=L[i+1],d=av&&av!==' '&&!KSEUL.includes(av)&&!KNUM.includes(l),g=ap&&ap!==' '&&!KSEUL.includes(l)&&!KNUM.includes(ap),C=kCorps[co==='nun'&&g?'dent':co==='ya'&&g?'dent':co],f=C[d?(g?'M':'F'):(g?'I':'S')]||C.F||C.S||C.M,[m,a,tr,pj]=f();
  let P=pj||[];if(pt==='h')P=[[m,({dent:KT,vide:.3}[co]??(co==='ya'?(g?KT:3.3):KA))+.5+ec+.72,'h']];else if(pt==='b')P=[[m,-.5-ec-.72,'h']];else if(pt==='k'){if(!g)P=[[3.1,3,'h']]}else if(pt){const n=Math.abs(pt),haut=pt>0,to=haut?({dent:KT,nun:g?KT:1.2,ra:KT,sin:KT,ha:2.95,ta:3.3,ayn:3.35,dal:3.25,sad:KA,fa:KA,ta_:3.75}[co]||KT):(co==='ya'&&!g?-3.05:0);P=kPoints(n,m,haut?to+.5+ec+r:to-.5-ec-r,r,haut)}
  /* les points ne touchent ni les voisins ni leurs points : on ecarte juste ce qu'il faut */
  const moi=tr.flatMap(q=>kSuit(q,0)).filter(q=>Math.abs(q[1])>.05||!g&&!d);let s=0;const lim=r+.5+.24+o,lp=2*r+.24;
  if(PR.length)for(;s<3.2;s+=.08){let ok=true;for(const q of PR.slice(-3)){for(const a_ of P){if(q.tr.some(b=>Math.abs(b[1])>.05&&Math.hypot(a_[0]+X+s-b[0],a_[1]-b[1])<lim)||q.P.some(b=>Math.hypot(a_[0]+X+s-b[0],a_[1]-b[1])<lp)){ok=false;break}}if(ok)for(const b of q.P)if(moi.some(c=>Math.abs(c[1])>.05&&Math.hypot(c[0]+X+s-b[0],c[1]-b[1])<lim)){ok=false;break}if(!ok)break}if(ok)break}
  if(s>0){if(d){T.push([['M',X-.1,0],['L',X+s+.1,0]])}X+=s}
  tr.forEach(q_=>T.push(q_.map(q=>{const w=[q[0]];for(let k=1;k<q.length;k+=2)w.push(q[k]+X,q[k+1]);return w})));P.forEach(q=>D.push([q[0]+X,q[1],q[2]]));PR.push({tr:moi.map(q=>[q[0]+X,q[1]]),P:P.map(q=>[q[0]+X,q[1]])});
  X+=a;if(g){const q=typeof e==='function'?e(i):e[i]||0;if(q){T.push([['M',X-.1,0],['L',X+q+.1,0]]);J.push([X,X+q])}X+=q}else if(ap&&ap!==' ')X+=.85});
 let h=0,b=0;T.forEach(q=>kSuit(q,0).forEach(v=>{h=Math.max(h,v[1]+.5);b=Math.min(b,v[1]-.5)}));D.forEach(q=>{h=Math.max(h,q[1]+r);b=Math.min(b,q[1]-r)});
 return KCACHE[cle]={T,D,J,w:X,h,b,r}}

const mArabe=(ar,e,aire,o)=>kMot(arNet(ar),e,aire,.42,o), R=.66, VV=.1224*KA/(1-.1224);
/* le trait s'allonge, jamais la lettre : le mot arabe prend la largeur du mot francais */
const fait=(fr,t,E=1.8)=>{t=String(t||'').trim();if(!arNet(t))return null;const cx=document.createElement('canvas').getContext('2d');cx.font='100px CBT';const ls=.07,T=String(fr).toUpperCase();cx.letterSpacing='7px';const juste=cx.letterSpacing==='7px',mt=cx.measureText(T),plus=juste?0:7*[...T].length,lb=-mt.actualBoundingBoxLeft/100,W=(mt.actualBoundingBoxLeft+mt.actualBoundingBoxRight+Math.max(0,plus-7))/100,rb=(mt.width+plus)/100-(mt.actualBoundingBoxRight+Math.max(0,plus-7))/100;
 const w0=mArabe(t,[],E,.05).w,u=Math.min(.27,Math.max(.2,W/(w0*1.5))),s=arNet(t),L=[...s],J=L.map((l,i)=>l!==' '&&L[i+1]&&L[i+1]!==' '&&!KSEUL.includes(l)?1:0),N=J.reduce((a,b)=>a+b,0),m=Math.max(0,W/u-w0),e=J.map(j=>N?m*j/N:0),M=mArabe(t,e,E,.05);
 let d='';M.T.forEach(s=>s.forEach(q=>{d+=q[0]==='M'?`M${q[1].toFixed(2)} ${(q[2]/R).toFixed(2)}`:q[0]==='L'?`L${q[1].toFixed(2)} ${(q[2]/R).toFixed(2)}`:q[0]==='C'?`C${q.slice(1).map((z,i)=>(i%2?z/R:z).toFixed(2)).join(' ')}`:'Z'}));
 const pts=M.D.filter(q=>q[2]!=='h').map(q=>[+q[0].toFixed(2),+q[1].toFixed(2)]),ham=M.D.filter(q=>q[2]==='h').map(q=>[+q[0].toFixed(2),+q[1].toFixed(2)]);
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const p=(a,b,m)=>{x0=Math.min(x0,a-m);x1=Math.max(x1,a+m);y0=Math.min(y0,b-m);y1=Math.max(y1,b+m)};M.T.forEach(s=>{const q=s.find(q=>q[0]==='M');if(q)p(q[1],q[2],VV/2);kSuit(s,0).forEach(q=>p(q[0],q[1],VV/2))});pts.forEach(q=>p(q[0],q[1],VV*.66));ham.forEach(q=>p(q[0],q[1],.95));
 return{t,d,p:pts,h:ham,b:[x0,x1,y0,y1].map(z=>+z.toFixed(2)),f:+W.toFixed(3),g:+lb.toFixed(3),r:+rb.toFixed(3),lettre:+(W/M.w).toFixed(3),plus:N?m/N:0}};
fait.net=t=>arNet(t).replace(/[ﻻﻷﻹ]/g,c=>({'ﻻ':'لا','ﻷ':'لأ','ﻹ':'لإ'})[c]);
return fait})();
