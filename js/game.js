let ac,mute=0,stop=0,shake=0,ready=0,pt=[];
function tone(f,e,d,v=.2,type='sine',w=0){if(mute||!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),q=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(e,t+d);q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(q).connect(ac.destination);o.start(t);o.stop(t+d)}
function noise(f,d,v){if(mute||!ac)return;const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const s=ac.createBufferSource(),l=ac.createBiquadFilter(),q=ac.createGain();s.buffer=b;l.type='bandpass';l.frequency.value=f;q.gain.value=v;s.connect(l).connect(q).connect(ac.destination);s.start()}
const S={tick:()=>tone(700,500,.05,.1),swing:()=>noise(1100,.1,.5),hit:()=>{tone(190,55,.12,.7);noise(2000,.07,.8)},heavy:()=>{tone(120,35,.3,1);noise(600,.22,1.3)},block:()=>{tone(420,240,.08,.25,'square');noise(3500,.04,.5)},parry:()=>{tone(1300,1250,.25,.35,'triangle');tone(1950,1900,.35,.3,'triangle',.05)},orb:()=>tone(900,200,.3,.2,'sawtooth'),buff:()=>tone(200,900,.45,.2,'sawtooth'),fist:()=>tone(90,300,.3,.4,'triangle'),rush:()=>noise(2600,.28,.9),go:()=>tone(440,880,.25,.3,'square'),ko:()=>tone(300,40,1.1,.8,'sawtooth')};
for(const e of ['keydown','pointerdown'])addEventListener(e,v=>{ac||=new AudioContext;ac.resume();if(v.target.closest?.('button'))S.tick()});
function tint(im,f){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);let d;try{d=x.getImageData(0,0,c.width,c.height)}catch(e){return c}const p=d.data;for(let i=0;i<p.length;i+=4)f(p,i);x.putImageData(d,0,0);return c}
for(const n of ['','2','3','4','6','8','10','12','14','16','18','20','22','24','26','28','30']){I['s'+n].onload=()=>{const im=I['s'+n];I['e'+n]=tint(im,(p,i)=>{if(p[i+2]>p[i]+15)[p[i],p[i+2]]=[Math.min(255,p[i+2]*1.6),p[i]]});I['w'+n]=tint(im,(p,i)=>p[i]=p[i+1]=p[i+2]=255)};const m=I['s'+n];if(m.complete&&m.width)m.onload()}
function pop(a,o){a.sh=a.shit=0;vfx(V(45,140,200,1115),a.x,375);S.fist();if(Math.abs(o.x-a.x)<140){o.push=o.x>a.x?420:-420;o.st=Math.max(o.st,.2);o.m=null}}
function ico(i){const c=document.createElement('canvas');c.width=c.height=64;const[y,h2,w,...x]=SK[i][4],k=64/Math.max(w,h2);c.getContext('2d').drawImage(I[SK[i][4].im||'v'],x[1]-w/2,y,w,h2,32-w*k/2,32-h2*k/2,w*k,h2*k);try{return c.toDataURL()}catch(e){return I[SK[i][4].im||'v'].src}}
function burst(x,y,c,n){for(let i=0;i<n;i++){const q=Math.random()*7,v=150+Math.random()*450;pt.push({x,y,vx:Math.cos(q)*v,vy:Math.sin(q)*v,t:.35,c})}}
function pause(){if(scene=='pause'){scene='fight';ui.innerHTML=''}else if(scene=='fight'){scene='pause';ui.innerHTML=`<h1>Tạm dừng</h1><div class="row">${btn('Tiếp tục','pause()','go')}${btn('Về menu','menu()')}</div>`}}
function mk(x,p,sl){const hp=2500+p[3]*40,mp=100+p[8]*6+(sl.includes(56)?30:0);return{x,y:0,vx:0,vy:0,f:1,p,sl,hp,max:hp,mp,mm:mp,cd:Array(SK.length).fill(0),sword:0,am:0,marks:0,ref:0,calm:0,sun:0,burn:0,bt:0,tick:0,weak:0,hush:0,seven:0,stealth:0,amb:0,chill:0,absorb:0,soak:0,tai:0,iron:0,poison:0,pt:0,life:0,bonus:0,tiger:0,shred:0,curse:0,clone:null,st:0,buff:0,parry:0,guard:0,x2:0,inv:0,dash:0,m:null,combo:0,ct:0,t:0,ch:0}}
function fight(){const a=Array(10).fill(0);if(level)a.splice(0,10,...[[10,8,7,10,5,3,3,4,0,0],[7,5,5,12,6,5,5,3,0,2],[8,6,8,8,3,3,3,5,2,4]][Math.random()*3|0]);else for(let n=0;n<50;){const i=Math.random()*10|0;if(a[i]<ST[i][1]){a[i]++;n++}}
stop=shake=0;ready=1.3;pt=[];for(const k in K)K[k]=0;cam=420;P=mk(700,[...pts],[...slots]);E=mk(1100,a,level?aiBuild():[...SK.keys()].sort(()=>Math.random()-.5).slice(0,5));if(level==2)E.hp=E.max=Math.round(E.max*1.15);P.tc=tc;E.tc=Math.max(...E.sl.map(i=>rank(i)[1]));P.mp=P.mm=100+P.p[8]*6+(P.sl.includes(56)?Math.round(pv(P,30)):0);E.p=fit(E.p,50-E.tc);E.hp=E.max=2500+E.p[3]*40;const need=E.sl.flatMap(i=>rank(i)[2].map(q=>q[0]));E.sl.forEach(i=>rank(i)[2].forEach(([s,m])=>{while(E.p[s]<m){const o=E.p.map((v,n)=>n==s||need.includes(n)?-1:v),k=o.indexOf(Math.max(...o));E.p[k]--;E.p[s]++}}));E.hp=E.max=Math.round((2500+E.p[3]*40)*(level==2?1.15:1));lastSk=-1;E.mp=E.mm=100+E.p[8]*6+(E.sl.includes(56)?Math.round(pv(E,30)):0);if(level==2)E.hp=E.max=Math.round(E.max*1.15);E.g=E.hp;E.f=-1;E.ai={t:0,c:{}};P.g=P.hp;E.g=E.hp;shots=[];fx=[];end=0;scene='fight';ui.innerHTML='';document.activeElement.blur()}
const slow=a=>a.chill>0?.65:1,str=a=>1+a.p[0]*.03+(a.buff>0?.2:0)+(a.rage?.3:0)+(a.sword>0?.1:0),agi=a=>slow(a)*(a.giant>0?.6:1)*(a.curse>0?.8:1)*(a.stealth>0?1.15:1)*(1+a.p[2]*.025+(a.buff>0?.15:0)+(a.will>0?.25:0)),aspd=a=>(1+.15*(a.nh||0))*slow(a)*(1+a.p[1]*.025+(a.buff>0?.15:0)+(a.will>0?.25:0)+(a.rage?.2:0));
const say=(a,t,c='#fff')=>fx.push({txt:t,x:a.x,y:370-a.y,t:.8,c});
const vfx=(r,x,y,d=.35,f=1,s=1)=>fx.push({r,x,y,t:d,d,f,s});
function phoenix(d,a){if(d.revived||!d.sl.includes(51)||lack(51,d.p,d.tc).length)return false;d.revived=1;d.hp=1;d.inv=.6;d.ph=.6;d.st=0;d.burn=d.poison=0;a.push=a.x<d.x?-260:260;say(d,'Chu Tước!','#ffb347');vfx(SK[51][4],d.x,375-d.y,.9,1,1.2);return true}
let SUB=null;
function damage(a,d,base,magic,stun,kb,low){
 if(d.inv>0||end)return false;
 if(d.tl>0){d.tl=0;d.tlg=.4;d.inv=.6;d.st=0;d.m=null;d.dash=0;d.push=(Math.sign(d.x-a.x)||a.f)*4200;S.block();stop=.08;shake=8;burst(d.x,375-d.y,'#9ff',18);vfx(SK[83][4],d.x,385-d.y,.4,1,1.1);say(d,'Tiêu Lực!','#9ff');return'absorb'}
 if(d.tai>0&&!magic&&!PJ&&Math.abs(a.x-d.x)<230){S.parry();stop=.12;shake=9;vfx(SK[38][4],d.x+d.f*45,375-d.y,.35,d.f,.8);say(d,'Mượn lực!','#ffe9b0');d.countered=.3;const t=a.tai;a.tai=0;damage(d,a,base*1.2,0,stun,kb*1.5,1);a.tai=t;return'ref'}
 if(d.ref>0&&magic){S.parry();stop=.1;burst(d.x+d.f*40,370-d.y,'#cff',20);vfx(SK[20][4],d.x+d.f*45,375-d.y,.35,d.f,.8);say(d,'Phản!','#cff');const r=a.ref;a.ref=0;damage(d,a,base*1.2,1,stun,kb,low);a.ref=r;return'ref'}
 if(d.parry>0){S.parry();stop=.2;shake=9;burst(d.x+d.f*35,370-d.y,'#ffd35c',26);d.parry=0;d.mp=Math.min(d.mm,d.mp+15);d.x2=1;a.st=.7*(1-a.p[7]*.012)*ten(a);a.m=null;a.dash=0;vfx([540,60,100,1052,1152,1250],d.x+d.f*30,380-d.y);say(d,'Parry!','#ffd35c');return false}
 if(a.seven>0){base*=7;a.seven=0;say(d,'×7!','#ff4b3e');shake=20}let v=base*(magic?1:str(a));if(a.weak>0)v*=.75;if(a.curse>0)v*=.75;if(d.shred>0&&!magic)v*=1.2;if(a.vd)v*=1+a.vd*pv(a,.03);const amb=a.amb>0||a.stealth>0;if(amb)v*=1.3;if(a.x2){v*=2;a.x2=0}
 if(a.ai&&level==2)v*=1.1;v*=Math.max(.1,1-d.p[magic?6:5]*.014-(!magic&&d.iron>0?.35:0));if(!magic)v-=Math.min(d.p[4]/(SUB?4:1),v*.5);v*=1+.2*(a.nh||0);if(d.y>0&&has(d,67))v*=1-pv(d,.2);v=Math.min(v,d.max*.4);if(d.hv>0){const q=Math.min(v,d.hv);d.hv-=q;v-=q;say(d,'Huyền Vũ','#7fe8c0');if(d.hv<=0){vfx(SK[55][4],d.x,380-d.y,.45,1,1.2);if(Math.abs(a.x-d.x)<200)a.push=a.x<d.x?-300:300}if(v<1){S.block();return'block'}}
 if(amb){a.amb=0;a.stealth=0}if(d.absorb>0){v=Math.max(1,Math.round(v*.5));d.hp=Math.max(0,d.hp-v);const g1=Math.min(d.soak?15:25,40-d.soak);d.soak+=g1;d.mp=Math.min(d.mm,d.mp+g1);burst(d.x,375-d.y,'#6ff',10);S.block();say(d,v,'#6ff');if(!d.hp&&!phoenix(d,a)){end=1;d.st=99;S.ko();setTimeout(()=>over(d==E),1500)}return'absorb'}
 if(d.sh>0){const q=Math.min(v,d.sh);d.sh-=q;v-=q;d.shit=1;say(d,'Giáp','#ffd35c');if(d.sh<=0)pop(d,a);if(v<1){S.block();return'block'}}
 const gd=d.guard&&!low,big=stun>=.45;a.hits=d.st>0?(a.hits||0)+1:1;a.ht=1.2;
 if(gd){v*=.2;S.block();stop=.04;shake=3;burst(d.x+d.f*30,380-d.y,'#9df',8)}else{S[big?'heavy':'hit']();stop=big?.14:.07;shake=big?15:6;d.fl=.1;burst(d.x,375-d.y,big?'#ff8a3c':'#fff1a8',big?30:14);d.st=stun*(1-d.p[7]*.012-(d.calm>0?.2:0)+(d.curse>0?.2:0))*(d.rage?.65:1)*ten(d);d.m=null;d.dash=0;d.ch=0}
 if(!gd){d.vd=0;d.vdt=0;if((!SUB||!SUB.i)&&has(a,73)){a.vd=Math.min(12,(a.vd||0)+1);a.vdt=3;if(a.vd==12&&!a.vdm){a.vdm=1;a.vdg=.6;say(a,'Vô Địch Ý!','#ffb347');vfx(SK[73][4],a.x,385-a.y,.6,1,1.2)}}}
 if(!gd&&a.sun>0&&(!SUB||!SUB.i)){d.burn=Math.min(3,d.burn+1);d.bt=3*ten(d)}v=Math.max(1,Math.round(v));d.hp=Math.max(0,d.hp-v);d.push=d.giant>0?0:a.f*kb*(gd?3:7)*(d.iron>0&&a.m&&a.m.k===undefined?.5:1);
 say(d,v,gd?'#9bb':'#ff8a6a');if(!d.hp&&!phoenix(d,a)){end=1;d.st=99;S.ko();setTimeout(()=>over(d==E),1500)}
 return gd?'block':'hit'}
function over(win){if(scene!='fight')return;scene='over';ui.innerHTML=`<h1>${win?'Bạn thắng':'Bạn thua'}</h1><div class="row">${btn('Đấu lại','fight()','go')}${btn('Đổi build','build()')}${btn('Về menu','menu()')}</div>`}
// đòn: startup, active, recovery, ST, stun, đẩy, tầm
function move(a,type,s,ac,r,dmg,stun,kb,range,k){if(k===undefined&&a.sword>0)range*=1.35;if(k===undefined&&a.tiger>0){range*=1.25;vfx(SK[46][4],a.x+a.f*70,375-a.y,.22,a.f,.5)}if(!PASSIVE.includes(type)&&a.stealth>0){a.stealth=0;a.amb=1.5}const q=k===undefined||type=='kick'?aspd(a):slow(a),w=a.will>0?1.25:1;S[{khaithien:'swing',quanam:'orb',tieuluc:'buff',hamdia:'heavy',immortal:'buff',tiger:'ko',peacock:'swing',staff:'swing',demon:'buff',drag:'ko',petal:'swing',iron:'block',palm:'fist',toad:'rush',pull:'orb',stab:'swing',vkick:'rush',taiji:'block',dragon:'fist',stealth:'rush',grab:'fist',clone:'rush',ice:'orb',absorb:'buff',ubo:'rush',sun:'fist',me:'orb',finger:'orb',seven:'ko',mirror:'block',calm:'buff',claw:'rush',iai:'swing',qi:'orb',sword:'buff',roar:'ko',meteor:'rush',drain:'orb',dark:'buff',will:'buff',rage:'buff',upper:'fist',fire:'fist',shield:'buff',blink:'rush',quake:'fist',beam:'orb',orb:'orb',buff:'buff',fist:'fist',rush:'rush'}[type]||'swing']();a.m={type,s:s/q/w+(a.ai?[.18,.08,.02][level]:0),a:ac,r:r/q/w,dmg,stun,kb,range,k,t:0,done:0}}
function cast(a,n){let i=a.sl[n];const S=SK[i],m=a.m;
 if(!a.hp||(a.st>0&&i!=13&&i!=21&&i!=25&&i!=83)||a.hush>0||(a.y>0&&![2,10,13,17].includes(i)))return;
  if(i==19&&a.am>0){if(a.marks){a.qt=0;boom(a,a===P?E:P)}return}
 if(i==14&&a.rage){a.rage=0;a.qt=0;a.cd[i]=8*(1-a.p[9]*.01);say(a,'Tắt nộ','#f88');return}
 if(a.cd[i]>0||a.mp<S[1])return;
 if(m){if(m.k!==undefined||!['hit','block'].includes(m.done)||([3,4,7,8,10,17,23,36,39].includes(i)&&m.done!='hit'))return}
 if(i==0||PSID.includes(i)||i==69&&a.ai&&a.uses>=3||lack(i,a.p,a.tc).length)return;if(i==57){const j=lastSk;if(j<0||NOCOPY.includes(j)||rank(j)[0]>1)return;const c=S[1]+Math.floor(SK[j][1]/2);if(a.mp<c)return;a.mp-=c;a.cd[57]=S[2]*(1-a.p[9]*.01);a.qt=0;i=j;a.ghost=.25;say(a,'Chép: '+SK[j][0],'#bff')}
  else{a.mp-=S[1];a.cd[i]=i==14?0:S[2]*(1-a.p[9]*.01);a.qt=0;lastSk=i}

 if(i==10)move(a,'kick',.167,.6,.2,32,.25,5,100,i);
 if(i==11)move(a,'will',.167,0,.1,0,0,0,0,i);
 if(i==12)move(a,'upper',.2,.12,.22,80,.5,0,100,i);
 if(i==13){a.st=0;a.inv=.2;move(a,'fire',.067,0,.15,0,0,0,0,i)}
 if(i==14)move(a,'rage',.133,0,.1,0,0,0,0,i);
 if(i==1)move(a,'buff',.25,0,.1,0,0,0,0,i);
 if(i==2)move(a,'orb',.28,.05,.25,65,.3,20,0,i);
 if(i==3)move(a,'fist',.35,.12,.35,110,.55,90,130,i);
 if(i==5)move(a,'shield',.167,0,.1,0,0,0,0,i);
 if(i==6){move(a,'blink',.133,0,.1,0,0,0,0,i);a.inv=.3}
 if(i==7)move(a,'quake',.233,.1,.3,95,.5,60,140,i);
 if(i==8)move(a,'beam',.267,1.8,.25,30,0,0,0,i);
 if(i==9)move(a,'star',.1,0,.12,0,0,0,0,i);
 if(i==4)move(a,'rush',.25,.22,.3,120,.5,30,60,i);
  if(i==15)move(a,'sword',.167,0,.1,0,0,0,0,i);
  if(i==16)move(a,'roar',.2,0,.25,0,0,0,0,i);
  if(i==17){move(a,'meteor',.167,1.2,.25,0,0,0,0,i);a.vy=a.y?350:700;a.y=a.y||1}
  if(i==18)move(a,'drain',.2,0,.25,0,0,0,0,i);
  if(i==19)move(a,'dark',.167,0,.1,0,0,0,0,i);
  if(i==20)move(a,'mirror',.1,0,.8,0,0,0,0,i);
  if(i==21){a.st=0;move(a,'calm',.133,0,.25,0,0,0,0,i)}
  if(i==22)move(a,'claw',.167,.15,.25,85,.4,30,115,i);
  if(i==23)move(a,'iai',.167,.6/aspd(a),.25,24,.25,4,0,i);
  if(i==24)move(a,'qi',.2,.12,.28,60,.35,25,130,i);
  if(i==25){a.st=0;a.chill=0;a.inv=.2;a.push=0;move(a,'ubo',.067,.25,.08,0,0,0,0,i)}
  if(i==26)move(a,'sun',.167,0,.15,0,0,0,0,i);
  if(i==27)move(a,'me',.233,0,.25,40,0,0,0,i);
  if(i==28)move(a,'finger',.167,0,.25,75,0,0,0,i);
  if(i==29)move(a,'seven',.267,0,.2,0,0,0,0,i);
  if(i==30)move(a,'stealth',.1,0,.08,0,0,0,0,i);
  if(i==31)move(a,'grab',.167,.1,.35,90,.7,45,78,i);
  if(i==32)move(a,'clone',.1,.15,.1,0,0,0,0,i);
  if(i==33)move(a,'ice',.2,0,.25,55,0,0,0,i);
  if(i==34){a.soak=0;move(a,'absorb',.1,0,1,0,0,0,0,i)}
  if(i==35)move(a,'pull',.167,0,.25,50,0,0,0,i);
  if(i==36)move(a,'stab',.167,.7/aspd(a),.25,24,.25,3,0,i);
  if(i==37){move(a,'vkick',.1,.12,.15,55,.3,35,120,i);a.m.s/=agi(a)}
  if(i==38)move(a,'taiji',.1,0,.9,0,0,0,0,i);
  if(i==39)move(a,'dragon',.167,.75/aspd(a),.25,35,.35,4,0,i);
  if(i==40)move(a,'drag',.233,0,.3,0,0,0,0,i);
  if(i==41)move(a,'petal',.133,.2,.15,0,0,0,0,i);
  if(i==42)move(a,'iron',.133,0,.12,0,0,0,0,i);
  if(i==43)move(a,'palm',.267,0,.5,0,0,0,0,i);
  if(i==44)move(a,'toad',.2,.7,.25,60,.4,40,0,i);
  if(i==45)move(a,'immortal',.2,0,.2,0,0,0,0,i);
  if(i==46)move(a,'tiger',.233,0,.15,0,0,0,0,i);
  if(i==47)move(a,'peacock',.167,0,.3,0,0,0,0,i);
  if(i==48)move(a,'staff',.167,1.5/aspd(a),.2,18,.2,3,0,i);
  if(i==49)move(a,'demon',.2,0,.3,0,0,0,0,i);
  if(i==50)move(a,'moon',.167,.1,.25,0,0,0,0,i);
  if(i==52)move(a,'nine',.167,.15,.3,0,0,0,0,i);
  if(i==53)move(a,'wave',.167,.2,.3,0,0,0,0,i);
  if(i==54)move(a,'blood',.267,.15,.4,0,0,0,0,i);
  if(i==65)move(a,'kylin',.233,.15,.35,0,0,0,0,i);
  if(i==66)move(a,'thread',.167,.5,.25,0,0,0,0,i);
  if(i==68){move(a,'lotus',.8,.1,.35,0,0,0,0,i);a.m.s=.8}
  if(i==69)move(a,'blooddemon',.167,0,.2,0,0,0,0,i);
  if(i==71)move(a,'asura',.2,0,.15,0,0,0,0,i);
  if(i==72)move(a,'void',.25,.4,.3,0,0,0,0,i);
  if(i==61)move(a,'tele',.067,0,.1,0,0,0,0,i);
  if(i==62)move(a,'chaos',.167,0,.15,0,0,0,0,i);
  if(i==63)move(a,'aura',.167,0,.15,0,0,0,0,i);
  if(i==64)move(a,'giant',.233,0,.15,0,0,0,0,i);
  if(i==75)move(a,'tichta',.133,.36,.18,0,0,0,0,i);
  if(i==76)move(a,'daihoang',.267,.25,.3,0,0,0,0,i);
  if(i==77)move(a,'dangtien',.133,.9,.15,0,0,0,0,i);
  if(i==79)move(a,'vothuong',.167,.1,.28,0,0,0,0,i);
  if(i==80){move(a,'khaithien',.233,.2,.35,0,0,0,0,i);a.m.dmg=1}
  if(i==82)move(a,'quanam',.133,.15,.2,0,0,0,0,i);
  if(i==83){a.st=0;a.inv=Math.max(a.inv,.067);move(a,'tieuluc',.067,0,.1,0,0,0,0,i)}
  if(i==84)move(a,'hamdia',.167,.3,.25,0,0,0,0,i);
  if(i==55)move(a,'turtle',.2,0,.2,0,0,0,0,i);
  if(i==58){move(a,'death',1,.2,.4,0,0,0,0,i);a.m.s=1}
  if(i==59)move(a,'iron2',.167,.12,.3,0,0,0,0,i)}
function asura(a,d,m){const x2=a.x2,amb=a.amb;let first=false;
 for(let i=0;i<4;i++){a.x2=x2;a.amb=amb;SUB={i};const r=damage(a,d,m.dmg*.35,0,m.stun,m.kb);SUB=null;if(!i)first=r;if(r===false||r==='ref'||end)break;
  vfx(SK[71][4],d.x-a.f*20+(i%2)*30,350-d.y+i*18,.22,a.f,.55)}
 return first}
function steal(a,d){if((a.stl||0)>=5||Math.random()>=.5)return;a.p0=a.p0||a.p;d.p0=d.p0||d.p;
 const l=[...ST.keys()].filter(i=>d.p0[i]>=2&&a.p0[i]+2<=ST[i][1]);if(!l.length)return;const s=l[Math.random()*l.length|0];
 a.p0=[...a.p0];d.p0=[...d.p0];a.p0[s]+=2;d.p0[s]-=2;a.stl=(a.stl||0)+1;
 if(s==3){a.max+=80;a.hp+=80;d.max-=80;d.hp=Math.min(d.hp,d.max)}if(s==8){a.mm+=12;d.mm-=12;d.mp=Math.min(d.mp,d.mm)}
 say({x:a.x,y:a.y+40},'Cướp 2 '+ST[s][0]+' ('+a.stl+'/5)','#9ff')}
function boom(a,d){const n=a.marks;a.marks=0;a.am=0;a.cd[19]=SK[19][2]*(1-a.p[9]*.01);if(!n)return;
 vfx(SK[19][4],d.x,375-d.y,.45,1,1.1);d.parry=0;d.inv=0;d.ref=0;const g0=d.guard;d.guard=0;damage(a,d,35*n,1,.2,10);d.guard=g0;say(d,'Ám Kình x'+n,'#ff6fa8')}
function step(a,d,c,dt){
  if(!a.p0)a.p0=a.p;
  if(a.sl.includes(60)&&!lack(60,a.p0,a.tc).length&&(a.lt||0)<Math.round(pv(a,10))&&!end){a.ltt=(a.ltt||0)+dt;if(a.ltt>=6){a.ltt-=6;a.lt=(a.lt||0)+1;a.ltg=.5;say(a,'Long Tượng '+a.lt,'#ffd35c')}}
  a.tl-=dt;a.tlg-=dt;a.hn-=dt;a.seal-=dt;if(a.nht>0&&(a.nht-=dt)<=0)a.nh=0;if(!a.y)a.dj=0;if(a.y>170&&has(a,67)){a.y=170;if(a.vy>0)a.vy=0}
  if(a.seal>0){c={...c,dir:0,skill:-1,atk:0,jump:0,dash:0,crouch:0,hold:0};a.qt=0;a.buf=0}
  if(a.m&&a.m.type=='thread'){const q=a.m,n=4+Math.round(Math.min(50,a.p[1])/50*4);while(q.n!==undefined&&q.n<n&&q.t>=q.s+q.n*.06&&!end){q.n++;if((d.x-a.x)*a.f>-20&&Math.abs(d.x-a.x)<240&&Math.abs(d.y-a.y)<90&&damage(a,d,15,0,.15,0)=='hit'){a.hp=Math.min(a.max,a.hp+5);say(a,'+5','#8f8')}}}a.ltg-=dt;if(a.giant>0){a.push=0;a.giant-=dt;if(a.giant<=0){a.max-=a.gb;if(a.hp>0)a.hp=Math.max(1,Math.min(a.max,a.hp-a.gb))}}
  a.tkg-=dt;a.p=boost(a);
  if((a.tkk||0)>(a.tkl||0)&&!end){a.tkg=.6;say(a,'Tam Khí +'+a.tkk*5+'%','#ffd35c');vfx(SK[78][4],a.x,380-a.y,.5)}a.tkl=a.tkk||0;
  if(a.dh&&!end&&(a.dh.t-=dt)<=0){const x=a.dh.x;a.dh=null;shake=18;S.heavy();{const r=[170,170,220,550];r.im='v16';vfx(r,x,370,.45,1,1.5)}
    if(d.clone&&Math.abs(d.clone.x-x)<100)popClone(d,a);if(Math.abs(d.x-x)<100&&d.y<170&&damage(a,d,180,1,.5,30,1)=='hit'){d.vy=380;d.y=d.y||1}}
  a.atl-=dt;a.vdg-=dt;if(a.vd&&(a.vdt-=dt)<=0)a.vd=0;if(!a.vd)a.vdm=0;
  if(has(a,70)&&!end&&a.hp>0){const q=Math.min(pv(a,5)*dt,a.max-a.hp,pv(a,500)-(a.ts||0));if(q>0){a.hp+=q;a.ts=(a.ts||0)+q;a.tsv=(a.tsv||0)+q;if(a.tsv>=pv(a,10)){say(a,'+'+Math.round(a.tsv),'#8f8');vfx(SK[70][4],a.x,385-a.y,.5,1,.8);a.tsv=0}}}
  if(a.aura>0&&!end){a.aura-=dt;a.au-=dt;if(a.au<=0&&Math.abs(d.x-a.x)<110&&Math.abs(d.y-a.y)<110&&!(d.inv>0)&&!(d.tl>0)){a.au=.5;const v=Math.round(20*(1-d.p[6]*.014));d.hp=Math.max(0,d.hp-v);say(d,v,'#5fe0c0');vfx(SK[63][4],d.x,375-d.y,.25,1,.6);if(!d.hp&&!phoenix(d,a)){end=1;d.st=99;S.ko();setTimeout(()=>over(d==E),1500)}}}
  if(a.hv>0&&(a.hvt-=dt)<=0)a.hv=0;a.ghost-=dt;
  if(a.m&&a.m.type=='iron2'&&a.m.t<a.m.s+a.m.a)for(const o of shots)if(o.a!==a&&!o.tried&&o.k!=68&&Math.abs(o.x-a.x)<150){o.tried=1;if(Math.random()<.45){o.dead=1;a.m.broke=1;say(a,'Phá đạn!','#ffd35c');S.parry()}}
  if(a.ph>0&&(a.ph-=dt)<=0){const q=Math.round(a.max*pv(a,.2));a.hp=Math.min(a.max,a.hp+q);say(a,'+'+q,'#8f8');vfx(SK[51][4],a.x,375-a.y,.6,1,1.2)}
 for(let i=0;i<SK.length;i++)a.cd[i]=Math.max(0,a.cd[i]-dt);
 a.sht-=dt;if(a.sh>0&&a.sht<=0){if(a.shit)pop(a,d);a.sh=0}a.t+=dt;a.fl-=dt;a.ht-=dt;a.buf-=dt;a.qt-=dt;if(c.atk)a.buf=.18;if(c.skill>=0){a.q=c.skill;a.qt=.18}a.buff-=dt;a.parry-=dt;a.inv-=dt;a.ct-=dt;a.mp=Math.min(a.mm,a.mp+(3+a.p[8]*.4)*(a.sl.includes(56)?1+pv(a,.15):1)*dt);
 a.y=Math.max(0,a.y+a.vy*dt);a.vy=a.y?a.vy-1800*dt:0;a.guard=0;a.crouch=0;a.vx=0;
 const tz=a.sl.indexOf(0),was=a.ch;a.ch=0;
 a.will-=dt;a.sword-=dt;a.ref-=dt;a.calm-=dt;a.sun-=dt;a.weak-=dt;a.hush-=dt;a.stealth-=dt;a.amb-=dt;a.chill-=dt;a.absorb-=dt;a.tai-=dt;a.countered-=dt;a.iron-=dt;a.tiger-=dt;a.shred-=dt;a.curse-=dt;
  if(a.life>0){a.life-=dt;if(a.hp>0)a.hp=Math.min(a.max,a.hp+15*Math.min(dt,a.life+dt));if(a.life<=0){a.max-=a.bonus;a.bonus=0;a.hp=Math.min(a.hp,a.max)}}
  if(a.poison>0&&!end){a.poison-=dt;a.pt+=dt;if(a.pt>=.5){a.pt-=.5;const v=Math.round(9*(1-a.p[6]*.014));a.hp=Math.max(0,a.hp-v);say(a,v,'#8d4');if(!a.hp&&!phoenix(a,d)){end=1;a.st=99;S.ko();setTimeout(()=>over(a==E),1500)}}}if(a.clone&&(a.clone.t-=dt)<=0)a.clone=null;a.seven-=dt;
  if(a.burn&&!end){a.bt-=dt;a.tick+=dt;if(a.tick>=.5){a.tick-=.5;const v=Math.round(7.5*a.burn*(1-a.p[6]*.014));a.hp=Math.max(0,a.hp-v);say(a,v,'#ffa030');if(!a.hp&&!phoenix(a,d)){end=1;a.st=99;S.ko();setTimeout(()=>over(a==E),1500)}}if(a.bt<=0){a.burn=0;a.tick=0}}if(a.am>0&&(a.am-=dt)<=0)boom(a,d);if(a.rage&&a.hp>1&&!end)a.hp=Math.max(1,a.hp-25*dt);
 if(a.st>0&&a.qt>0&&[13,21,25,83].includes(a.sl[a.q]))cast(a,a.q);
 if(c.cancel&&a.rage&&!a.m)cast(a,a.sl.indexOf(14));
 if(a.st>0){a.st-=dt}else{
  if(!a.m&&a.dash<=0)a.f=d.x>a.x?1:-1;
  if(a.qt>0)cast(a,a.q);
  const m=a.m;
  if(a.buf>0&&a.dash<=0&&(!m||(m.k===undefined&&m.done&&m.t>m.s+m.a))){
   a.buf=0;
   if(a.y>0)move(a,'air',.08,.15,.15,35,.3,20,80);
   else if(c.crouch)move(a,'low',.14,.1,.25,35,.4,30,100);
   else if(c.dir&&!m)move(a,'heavy',.22,.1,.28,55,.45,55,100);
   else{a.combo=a.ct>0?(a.combo+1)%3:0;a.ct=.6;move(a,'j',.09,.08,.18,a.combo==2?45:30,.3,a.combo==2?45:12,85)}}
  if(c.cancel&&a.m&&a.m.k!==undefined&&a.m.t<a.m.s){a.cd[a.m.k]*=.5;if(a.m.k==14)a.cd[14]=4;a.m=null;vfx([640,75,100,1052,1150,1250],a.x,390);say(a,'Hủy','#9df')}
  if(!a.m&&a.dash<=0){
   if(c.hold&&!a.y&&tz>=0&&(was||a.cd[0]<=0)){a.ch=1;a.mp=Math.min(a.mm,a.mp+22*dt)}
   else if(c.dash){a.dash=.2;a.inv=.14;a.dv=(c.dir||a.f)*620*agi(a)}
   else if(c.guard&&!a.y){a.guard=1;if(c.guardPress)a.parry=.18}
   else if(c.crouch&&!a.y)a.crouch=1;
   else{a.vx=c.dir*230*agi(a);if(c.jump&&!a.y){a.vy=620*agi(a)*(has(a,67)?1.16:1);a.y=1}else if(c.jump&&!a.jh&&!a.dj&&has(a,67)){a.vy=620*agi(a);a.dj=1}a.jh=c.jump;}}
 }
 if(was&&!a.ch)a.cd[0]=1-a.p[9]*.01;
 if(a.dash>0){a.dash-=dt;a.vx=a.dv}
 const m=a.m;if(m){m.t+=dt;
  if(m.t>=m.s&&!m.go){m.go=1;
   if(m.type=='will'){a.will=5;vfx(V3(172,128,170,350,565,780,990),a.x,385-a.y,.6)}
   if(m.type=='rage')a.rage=1;
   if(m.type=='tichta'){m.x0=a.x;m.h=[];vfx(SK[75][4],a.x+a.f*110,380-a.y,.25,a.f)}
   if(m.type=='daihoang'){a.dh={x:d.x,t:.45,f:a.f}}
   if(m.type=='dangtien'){m.n=0;a.y=Math.max(a.y,1)}
   if(m.type=='vothuong')shots.push({a,x:a.x+a.f*55,y:a.y+60,f:a.f,t:0,k:79,art:SK[79][4],sp:700,dmg:80,magic:0,stun:.3,kb:15,size:.9,hits:0,life:.5,steal:1});
   if(m.type=='upper')vfx(V3(312,133,160,350,565,778,990),a.x+a.f*55,385,.4);
   if(m.type=='fire'){a.mp=Math.min(a.mm,a.mp+20);shake=12;vfx(V3(460,140,160,340,505,670,838,1005),a.x,375-a.y,.45,1,1.7);
    if(Math.abs(d.x-a.x)<150&&Math.abs(d.y-a.y)<120)damage(a,d,45,1,.25,70)}
   if(m.type=='shield'){a.sh=160;a.sht=2.5;a.shit=0}
   if(m.type=='blink'){vfx(V(210,115,200,870),a.x,390);a.x=Math.max(50,Math.min(WW-50,d.x-d.f*80));a.f=d.x>a.x?1:-1;vfx(V(210,115,200,1105),a.x,390,.35,a.f)}
   if(m.type=='star')shots.push({a,x:a.x+a.f*50,y:a.y+60,f:a.f,t:0,st:1});
   if(m.type=='quake'){vfx(V(355,130,220,395,630,880,1120),a.x+a.f*90,400,.45,a.f);shake=12}
   if(m.type=='buff'){a.buff=5;vfx(SK[1][4],a.x,370,.6)}
   if(m.type=='khaithien'){const k=Math.max(0,Math.min(1,(a.p[0]-20)/30)),size=1+.8*k;shake=14;vfx(SK[80][4],a.x+a.f*60,385-a.y,.3,a.f,1.1);
      shots.push({a,x:a.x+a.f*90,y:a.y+55*size,f:a.f,t:0,k:80,art:SK[80][4],fr:1,sp:520*aspd(a),size:size*1.15,hr:55*size,hh:70*size,np:a.p[1]>=15})}
    if(m.type=='quanam')shots.push({a,x:a.x+a.f*55,y:a.y+62,f:a.f,t:0,k:82,art:SK[82][4],fr:2,sp:1000,size:.55,x0:a.x});
    if(m.type=='tieuluc'){a.tl=1.2;vfx(SK[83][4],a.x,385-a.y,.35,1,1)}
    if(m.type=='hamdia'){m.n=0;m.x0=a.x;shake=10}
    if(m.type=='turtle'){a.hv=220;a.hvt=6;vfx(SK[55][4],a.x,380-a.y,.3,1,1.1)}
    if(m.type=='death'){vfx(SK[58][4],d.x,370-d.y,.7,1,1.5);shake=18;if(d.clone)popClone(d,a);d.parry=0;d.tai=0;damage(a,d,60+d.max*.12,0,.5,40)}
    if(m.type=='iron2'){vfx(SK[59][4],a.x+a.f*70,380-a.y,.35,a.f,.9);if(d.clone&&Math.abs(d.clone.x-a.x)<110)popClone(d,a);if((d.x-a.x)*a.f>-20&&Math.abs(d.x-a.x)<110&&Math.abs(d.y-a.y)<90)damage(a,d,m.broke?84:70,0,.35,30)}
    if(m.type=='asura'){a.atl=5;vfx(SK[71][4],a.x,380-a.y,.45,a.f,1.2);shake=8}
    if(m.type=='void'){vfx(SK[72][4],a.x+a.f*60,385-a.y,.55,1,1.4)}
    if(m.type=='tele'){vfx(SK[61][4],a.x,385-a.y,.35,1,1);const lo=Math.max(50,d.x-860),hi=Math.min(WW-50,d.x+860);let x,n=0;do x=lo+Math.random()*(hi-lo);while(Math.abs(x-d.x)<=120&&++n<50);a.x=x;a.push=0;a.stealth=.2;vfx(SK[61][4],x,385-a.y,.4,1,1)}
    if(m.type=='chaos'){a.hn=5;vfx(SK[62][4],a.x,380-a.y,.6,1,1.1)}
    if(m.type=='aura'){a.aura=5;a.au=0;vfx(SK[63][4],a.x,375-a.y,.6,1,1.2)}
    if(m.type=='giant'){if(!(a.giant>0)){a.gb=Math.round(a.hp*.2);a.max+=a.gb;a.hp+=a.gb}a.giant=6;vfx(SK[64][4],a.x,405,.6,1,1.6);shake=14}
    if(m.type=='kylin'){vfx(SK[65][4],a.x+a.f*90,390-a.y,.5,1,1.3);shake=16;if(d.clone&&Math.abs(d.clone.x-a.x)<180)popClone(d,a);if((d.x-a.x)*a.f>-20&&Math.abs(d.x-a.x)<180&&d.y<90&&damage(a,d,85,1,.2,0)=='hit'){d.seal=1.2*(1-d.p[7]*.012)*ten(d);d.push=0;d.dash=0;say({x:d.x,y:d.y+45},'Phong ấn!','#ffd35c')}}
    if(m.type=='thread'){m.n=0;vfx(SK[66][4],a.x+a.f*120,390-a.y,.5,a.f,1.1)}
    if(m.type=='lotus')shots.push({a,x:a.x+a.f*60,y:a.y+50,f:a.f,t:0,k:68,art:SK[68][4],sp:430,dmg:500,magic:1,stun:.6,kb:90,size:1.5,hits:0});
    if(m.type=='blooddemon'){a.uses=(a.uses||0)+1;vfx(SK[69][4],a.x,385-a.y,.6,1,1.3);if(a.uses>3){a.hp=0;end=1;a.st=99;say(a,'Tẩu hỏa nhập ma!','#f55');S.ko();setTimeout(()=>over(a==E),1500)}else{a.hp=Math.max(1,a.hp-Math.floor(a.hp*.3));a.mp=Math.min(a.mm,a.mp+30);a.nh=Math.min(3,(a.nh||0)+1);a.nht=6;say(a,'Nghịch Huyết '+a.uses+'/3','#f66')}}
    if(m.type=='moon')shots.push({a,x:a.x+a.f*50,y:a.y+50,f:a.f,t:0,k:50,art:SK[50][4],sp:950,dmg:75+Math.floor(d.p[4]/2),magic:0,stun:.3,kb:20,size:.8,hits:0});
    if(m.type=='nine'){vfx(SK[52][4],a.x,385-a.y,.45,1,1.3);if(d.clone&&Math.abs(d.clone.x-a.x)<150)popClone(d,a);
     if(Math.abs(d.x-a.x)<140&&Math.abs(d.y-a.y)<110&&damage(a,d,85,0,.35,25)=='hit'){const l=d.sl.filter(s=>s!=0&&s!=51&&SK[s][2]>0&&d.cd[s]<=0);if(l.length){const s=l[Math.random()*l.length|0];d.cd[s]=SK[s][2]*(1-d.p[9]*.01);say({x:d.x,y:d.y+45},'Phong '+SK[s][0],'#cdf')}}}
    if(m.type=='wave'){vfx(SK[53][4],a.x+a.f*80,390-a.y,.35,a.f);if((d.x-a.x)*a.f>-20&&Math.abs(d.x-a.x)<140&&Math.abs(d.y-a.y)<90)damage(a,d,55,1,.25,15);shots.push({a,x:a.x+a.f*60,y:50,f:a.f,t:0,k:53,art:SK[53][4],sp:520,dmg:35,magic:1,stun:.25,kb:75,size:.9,hits:0})}
    if(m.type=='blood'){const c=Math.max(0,Math.min(a.hp-1,Math.floor(a.hp*.7)));a.hp-=c;say(a,'-'+c,'#f55');vfx(SK[54][4],a.x,385-a.y,.6,1,1.8);shake=18;if(d.clone&&Math.abs(d.clone.x-a.x)<180)popClone(d,a);if(c&&Math.abs(d.x-a.x)<180&&Math.abs(d.y-a.y)<140)damage(a,d,c*(1+a.p[8]*.005),1,.45,50,1)}
    if(m.type=='orb')shots.push({a,x:a.x+a.f*50,y:a.y+50,f:a.f,t:0});
   if(m.type=='fist')vfx(SK[3][4],a.x+a.f*80,380-a.y,.3,a.f);
   if(m.type=='rush'){vfx(SK[4][4],a.x+a.f*90,385,.3,a.f,1.4);a.inv=.1}
    if(m.type=='sword'){a.sword=6;a.cd[15]+=6;vfx(SK[15][4],a.x,370-a.y,.5,a.f)}
    if(m.type=='roar'){vfx(SK[16][4],a.x+a.f*60,375,.45,a.f,1.5);shake=12;
     if(Math.abs(d.x-a.x)<210&&Math.abs(d.y-a.y)<120&&damage(a,d,40,1,.6,35)=='hit'){d.st=Math.max(d.st,.25);a.mp=Math.min(a.mm,a.mp+20)}}
    if(m.type=='drain'){vfx(SK[18][4],a.x+a.f*120,375,.4,a.f,1.1);const dx=(d.x-a.x)*a.f;
     if(dx>-30&&dx<200&&Math.abs(d.y-a.y)<90&&damage(a,d,45,1,.25,10)=='hit'){const s=Math.min(25,d.mp);d.mp-=s;a.mp=Math.min(a.mm,a.mp+s);say(a,'+'+Math.round(s)+' MP','#b89bff')}}
    if(m.type=='mirror'){a.ref=.8;vfx(SK[20][4],a.x+a.f*45,375-a.y,.8,a.f,.8)}
    if(m.type=='calm'){a.calm=3;a.hp=Math.min(a.max,a.hp+80);if(d.am>0){d.marks=0;boom(d,a)}a.burn=a.tick=a.weak=a.hush=a.chill=a.poison=a.shred=a.curse=0;vfx(SK[21][4],a.x,400-a.y,.7,1,1.2);say(a,'+80','#8f8')}
    if(m.type=='claw')vfx(SK[22][4],a.x+a.f*90,375-a.y,.3,a.f,.9);
    if(m.type=='iai'){m.n=0;vfx(SK[23][4],a.x,375-a.y,.65,1,1.3)}
    if(m.type=='qi')vfx(SK[24][4],a.x+a.f*80,380-a.y,.2,a.f,.8);
    if(m.type=='ubo'){vfx(SK[25][4],a.x,370-a.y,.45,a.f,1);if(!a.y){a.vy=330;a.y=1}}
    if(m.type=='sun'){a.sun=6;vfx(SK[26][4],a.x,385-a.y,.6,1,1.1)}
    if(m.type=='me')shots.push({a,x:a.x+a.f*60,y:a.y+55,f:a.f,t:0,me:1});
    if(m.type=='finger'){vfx(SK[28][4],a.x+a.f*170,365-a.y,.3,a.f,1.4);const dx=(d.x-a.x)*a.f;
     PJ=1;const fr=!d.crouch&&dx>-30&&dx<330&&Math.abs(d.y-a.y)<80&&damage(a,d,75,0,.25,20);PJ=0;if(fr=='hit'&&Math.random()<.4){d.weak=3.5*ten(d);say(d,'Suy yếu','#9ef')}}
    if(m.type=='seven'){a.hp=Math.max(1,Math.round(a.hp*.3));a.seven=5;vfx(SK[29][4],a.x,375-a.y,.6,1,1);shake=14}
    if(m.type=='stealth'){a.stealth=1.8;vfx(SK[30][4],a.x,375-a.y,.5)}
    if(m.type=='clone'){a.clone={x:a.x,f:a.f,t:2.5};vfx(SK[32][4],a.x,375,.35)}
    if(m.type=='ice')shots.push({a,x:a.x+a.f*60,y:a.y+55,f:a.f,t:0,ice:1});
    if(m.type=='absorb'){a.absorb=1;vfx(SK[34][4],a.x,370-a.y,1,1,1)}
    if(m.type=='grab')vfx(SK[31][4],a.x+a.f*60,390,.4,a.f,.9);
    if(m.type=='pull'){vfx(SK[35][4],a.x+a.f*220,375-a.y,.35,a.f,1.3);const dx=(d.x-a.x)*a.f;
     if(!d.crouch&&dx>-30&&dx<460&&Math.abs(d.y-a.y)<90){PJ=1;const r=damage(a,d,50,1,.25,0);PJ=0;if(r){m.done=r}if(r=='hit'){d.x=Math.max(50,Math.min(WW-50,a.x+a.f*75));d.push=0}}}
    if(m.type=='stab'){m.n=0;vfx(SK[36][4],a.x+a.f*130,372-a.y,.7/aspd(a),a.f,.9)}
    if(m.type=='vkick')vfx(SK[37][4],a.x+a.f*80,385-a.y,.2,a.f,.8);
    if(m.type=='taiji'){a.tai=.9;vfx(SK[38][4],a.x,375-a.y,.9,a.f,.8)}
    if(m.type=='dragon')m.n=0;
    if(m.type=='drag'){vfx(SK[40][4],a.x+a.f*90,375-a.y,.3,a.f,.9);for(const vy of [0,230,-170])shots.push({a,x:a.x+a.f*50,y:a.y+60,f:a.f,t:0,vy,k:40,art:DRAGON,sp:640,dmg:45,magic:1,stun:.25,kb:8,size:1.1})}
    if(m.type=='petal'){m.n=0;vfx(SK[41][4],a.x,375-a.y,.35,a.f,.8)}
    if(m.type=='iron'){a.iron=5;vfx(SK[42][4],a.x,375-a.y,.8,1,1)}
    if(m.type=='palm')shots.push({a,x:a.x+a.f*90,y:a.y+65,f:a.f,t:0,k:43,art:SK[43][4],palm:1,sp:430,hits:0,next:0,size:1.5});
    if(m.type=='toad'){a.vy=520;a.y=a.y||1;vfx(SK[44][4],a.x,420,.4,a.f,1)}
    if(m.type=='immortal'){if(!a.bonus){a.bonus=Math.round(a.max*.1);a.max+=a.bonus;a.hp+=a.bonus;say(a,'+'+a.bonus,'#8f8')}a.life=4;vfx(SK[45][4],a.x,385-a.y,.8,1,1.1)}
    if(m.type=='tiger'){a.tiger=6;vfx(SK[46][4],a.x,370-a.y,.5,a.f,1.1);shake=8}
    if(m.type=='peacock'){const n=Math.max(4,Math.min(8,Math.round(4+(aspd(a)-1)/.375*4)));vfx(SK[47][4],a.x+a.f*60,375-a.y,.3,a.f,.8);
     for(let j=0;j<n;j++)shots.push({a,x:a.x+a.f*50,y:a.y+60,f:a.f,t:0,vy:-150+400*j/(n-1),k:47,art:FEATHER,sp:700,dmg:25,magic:1,stun:.2,kb:4,size:.7})}
    if(m.type=='staff'){m.n=0;vfx(SK[48][4],a.x,385-a.y,1.5/aspd(a),1,1.1)}
    if(m.type=='demon'){vfx(SK[49][4],a.x,400,.6,1,2);shake=10;if(d.clone&&Math.abs(d.clone.x-a.x)<230)popClone(d,a);
     else if(Math.abs(d.x-a.x)<230&&Math.abs(d.y-a.y)<130&&damage(a,d,50,1,.25,15)=='hit'){d.curse=4*ten(d);say(d,'Ma khí','#e6a')}}
    if(m.type=='dark'){a.am=4;a.marks=0;vfx(SK[19][4],a.x,400,.4,1,.7)}}
   if(m.type=='void'&&m.go&&!m.boom){if(m.t<m.s+m.a){const t=a.x+a.f*60;if(Math.abs(d.x-a.x)<260&&!(d.inv>0)&&!(d.giant>0))d.x+=Math.sign(t-d.x)*Math.min(Math.abs(t-d.x),650*dt)}
     else{m.boom=1;shake=16;vfx(SK[72][4],a.x+a.f*60,385-a.y,.4,1,1.7);if(d.clone&&Math.abs(d.clone.x-a.x)<160)popClone(d,a);if(Math.abs(d.x-a.x)<160&&Math.abs(d.y-a.y)<140&&damage(a,d,110,1,.45,60)=='hit'){d.vy=380;d.y=d.y||1}}}
   if(m.type=='hamdia'&&m.go){while(a.m==m&&m.n<3&&m.t>=m.s+m.n*.1){const reach=m.x0+a.f*(90+m.n*90),dx=(d.x-m.x0)*a.f;
      // gai sau đuổi theo mục tiêu đã bị gai trước hất lên
      const sx=m.hit?d.x:reach;m.n++;shake=9;S.heavy();vfx(SK[84][4],sx,405,.45,a.f,.75+m.n*.1);
      if(d.clone&&Math.abs(d.clone.x-sx)<60)popClone(d,a);
      if(Math.abs(d.x-sx)<65&&dx>-30&&d.y<(m.hit?230:70)){const r=damage(a,d,28,0,.35,1);if(r)m.done=r;if(r=='hit'){m.hit=1;d.vy=430-m.n*40;d.y=d.y||1}}}}
   if(m.type=='tichta'&&m.go){const u=m.t-m.s;if(u<m.a){const k=u<m.a/2?0:1;a.vx=a.f*(k?-1:1)*1300;a.inv=k?Math.max(a.inv,.02):a.inv;
      if(k&&!m.back){m.back=1;S.swing();vfx(SK[75][4],a.x,380-a.y,.2,-a.f)}
      if(!m.h[k]&&Math.abs(d.x-a.x)<75&&Math.abs(d.y-a.y)<90){const r=damage(a,d,45,0,.2,4);if(r!==false){m.h[k]=1;m.done=r}}}
     else if(!m.end){m.end=1;a.x=m.x0}}
   if(m.type=='dangtien'&&m.go&&m.t<m.s+m.a){const u=(m.t-m.s)/.3;a.y=110+60*Math.abs(Math.sin(u*Math.PI));a.vy=0;a.vx=a.f*330+c.dir*110;
     if(m.n<3&&u>=m.n+.8){m.n++;S.swing();vfx(SK[77][4],a.x,450-a.y+25,.25,a.f,.8);if(Math.abs(d.x-a.x)<85&&d.y<a.y-30){const r=damage(a,d,35,0,.2,4);if(r)m.done=r}}}
   if(m.type=='claw'&&m.t>=m.s&&m.t<m.s+m.a)a.vx=a.f*520;
   if(m.type=='iai'&&m.go){while(a.m==m&&m.n<5&&m.t>=m.s+m.n*m.a/5){m.n++;S.swing();
     if(Math.abs(d.x-a.x)<140&&Math.abs(d.y-a.y)<150){const r=damage(a,d,24,0,.25,4);if(r)m.done=r;if(r=='hit'){d.vy=170;d.y=d.y||1}}}}
   if(m.type=='qi'&&m.go&&!m.shot&&m.t>=m.s+.08){m.shot=1;shots.push({a,x:a.x+a.f*70,y:a.y+55,f:a.f,t:0,qi:1})}
   if(m.type=='ubo'&&m.t>=m.s&&m.t<m.s+m.a)a.vx=-a.f*760;
   if(m.type=='clone'&&m.go&&m.t<m.s+m.a)a.vx=-a.f*900;
   if(d.clone&&m.go&&!m.cl&&m.t<m.s+m.a+.05&&!PASSIVE.includes(m.type)){const reach=m.range||{staff:140,toad:100,pull:460,stab:210,dragon:125,roar:210,drain:200,fire:150,iai:140,beam:900,meteor:170}[m.type]||0,dx=(d.clone.x-a.x)*a.f;
    if(reach&&dx>(m.type=='iai'||m.type=='roar'||m.type=='staff'?-reach:-30)&&dx<reach&&a.y<80){m.cl=1;m.done='miss';popClone(d,a)}}
   if(m.type=='stab'&&m.go){while(a.m==m&&m.n<5&&m.t>=m.s+m.n*m.a/5){m.n++;S.swing();const dx=(d.x-a.x)*a.f;
     if(!d.crouch&&dx>-30&&dx<210&&Math.abs(d.y-a.y)<45){const r=damage(a,d,24,0,.25,3);if(r)m.done=r}}}
   if(m.type=='dragon'&&m.go&&m.t<m.s+m.a){if(((m.t-m.s)/(m.a/3))%1<.5&&Math.abs(d.x-a.x)>70)a.vx=a.f*420;
     while(a.m==m&&m.n<3&&m.t>=m.s+(m.n+.4)*m.a/3){const last=++m.n==3;S.swing();vfx(SK[39][4],a.x+a.f*75,375-a.y,.22,a.f,last?.9:.65);const dx=(d.x-a.x)*a.f;
      if(dx>-30&&dx<125&&Math.abs(d.y-a.y)<90){const r=damage(a,d,last?60:35,0,last?.5:.35,last?110:4);if(r)m.done=r}}}
   if(m.type=='petal'&&m.go){if(m.t<m.s+m.a)a.vx=-a.f*620;if(m.n<3&&m.t>=m.s+m.n*.07){m.n++;S.swing();shots.push({a,x:a.x+a.f*45,y:45+m.n*8+Math.min(a.y,30),f:a.f,t:0,k:41,art:PETAL,sp:760,dmg:22,magic:0,stun:.2,kb:6,size:.8})}}
   if(m.type=='toad'&&m.go&&!m.land){if(a.y>0||m.t<m.s+.05){a.vx=a.f*(m.done?0:680);
      if(!m.done&&Math.abs(d.x-a.x)<90&&Math.abs(d.y-a.y)<110){const r=damage(a,d,60,0,.4,40);if(r){m.done=r;if(r=='hit'){d.poison=4*(1-d.p[7]*.012)*ten(d);d.pt=0;say(d,'Trúng độc','#8d4')}}}}
     else{m.land=1;m.a=m.t-m.s;vfx(SK[44][4],a.x+a.f*40,420,.4,a.f,1.1)}}
   if(m.type=='staff'&&m.go&&m.t<m.s+m.a+.02){for(const o of shots)if(o.a!=a&&!o.dead&&Math.abs(o.x-a.x)<150){o.dead=1;burst(o.x,450-o.y,'#cfa',8)}
     if(Math.abs(d.x-a.x)<190&&Math.abs(d.x-a.x)>60&&d.y<100&&d.inv<=0)d.x+=Math.sign(a.x-d.x)*110*dt;
     while(a.m==m&&m.n<8&&m.t>=m.s+m.n*m.a/8){const last=++m.n==8;S.swing();if(Math.abs(d.x-a.x)<140&&Math.abs(d.y-a.y)<120){const r=damage(a,d,18,0,.2,last?45:1);if(r)m.done=r}}}
   if(m.type=='meteor'&&m.go&&!m.land){if(m.t<m.s+.05){}else if(a.y>0){a.vy=Math.min(a.vy,-1000);a.vx=a.f*430}else{
     m.land=1;m.a=m.t-m.s;shake=14;vfx(SK[17][4],a.x+a.f*30,405,.45,1,1.3);
     if(Math.abs(d.x-a.x)<170&&d.y<60){const r=damage(a,d,105,0,.6,60);if(r)m.done=r}}}
  if(m.t>=m.s&&m.t<m.s+m.a){
   if(m.type=='rush')a.vx=a.f*1100;
   const dx=(d.x-a.x)*a.f;
   if(!m.done&&m.range&&m.type!='kick'&&!(d.crouch&&HIGH.includes(m.type))&&!(m.type=='grab'&&d.y>0)&&dx>-30&&dx<m.range&&Math.abs(d.y-a.y)<80){const h0=d.hp,r=m.k===undefined&&a.atl>0&&!(a.seven>0)?asura(a,d,m):damage(a,d,m.dmg,0,m.stun,m.kb,m.type=='grab');if(m.type=='claw'&&h0>d.hp){const g1=Math.round((h0-d.hp)*.4);a.hp=Math.min(a.max,a.hp+g1);say(a,'+'+g1,'#8f8')}if(r=='hit'&&m.type=='upper')d.vy=720,d.y=1;if(r=='hit'&&m.type=='quake')d.vy=420,d.y=1;if(r=='hit'&&m.k===undefined&&a.tiger>0){d.shred=2.5;say(d,'Phá giáp','#fff')}if(r=='hit'&&m.k===undefined&&a.am>0&&++a.marks>=3)boom(a,d);if(r!==false)m.done=r;else if(d.inv<=0)m.done='miss'}}
  if(m.type=='kick'){m.n=m.n||0;if(m.n<4&&m.t>=m.s+m.n*m.a/4){m.n++;S.swing();vfx(V3(25,125,170,[503,668,840,503][m.n-1]),a.x+a.f*70,370-a.y,.15,a.f,.8);const dx=(d.x-a.x)*a.f;
   if(!d.crouch&&dx>-30&&dx<m.range&&Math.abs(d.y-a.y)<80){const r=damage(a,d,28,0,.25,5);if(r)m.done=r;if(r=='hit'&&d.y)d.vy=250}}}
  if(m.type=='beam'&&m.t>=m.s&&m.t<m.s+m.a){a.mp=Math.max(0,a.mp-18*dt);m.tk=(m.tk||0)-dt;
   if(m.tk<=0){m.tk=.2;if((d.x-a.x)*a.f>0&&a.y+50>d.y&&a.y+50<d.y+(d.crouch?40:110))damage(a,d,30,1,.1,6)}
   if(!a.mp||(!c.kh&&m.t>m.s+.2))m.a=m.t-m.s}
  if(a.m==m&&m.t>m.s+m.a+m.r)a.m=null}
  if(a.m&&a.m.type=='low'&&!a.y)a.crouch=1;
 a.x=Math.max(50,d.x-860,Math.min(WW-50,d.x+860,a.x+(a.vx+(a.push||0))*dt));a.push=(a.push||0)*Math.pow(.001,dt)}
function moveShot(o,dt){if(o.k){const d=o.a==P?E:P;o.x+=o.f*o.sp*dt;o.y+=(o.vy||0)*dt;o.t+=dt;
   if(o.y<0||o.palm&&o.t>1.2||o.life&&o.t>o.life){o.dead=1;return}
   if(o.k==80||o.k==82){const big=o.k==80;if(o.dead)return;
    if(d.clone&&Math.abs(o.x-d.clone.x)<(big?o.hr:35)){popClone(d,o.a);if(!big){o.dead=1;return}}
    if(Math.abs(o.x-d.x)>=(big?o.hr:35)||(big?d.y>o.y+o.hh:o.y<=d.y||o.y>=d.y+(d.crouch?40:110)))return;
    if(d.ref>0&&d.inv<=0){S.parry();say(d,'Phản!','#cff');o.a=d;o.f=-o.f;o.x+=o.f*(o.hr||40)*2;o.mul=1.2;return}
    // Khai Thiên đủ Tốc đánh: không Parry. Quan Âm Lệ: chỉ Parry trong khoảng 0,06s đầu
    if(o.np||!big&&d.parry<=.12)d.parry=0;
    let v=140;if(big){const u=o.a,t=u.tc||0;v=((100+15*t)*(1+u.p[0]*.015)+(t>=8?d.max*.12:0))/(1+u.p[0]*.03)}
    const f=o.a.f;o.a.f=o.f;PJ=1;const r=damage(o.a,d,v*(o.mul||1),0,big?.5:.3,big?45:12);PJ=0;o.a.f=f;
    if(r!==false||d.inv<=0){o.dead=1;vfx(o.art,o.x,450-o.y,.35,o.f,big?o.size:.8);if(big)shake=18}
    return}
   if(o.k==68){if(o.dead||o.x<-60||o.x>WW+60){o.dead=1;return}if(Math.abs(o.x-d.x)<75&&o.y>d.y&&o.y<d.y+(d.crouch?60:120)&&!(d.inv>0)){d.parry=d.ref=d.tai=0;if(damage(o.a,d,500+d.max*.18,1,.6,90,1)=='hit'&&!end){d.vy=520;d.y=Math.max(1,d.y)}vfx(o.art,o.x,450-o.y,.5,o.f,1.8);shake=20;o.dead=1}return}
   if(d.clone&&Math.abs(o.x-d.clone.x)<(o.palm?70:35)){popClone(d,o.a);if(!o.palm){o.dead=1;return}}
   const near=o.palm?Math.abs(o.x-d.x)<75&&d.y<150:Math.abs(o.x-d.x)<35&&o.y>d.y&&o.y<d.y+(d.crouch?40:110);
   if(o.dead||!near)return;
   if(d.ref>0&&d.inv<=0){S.parry();say(d,'Phản!','#cff');o.a=d;o.f=-o.f;o.x+=o.f*90;o.mul=1.2;o.next=o.t;return}
   if(o.palm&&o.t<o.next)return;
   const f=o.a.f;o.a.f=o.f;PJ=1;const r=damage(o.a,d,(o.palm?28:o.dmg)*(o.mul||1),o.palm?1:o.magic,o.palm?.3:o.stun,o.palm?0:o.kb);PJ=0;o.a.f=f;
   if(o.palm){if(r!==false){o.next=o.t+.2;if(++o.hits>=4)o.dead=1;if(r!='absorb')d.push=o.f*(r=='block'?350:520)}}
   else if(r!==false||d.inv<=0){if(o.steal&&r=='hit'&&!end)steal(o.a,d);o.dead=1;vfx(o.art,o.x,450-o.y,.2,o.f,o.size*.8)}
   return}o.x+=o.f*(o.st?1000:o.qi?850:o.me||o.ice?560:520)*dt;o.t+=dt;const d=o.a==P?E:P;
  if(!o.dead&&d.clone&&Math.abs(o.x-d.clone.x)<35&&o.y<110){o.dead=1;popClone(d,o.a);return}
  if(o.dead||Math.abs(o.x-d.x)>=35||o.y<=d.y||o.y>=d.y+(d.crouch?40:110))return;
  if(d.ref>0&&d.inv<=0){S.parry();say(d,'Phản!','#cff');o.a=d;o.f=-o.f;o.x+=o.f*40;o.mul=1.2;return}
  const f=o.a.f;o.a.f=o.f;PJ=1;const r=damage(o.a,d,(o.ice?55:o.me?40:o.qi?50:o.st?35:65)*(o.mul||1),!o.st,o.me?.5:o.st?.2:.3,20);PJ=0;if(o.me&&r=='hit'){d.hush=1.5*(1-d.p[7]*.012)*ten(d);say(d,'Khóa skill','#ff8ad0')}if(o.ice&&r=='hit'){d.chill=2.5*(1-d.p[7]*.012)*ten(d);say(d,'Làm chậm','#bef')}if(r!==false||d.inv<=0){o.dead=1;vfx(o.st?V(645,70,100,680,808):o.ice?SK[33][4]:o.me?SK[27][4]:o.qi?SK[24][4]:[340,95,120,835,975,1115],o.x,450-o.y,.3,o.f,o.qi?.7:1)}o.a.f=f}
function think(a,d,dt){const A=a.ai;A.t-=dt;const c={dir:0,skill:-1,kh:1,hold:A.c.hold,guard:A.c.guard,crouch:0};
  if(A.t>0){c.dir=A.c.dir;c.crouch=A.c.duck;return c}
  const R=Math.random,tx=d.clone&&R()<.7?d.clone.x:d.stealth>0?d.x+(R()-.5)*300:d.x,dist=Math.abs(tx-a.x),f=tx>a.x?1:-1,L=v=>v[level],slot=i=>a.sl.indexOf(i),
  ok=i=>!(i==45&&(a.life>0||a.hp>a.max*.7))&&!(i==46&&a.tiger>0)&&a.hush<=0&&a.sl.includes(i)&&!(i==29&&(a.seven>0||a.hp>a.max*.6&&d.hp>600))&&!(i==26&&a.sun>0)&&!(i==71&&a.atl>0)&&!(i==72&&Math.abs(d.x-a.x)>250)&&a.cd[i]<=0&&a.mp>=SK[i][1]&&!(i==14&&a.rage)&&!(i==15&&a.sword>0)&&!(i==18&&d.mp<15),
  pick=(...s)=>{const l=s.filter(ok);return l.length?slot(l[R()*l.length|0]):-1};
  A.t=L([.4,.22,.1]);c.hold=c.guard=false;
  if(a.st>0){if(R()<L([.15,.45,.75]))c.skill=pick(13,21,25,83);A.c=c;return c}
  if(a.rage&&a.hp<a.max*.3){c.skill=slot(14);A.c=c;return c}
  if(a.am>0&&(a.marks>=2&&R()<L([.3,.5,.8]))&&dist>130){c.skill=slot(19);A.c=c;return c}
  if(d.marks>=2&&ok(21)&&R()<L([.2,.5,.8])){c.skill=slot(21);A.c=c;return c}
  const react=L([.3,.18,.11]),shot=shots.some(s=>s.a==d&&Math.abs(s.x-a.x)<240&&s.t>react*.6);
  const threat=shot||(d.m&&d.m.t>=react&&d.m.t<d.m.s+d.m.a&&(d.m.type=='beam'||d.m.type=='meteor'&&dist<260||d.m.dmg&&dist<180));
  if((d.ch||d.m&&['beam','seven','sun','absorb','meteor'].includes(d.m.type)&&d.m.t<d.m.s)&&dist<120&&ok(37)&&R()<L([.2,.6,.9])){c.skill=slot(37);A.c=c;return c}
  if(threat&&!shot&&dist<150&&ok(38)&&R()<L([.08,.3,.45])){c.skill=slot(38);A.c=c;return c}
  if(d.y>60&&dist<300&&ok(40)&&R()<L([.15,.5,.8])){c.skill=slot(40);A.c=c;return c}
  if(shot&&dist<260&&ok(48)&&R()<L([.1,.3,.5])){c.skill=slot(48);A.c=c;return c}
  if(a.hp<a.max*.45&&ok(45)&&R()<L([.2,.5,.8])){c.skill=slot(45);A.c=c;return c}
  if(threat&&ok(83)&&R()<L([.05,.2,.35])){c.skill=slot(83);A.c=c;return c}
  if(threat&&ok(34)&&R()<L([.05,.2,.3])){c.skill=slot(34);A.c=c;return c}
  if(d.guard&&!d.y&&dist<80&&ok(31)&&R()<L([.2,.6,.9])){c.skill=slot(31);A.c=c;return c}
  const magic=shot||d.m&&d.m.type=='beam';
  if(magic&&ok(20)&&R()<L([.1,.35,.55])){c.skill=slot(20);A.c=c;return c}
  const high=d.m&&HIGH.includes(d.m.type)&&d.m.t>=react*.5&&d.m.t<d.m.s+d.m.a&&dist<150;
  if((high||shot)&&!a.y&&R()<L([.08,.25,.4])){c.duck=c.crouch=1;if(high&&dist<95)c.atk=1;A.t=.25;A.c=c;return c}
  if(threat&&R()<L([.2,.5,.75])){const k=pick(5,6);if(shot&&ok(17)&&R()<L([.1,.4,.6]))c.skill=slot(17);else if(R()<.2)c.dash=1,c.dir=-f;else if(k>=0&&R()<.3)c.skill=k;else{c.guard=true;c.guardPress=R()<L([.05,.2,.35])}}
  else if(d.m&&d.m.t>d.m.s+d.m.a&&dist<200&&R()<L([.1,.45,.75])){const k=dist<130?pick(3,7,12,16,22,23):pick(4,17,22,24);if(k>=0)c.skill=k;else if(dist<120)c.atk=1;else c.dir=f}
  else if(dist>320){if(a.mp<35&&a.sl.includes(0)&&R()<.6)c.hold=true;else if(R()<L([.4,.5,.65]))c.skill=pick(80,82,76,68,66,69,57,58,55,62,64,61,50,2,8,9,11,15,24,26,27,30,33,35,40,41,43,45,46,47)}
  else if(dist>110){if(R()<L([.3,.45,.6]))c.skill=pick(80,82,...(dist<300?[84]:[]),75,76,77,79,71,72,65,66,1,2,4,50,53,55,57,62,63,64,...(dist<110?[59]:[]),...(dist<170?[52,54]:[]),5,6,9,11,14,15,19,24,...(dist<200?[16,17,18,22]:[]),...(a.hp<a.max*.8?[21]:[]),26,27,28,30,32,33,35,40,41,42,43,44,46,47,...(dist<220?[48,49]:[]),...(dist<200?[36,39]:[]),...(dist<200?[29]:[]),...(a.burn>1||a.weak>0||a.poison>2||a.curse>2?[21]:[]));c.dash=R()<L([.08,.1,.18])}
  else{if(a.m&&a.m.done=='hit'&&R()<L([.15,.5,.8])){if(a.m.type=='j'&&a.combo<2)c.atk=1;else c.skill=pick(3,4,7,10,12,16,18,22,23,24,36,39,84)}
    else if(R()<L([.35,.65,.85])){if(ok(19)&&!a.am&&R()<.3)c.skill=slot(19);else{c.atk=1;c.crouch=(d.guard||d.crouch)&&R()<L([.1,.5,.85])}}
    else if(R()<.4)c.skill=pick(3,6,7,10,12,16,18,22,23,25,27,28,29,31,32,36,37,39,41,44,46,48,49);else c.dir=-f}
  if(dist>110&&c.skill<0&&!c.hold&&!c.guard&&!c.dash)c.dir=f;
  A.c=c;return c}
function aiBuild(){const R=Math.random,one=l=>l.splice(R()*l.length|0,1)[0],def=[78,81,83,5,6,13,20,21,25,32,34,38,41,42,45,51,55,61,70],atk=[80,82,84,75,76,77,79,3,4,7,10,12,17,22,23,24,28,31,33,35,36,37,39,40,43,44,46,47,48,49,50,52,53,54,58,59,65,66,68,69,71,72],s=[one(def),one(atk),one(atk)];
  const rest=[73,74,67,65,66,69,62,63,64,1,2,8,9,11,15,16,18,19,26,27,29,30,...def,...atk].filter(i=>!s.includes(i));while(s.length<5)s.push(one(rest));return s.sort(()=>R()-.5)}
function img(c,sx,sy,w,h,x,y,f,ax,s){g.save();g.translate(x,y);g.scale(f,1);g.drawImage(c,sx,sy,w,h,-ax*s,0,w*s,h*s);g.restore()}
function draw(a){let k='idle',n=a.t*6|0;const m=a.m;
  if(a.clone){const[x,y,w,h,ax]=F.idle[n%F.idle.length];g.globalAlpha=.75;img(I[a.ai?'e':'s'],x,y,w,h,a.clone.x,450-h*1.9,a.clone.f,ax,1.9);g.globalAlpha=1}
  g.save();if(a.stealth>0)g.globalAlpha=a.ai?.08:.35;drawBody(a,k,n,m);g.restore()}
function drawBody(a,k,n,m){
 if(a.st>0){k='hit';n=a.hp?0:2}else if(a.dash>0||m&&m.type=='rush'){k='dash';n=2}
 else if(m){k='atk';n=m.type=='low'?4:m.type=='heavy'?3:m.type=='air'?1:m.k!==undefined&&m.t<m.s?1:[0,2,3][m.type=='j'?a.combo:1];if(a.y){k='air';n=1}}
 else if(a.y){k='air';n=a.vy>0?0:3}else if(a.guard){k='guard';n=a.parry>0?1:0}else if(a.crouch||a.ch){k='air';n=4}else if(a.vx){k='run';n=a.t*12|0}
 let q=m?{quake:[2,m.t<m.s?1:m.t<m.s+m.a?2:3],beam:[3,m.t<m.s?1:3],star:[4,m.t<m.s?1:2],shield:[0,3],blink:[1,m.t<m.s?1:4],buff:[0,2],kick:[5,m.t<m.s?0:m.t<m.s+m.a?1+(m.n||0)%3:4],will:[6,m.t<m.s?1:2],upper:[7,m.t<m.s?0:m.t<m.s+m.a?2:1],fire:[8,m.t<m.s?0:2],rage:[9,m.t<m.s?1:2],sword:[10,m.t<m.s?0:1],roar:[11,m.t<m.s?0:m.t<m.s+.12?1:2],meteor:[12,m.t<m.s?0:m.land?3:a.vy>0?1:2],drain:[13,m.t<m.s?1:2],dark:[14,m.t<m.s?0:1],mirror:[15,m.t<m.s?0:m.t<m.s+.8?1:3],calm:[16,m.t<m.s?0:m.t<m.s+.12?1:2],claw:[17,m.t<m.s?0:m.t<m.s+m.a?2:3],iai:[18,m.t<m.s?1:m.t<m.s+m.a?2:3],qi:[19,m.t<m.s?0:m.shot?2:1],ubo:[20,m.t<m.s?0:m.t<m.s+m.a*.6?1:2],sun:[21,m.t<m.s?0:1],me:[22,m.t<m.s?0:m.t<m.s+.12?1:2],finger:[23,m.t<m.s?0:m.t<m.s+.12?1:2],seven:[24,m.t<m.s?0:1],stealth:[25,m.t<m.s?0:1],grab:[26,m.t<m.s?0:m.t<m.s+m.a?1:2],clone:[27,m.t<m.s?0:1],ice:[28,m.t<m.s?0:m.t<m.s+.12?1:2],absorb:[29,m.t<m.s?0:m.t<m.s+.5?1:2],pull:[30,m.t<m.s?0:m.t<m.s+.1?1:2],stab:[31,m.t<m.s?0:m.t<m.s+m.a?1+(m.n&1):3],vkick:[32,m.t<m.s?0:m.t<m.s+m.a?1:2],taiji:[33,a.countered>0?2:m.t<m.s?0:1],dragon:[34,m.t<m.s?0:1+(m.n||0)%3],drag:[35,m.t<m.s?0:m.t<m.s+.1?1:m.t<m.s+.2?2:3],petal:[36,m.t<m.s?0:m.t<m.s+.1?1:m.t<m.s+m.a?2:3],iron:[37,m.t<m.s?0:1],palm:[38,m.t<m.s?0:m.t<m.s+.2?1:2],toad:[39,m.t<m.s?0:m.land?3:a.vy>0?1:2],immortal:[40,m.t<m.s?0:m.t<m.s+.12?1:2],tiger:[41,m.t<m.s?0:1],peacock:[42,m.t<m.s?0:m.t<m.s+.1?1:2],staff:[43,m.t<m.s?0:m.t<m.s+m.a?1+(m.n&1):3],demon:[44,m.t<m.s?0:m.t<m.s+.1?1:2],turtle:[50,m.t<m.s*.5?0:m.t<m.s?1:2],death:[53,m.t<m.s*.6?0:m.t<m.s?1:m.t<m.s+m.a?2:3],iron2:[54,m.t<m.s?0:m.t<m.s+.05?1:m.t<m.s+m.a?2:3],kylin:[60,m.t<m.s*.5?0:m.t<m.s?1:m.t<m.s+m.a?2:3],thread:[61,m.t<m.s?0:m.t<m.s+.25?1:m.t<m.s+m.a?2:3],lotus:[63,m.t<m.s*.5?0:m.t<m.s?1:m.t<m.s+m.a?2:3],asura:[66,m.t<m.s?0:1],void:[67,m.t<m.s?0:m.t<m.s+m.a*.7?1:m.t<m.s+m.a?2:3],blooddemon:[64,m.t<m.s*.5?0:m.t<m.s?1:2],tele:[56,m.t<m.s?0:1],chaos:[57,m.t<m.s*.5?0:m.t<m.s?1:2],aura:[58,m.t<m.s?0:1],giant:[59,m.t<m.s*.5?0:m.t<m.s?1:2],tichta:[70,m.t<m.s?0:m.t<m.s+m.a/2?1:m.t<m.s+m.a?2:3],daihoang:[71,m.t<m.s?0:1],dangtien:[72,m.t<m.s?0:1+(m.n||0)%3],khaithien:[75,m.t<m.s?0:m.t<m.s+.08?1:m.t<m.s+m.a?2:3],quanam:[77,m.t<m.s?0:m.t<m.s+.08?1:m.t<m.s+m.a?2:3],tieuluc:[78,m.t<m.s?0:1],hamdia:[79,m.t<m.s?0:m.t<m.s+m.a?1:2],vothuong:[74,m.t<m.s?0:m.t<m.s+.08?1:m.t<m.s+m.a?2:3],moon:[45,m.t<m.s?0:m.t<m.s+.07?1:m.t<m.s+m.a?2:3],nine:[47,m.t<m.s?0:m.t<m.s+.07?1:m.t<m.s+m.a?2:3],wave:[48,m.t<m.s?0:m.t<m.s+.1?1:m.t<m.s+m.a?2:3],blood:[49,m.t<m.s*.5?0:m.t<m.s?1:m.t<m.s+m.a?2:3]}[m.type]:a.ch?[0,1]:0;if(a.sword>0&&m&&m.k===undefined&&!a.y)q=[10,m.t<m.s?1:m.t<m.s+m.a?2:3];if(m&&m.k===undefined&&!a.y&&m.t>=m.s){if(a.seven>0)q=[24,2];else if(a.sun>0&&!(a.sword>0))q=[21,2]}if(a.tiger>0&&m&&m.k===undefined&&!a.y)q=[41,m.t<m.s?1:m.t<m.s+m.a?2:3];if(a.st>0||a.dash>0)q=0;
  if(!q&&a.sword>0&&a.st<=0&&!m&&!a.y&&!a.vx&&!a.guard&&!a.crouch&&!a.ch&&a.dash<=0)q=[10,4];
 if(a.atl>0&&m&&m.k===undefined&&!a.y)q=[66,m.t<m.s?1:m.t<m.s+m.a?2:3];
  const still=!m&&a.st<=0&&!a.y&&!a.vx&&!a.guard&&!a.crouch&&a.dash<=0;
  if(still&&ready>0){if(has(a,74))q=[69,Math.min(2,(1.3-ready)*3|0)];else if(has(a,73))q=[68,1];else if(has(a,70))q=[65,1]}
  if(still&&a.vdg>0)q=[68,a.vdg>.35?2:3];
 if(a.ghost>0)q=[52,a.ghost>.12?1:2];
  if(a.giant>0&&!m&&a.st<=0&&!a.y&&!a.vx&&!a.guard&&!a.crouch&&a.dash<=0)q=[59,3];
  if(a.ltg>0&&!m&&a.st<=0&&!a.y&&!a.vx&&!a.guard&&!a.crouch&&a.dash<=0)q=[55,2];
  if(a.y>0&&!m&&a.st<=0&&has(a,67))q=[62,a.dj?(a.vy>250?1:a.vy>0?2:3):0];
  if(a.tkg>0&&still)q=[73,Math.min(3,(.6-a.tkg)*7|0)];
  if(a.ph>0)q=[46,a.ph>.3?1:2];
  if(still&&ready>0&&has(a,81))q=[76,Math.min(3,(1.3-ready)*3|0)];
  if(a.tl>0&&!m&&a.st<=0)q=[78,0];
  if(a.tlg>0&&!m)q=[78,a.tlg>.15?2:3];
 const nw=q&&q[0]>=10,sc=(a.giant>0?1.4:1)*1.9*(!q?1:nw?.79:q[0]>4?.82:.98),r=q?(nw?F4[q[0]-10]:q[0]>4?F3[q[0]-5]:F2[q[0]])[q[1]]:F[k][n%F[k].length],[x,y,w,h,ax]=r;
 if(a.tl>0){g.globalAlpha=.55;effect(SK[83][4],a.t*6&1,a.x,385-a.y,1,.95);g.globalAlpha=1}
 if(a.vd>0){g.globalAlpha=Math.min(.7,a.vd*.06);effect(SK[73][4],a.t*9|0&1,a.x,395-a.y,1,.9);g.globalAlpha=1}
 if(a.ch)effect(SK[0][4],a.t*8|0,a.x,385,1,1);if(a.buff>0){g.globalAlpha=.6;effect(SK[1][4],a.t*10|0,a.x,385-a.y,1,1);g.globalAlpha=1}
 g.strokeStyle=a.ai?'#ff6a5c':'#62d5e8';g.lineWidth=3;g.beginPath();g.ellipse(a.x,450,42,8,0,0,7);g.stroke();
 img(I[(a.fl>0?'w':a.ai?'e':'s')+(q?nw?q[0]>=75?'30':q[0]>=70?'28':q[0]>=65?'26':q[0]>=60?'24':q[0]>=55?'22':q[0]>=50?'20':q[0]>=45?'18':q[0]>=40?'16':q[0]>=35?'14':q[0]>=30?'12':q[0]>=25?'10':q[0]>=20?'8':q[0]>=15?'6':'4':q[0]>4?'3':'2':'')],x,y,w,h,a.x,450-a.y-h*sc,a.f,ax,sc);
  if(a.dh){const q=a.dh,k=Math.max(0,q.t/.45);effect(SK[76][4],0,q.x,420,1,1);effect(SK[76][4],1,q.x-q.f*220*k,370-280*k,q.f,1.5)}
 if(a.tkk>=6){g.globalAlpha=.3;effect(SK[78][4],3,a.x,385-a.y,1,1);g.globalAlpha=1}
 if(a.marks)txt('◆'.repeat(a.marks),(a===P?E:P).x,255-(a===P?E:P).y,18,'#ff6fa8');
 if(m&&m.range&&m.t>=m.s&&m.t<m.s+m.a){g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(a.x+a.f*25,370-a.y,60,a.f>0?-.9:2.24,a.f>0?.9:4.04);g.stroke()}
 if(a.will>0||a.rage){g.globalAlpha=.6;effect(a.rage?V3(618,124,180,565,778,992):V3(172,128,170,350,780),a.t*9|0,a.x,385-a.y,1,1.15);g.globalAlpha=1}
 if(a.aura>0){g.globalAlpha=.6;effect(SK[63][4],a.t*8&1,a.x,385-a.y,a.f,1.1);g.globalAlpha=1}
  if(a.hv>0){g.globalAlpha=.45;effect(SK[55][4],0,a.x,385-a.y,1,1);g.globalAlpha=1}
  if(a.sh>0){g.globalAlpha=.55;effect(SK[5][4],2,a.x,375-a.y,1,.95);g.globalAlpha=1}
 if(m&&m.type=='beam'){if(m.t<m.s)effect(V(510,100,70,160),0,a.x+a.f*45,375-a.y,a.f,1);else if(m.t<m.s+m.a){g.save();g.globalCompositeOperation='lighter';g.translate(a.x+a.f*55,378-a.y);g.scale(a.f,1);g.drawImage(I.v2,427,510,200,100,0,-42,1100,84);g.restore()}}
 if(a.ai&&m&&m.dmg&&m.t<m.s){const c=[3,4,7,8,17,22,23,24,27,28,35,36,39,40,43,44,47,48,49,80,84].includes(m.k)?'#ff4b3e':'#ffd35c';g.fillStyle=c;g.textAlign='center';g.font='40px Bungee';g.fillText('!',a.x,265-a.y);g.globalAlpha=.35;g.fillRect(a.x,446,a.f*(m.range||300),8);g.globalAlpha=1}}
function effect(r,n,x,y,f,s){const[ry,h,w,...xs]=r,X=xs[n%xs.length];g.save();g.globalCompositeOperation=r.op||'lighter';g.translate(x,y);g.scale(f*s,s);g.drawImage(I[r.im||'v'],X-w/2,ry,w,h,-w/2,-h/2,w,h);g.restore()}
function txt(t,x,y,s,c='#fff',al='center'){g.font=s+'px Bungee';g.textAlign=al;g.lineWidth=4;g.strokeStyle='#000b';g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)}
function hud(a,left,dt){const x=left?20:540,bar=(y,v,c,h)=>{g.fillStyle=c;const w=400*v;g.fillRect(left?x:x+400-w,y,w,h)};
 g.fillStyle='#000b';g.fillRect(x-4,26,408,42);a.g=Math.max(a.hp,a.g-dt*350);bar(30,a.g/a.max,'#fff3b0',22);bar(30,a.hp/a.max,left?'#43c6e0':'#e2574c',22);bar(56,a.mp/a.mm,'#7b7cf0',9);
 txt(left?'Bạn':'Máy',left?x:x+400,21,16,'#fff',left?'left':'right');txt(Math.ceil(a.hp),left?x+395:x+5,48,14,'#fff',left?'right':'left');
 if(!left)txt(a.sl.map(i=>SK[i][0]).join(' · '),x+400,84,10,'#ffd9d0','right');
 const on=[a.tl>0&&'Tiêu Lực '+a.tl.toFixed(1),a.atl>0&&'A Tu La '+a.atl.toFixed(1),a.vd>0&&'Vô Địch ×'+a.vd,a.sword>0&&'Kiếm '+a.sword.toFixed(1),a.am>0&&'Ám Kình '+a.am.toFixed(1),a.sun>0&&'Cửu Dương '+a.sun.toFixed(1),a.seven>0&&'×7 '+a.seven.toFixed(1),a.burn>0&&'Cháy ×'+a.burn,a.stealth>0&&'Tàng hình',a.iron>0&&'Đồng Tử '+a.iron.toFixed(1),a.poison>0&&'Độc',a.life>0&&'Bất Tử '+a.life.toFixed(1),a.tiger>0&&'Bạch Hổ '+a.tiger.toFixed(1),a.shred>0&&'Phá giáp',a.curse>0&&'Ma khí',a.chill>0&&'Chậm',a.weak>0&&'Suy yếu',a.hush>0&&'Khóa skill'].filter(Boolean).join(' · ');if(on)txt(on,left?x:x+400,left?84:102,11,'#9df',left?'left':'right');
  if(a.hits>1&&a.ht>0)txt(a.hits+' đòn!',left?x+10:x+390,110,28,'#ffbe5c',left?'left':'right')}
function skills(){P.sl.forEach((s,i)=>{const x=285+i*80,y=462,c=P.cd[s],full=SK[s][2]*(1-P.p[9]*.01),[ry,h,w,...vx]=SK[s][4],k=52/Math.max(w,h);
 g.fillStyle='#12142ae6';g.fillRect(x,y,72,70);g.save();g.globalCompositeOperation='lighter';g.drawImage(I[SK[s][4].im||'v'],vx[1]-w/2,ry,w,h,x+36-w*k/2,y+28-h*k/2,w*k,h*k);g.restore();
 if(c>0){g.fillStyle='#000c';g.fillRect(x,y,72,70*Math.min(1,c/full));txt(c.toFixed(1),x+36,y+42,18)}
 g.strokeStyle=c>0?'#555':P.mp<SK[s][1]?'#e2574c':'#ffbe5c';g.lineWidth=2;g.strokeRect(x,y,72,70);if(s==69)txt((P.uses||0)+'/3',x+12,y+14,13,'#ff8a8a');if(lack(s,P.p,P.tc).length)txt('THIẾU',x+36,y+40,14,'#ff8a6a');if(P.hush>0)txt('KHÓA',x+36,y+40,14,'#ff8ad0');if(s==14&&P.rage)txt('BẬT',x+36,y+40,16,'#ff6a5c');txt(KEYS[i],x+5,y+17,14,'#ffbe5c','left');g.font='700 11px "Be Vietnam Pro"';g.textAlign='center';g.fillStyle='#fff';g.fillText(SK[s][0],x+36,y+65)});
 txt('J đánh  K đỡ',20,500,12,'#cdd','left');txt('L lướt  Space hủy',20,520,12,'#cdd','left');txt('Esc dừng',940,520,12,'#cdd','right')}
let last=0;
function loop(now){const raw=Math.min(.033,(now-last)/1000);last=now;let dt=scene=='pause'?0:raw*(end?.35:1);
 g.save();if(shake>.5&&dt){g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.85}
 if(['menu','build','stats'].includes(scene))g.drawImage(I.b,-10,-6,980,552);else{cam+=(Math.max(0,Math.min(WW-960,(P.x+E.x)/2-480))-cam)*Math.min(1,raw*8);
  g.drawImage(I.b,0,0,1344,530,-10-cam*140/(WW-960),-55,1120,434);
  for(let i=0;i<2;i++){g.save();g.translate(i*960-cam,0);if(i){g.translate(960,0);g.scale(-1,1)}g.drawImage(I.b,0,530,1344,226,-1,378,962,168);g.restore()}}
 if(['menu','build','stats'].includes(scene)){g.fillStyle='#0b0d22aa';g.fillRect(-10,-6,980,552);g.restore()}
 else{if(stop>0){stop-=raw;dt=0}
  if(scene=='fight'&&dt){if(ready>0){ready-=dt;if(ready<=0)S.go()}else{
   const dir=(K.KeyD?1:0)-(K.KeyA?1:0),s=[...KEYS].findIndex(n=>hit['Key'+n]);
   step(P,E,{dir,crouch:K.KeyS,jump:hit.KeyW,atk:hit.KeyJ,guard:K.KeyK,guardPress:hit.KeyK,dash:hit.KeyL,cancel:hit.Space,skill:s,kh:K['Key'+KEYS[P.sl.indexOf(8)]],hold:K['Key'+KEYS[P.sl.indexOf(0)]]},dt);
   step(E,P,think(E,P,dt),dt);for(const k in hit)delete hit[k];
    for(const o of shots)moveShot(o,dt);
   shots=shots.filter(o=>!o.dead&&o.x>0&&o.x<WW)}}
  g.save();g.translate(-cam,0);draw(E);draw(P);for(const o of shots)if(o.k==82){g.globalAlpha=o.t<.07||Math.abs(o.x-(o.a==P?E:P).x)<130?1:.2;effect(o.art,o.fr,o.x,450-o.y,o.f,o.size);g.globalAlpha=1}else o.k?effect(o.art,o.fr||(o.palm?1+(o.t*8&1):1),o.x,450-o.y,o.f,o.size):effect(SK[o.ice?33:o.me?27:o.qi?24:o.st?9:2][4],o.ice?1+(o.t*8&1):o.me?1+(o.t*8&1):o.qi?1+(o.t*12&1):o.t*12|0,o.x,450-o.y,o.f,o.st?.45:.8);
  for(const e of fx){e.t-=dt;if(e.r)effect(e.r,Math.max(0,Math.min(e.r.length-4,(1-e.t/e.d)*(e.r.length-3)|0)),e.x,e.y,e.f,e.s);else txt(e.txt,e.x,e.y-(1-e.t)*40,26,e.c)}
  for(const q of pt){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;g.strokeStyle=q.c;g.lineWidth=3;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x-q.vx*.035,q.y-q.vy*.035);g.stroke()}
  fx=fx.filter(e=>e.t>0);pt=pt.filter(q=>q.t>0);g.restore();g.restore();hud(P,1,dt);hud(E,0,dt);skills();
  if(ready>0)txt('Sẵn sàng…',480,230,54,'#ffbe5c');else if(end)txt('K.O.',480,250,110,'#ff6a5c')}
 requestAnimationFrame(loop)}
addEventListener('keydown',e=>{if(e.code=='Escape')pause();if(scene!='fight')return;e.preventDefault();if(!e.repeat)hit[e.code]=1;K[e.code]=1});
addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',()=>{for(const k in K)K[k]=0});
F4.push(...[[[355, 43, 108, 108, 47], [478, 42, 150, 109, 67], [645, 43, 189, 108, 52], [844, 38, 148, 113, 49]], [[353, 217, 95, 89, 52], [467, 177, 149, 133, 79], [616, 168, 176, 142, 103], [810, 183, 104, 119, 51]], [[357, 338, 104, 108, 43], [470, 338, 169, 108, 84], [644, 338, 175, 108, 78], [832, 338, 103, 108, 45]], [[343, 479, 105, 108, 53], [473, 478, 147, 108, 49], [620, 474, 193, 116, 71], [831, 477, 172, 113, 53]], [[355, 615, 91, 107, 45], [466, 609, 114, 113, 49], [580, 608, 176, 117, 92], [770, 613, 114, 108, 58]]]);
I.s18.src='assets/s18.png';I.v11.src='assets/v11.png';
F4.push(...[[[345, 47, 108, 104, 55], [473, 36, 144, 121, 83], [626, 36, 170, 121, 89], [813, 36, 145, 115, 75]], [[358, 195, 85, 108, 41], [489, 183, 125, 125, 60], [651, 180, 119, 128, 57], [810, 184, 102, 118, 52]], [[355, 336, 92, 112, 47], [496, 335, 111, 115, 57], [614, 335, 183, 115, 118], [832, 338, 87, 108, 43]], [[345, 460, 113, 127, 52], [483, 462, 134, 125, 46], [623, 483, 201, 103, 69], [829, 485, 171, 105, 65]], [[354, 614, 104, 108, 48], [481, 618, 129, 104, 52], [626, 618, 178, 104, 64], [822, 615, 98, 108, 48]]]);
I.s20.src='assets/s20.png';I.v12.src='assets/v12.png';
F4.push(...[[[338, 47, 116, 111, 63], [471, 32, 154, 120, 78], [632, 32, 169, 126, 84], [840, 41, 104, 111, 48]], [[344, 195, 107, 108, 53], [494, 186, 112, 120, 53], [643, 178, 134, 128, 65], [817, 195, 85, 108, 44]], [[344, 339, 111, 107, 57], [496, 339, 102, 107, 51], [649, 335, 123, 115, 62], [821, 338, 108, 108, 55]], [[342, 481, 115, 109, 58], [485, 460, 133, 130, 60], [642, 460, 146, 127, 68], [814, 481, 118, 106, 62]], [[337, 626, 127, 112, 64], [483, 614, 131, 124, 54], [633, 599, 155, 139, 81], [801, 605, 139, 133, 77]]]);
I.s22.src='assets/s22.png';I.v13.src='assets/v13.png';
F4.push(...[[[340, 30, 134, 126, 59], [474, 30, 171, 128, 88], [645, 44, 168, 118, 67], [823, 54, 131, 108, 59]], [[355, 195, 105, 108, 44], [499, 195, 136, 108, 42], [635, 195, 185, 108, 75], [832, 195, 143, 108, 44]], [[350, 331, 102, 125, 54], [497, 335, 114, 123, 55], [641, 322, 135, 128, 80], [812, 338, 108, 117, 59]], [[355, 481, 105, 107, 40], [500, 481, 119, 107, 35], [648, 481, 170, 107, 54], [833, 480, 167, 108, 46]], [[350, 625, 103, 106, 58], [485, 610, 126, 126, 55], [633, 605, 152, 133, 77], [785, 610, 145, 123, 93]]]);
I.s24.src='assets/s24.png';F4.push(...[[[356,43,89,118,46],[500,29,101,131,52],[662,20,109,144,54],[832,34,101,119,50]],[[337,193,126,111,61],[486,189,136,115,62],[622,184,191,120,90],[826,196,111,108,54]],[[357,341,121,106,43],[478,337,144,111,72],[639,318,153,135,77],[806,336,145,119,74]],[[358,483,91,106,42],[503,480,101,110,49],[648,461,127,145,64],[813,458,127,144,65]],[[339,620,122,119,63],[490,616,127,125,63],[643,610,141,140,71],[821,616,110,127,47]]]);I.s26.src='assets/s26.png';I.v15.src='assets/v15.png';I.v14.src='assets/v14.png';
menu();requestAnimationFrame(loop);

;F4.push(...[[[0, 0, 122, 111, 56], [126, 0, 212, 115, 105], [342, 0, 158, 120, 97], [504, 0, 120, 111, 55]], [[0, 124, 116, 137, 51], [120, 124, 113, 119, 43]], [[0, 265, 102, 127, 52], [106, 265, 136, 115, 76], [246, 265, 136, 133, 68], [386, 265, 133, 119, 60]], [[0, 402, 122, 122, 77], [126, 402, 131, 129, 66], [261, 402, 138, 133, 70], [403, 402, 138, 133, 68]], [[0, 539, 122, 123, 52], [126, 539, 181, 123, 67], [311, 539, 122, 123, 47], [437, 539, 99, 125, 41]]]);

// hàng 75-79: Khai Thiên, Nguyên Thần, Quan Âm, Tiêu Lực, Hám Địa (s30)
F4.push(...[[[0,0,131,140,55],[135,0,214,153,94],[353,0,232,162,75],[589,0,115,118,52]],[[0,166,101,136,49],[105,166,141,159,69],[250,166,131,148,67],[385,166,125,131,63]],[[0,329,97,123,50],[101,329,147,125,52],[252,329,216,125,58],[472,329,97,121,49]],[[0,458,124,138,62],[128,458,118,123,50],[250,458,165,118,92],[419,458,131,122,84]],[[0,600,90,131,46],[94,600,187,128,101],[285,600,95,123,47]]]);
