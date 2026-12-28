// tên, trần, hiển thị
const ST=[['Sức mạnh',50,n=>'+'+n*3+'% ST'],['Tốc đánh',50,n=>(1+n*.025).toFixed(3)+'x'],['Nhanh nhẹn',50,n=>(1+n*.025).toFixed(3)+'x'],['Máu',50,n=>2500+n*40],['Giáp',50,n=>n],['Kháng vật lý',50,n=>+(n*1.4).toFixed(1)+'%'],['Kháng phép',50,n=>+(n*1.4).toFixed(1)+'%'],['Kháng hiệu ứng',50,n=>+(n*1.2).toFixed(1)+'%'],['Mana',50,n=>(100+n*6)+' MP, +'+(3+n*.4).toFixed(1)+'/s'],['Giảm hồi chiêu',50,n=>n+'%']];
let slots=[0,1,2,3,4],pts=Array(10).fill(5),level=0,sel=0,scene='menu',P,E,shots=[],fx=[],end=0;
const K={},hit={};
const btn=(t,f,c='')=>`<button class="${c}" onclick="${f}">${t}</button>`;
function menu(){scene='menu';ui.innerHTML=`<h1>Nguyệt Đài</h1><div class="row">${btn('Bắt đầu','build()','go')}${btn(mute?'Âm thanh: tắt':'Âm thanh: bật','mute^=1;menu()')}</div><div class="pn">
<details><summary>Điều khiển</summary>A / D đi, S ngồi, W nhảy. J đánh, K đỡ, L lướt, Space hủy chiêu, M N H U I dùng skill. Esc tạm dừng.</details>
<details><summary>Đòn đánh và combo</summary>J liên tiếp: chuỗi 3 đòn. S+J quét thấp. A/D+J đòn nặng. J trên không: không chiến. Giữ S để cúi: né J đứng, D+J, Cự Quyền, Đấm Móc, Liên Hoàn Cước, đâm kiếm và đạn bay; S+J vẫn đánh trúng người cúi. J trúng hoặc bị đỡ thì hủy sang skill được; Cự Quyền, Tập Sát, Chấn Quyền, Kamehameha và Liên Hoàn Cước cần đánh trúng.</details>
<details><summary>Đỡ, Parry, hủy chiêu</summary>Giữ K để đỡ (nhận 20% sát thương). Bấm K ngay trước khi trúng đòn để Parry: đối thủ khựng, bạn +15 Mana, đòn kế ×2. Bấm Space lúc đang gồng: vẫn mất Mana, hồi chiêu còn 50%.</details>
<details><summary>Kho skill</summary>${SK.map(s=>`<div><b>${s[0]}</b> (${s[1]} MP, ${s[2]}s): ${s[3]}</div>`).join('')}</details>
<details><summary>Chỉ số</summary>50 điểm cho 10 chỉ số, mỗi chỉ số có trần riêng. Máy cũng có đúng 50 điểm. Ở mức Khó, máy được thêm 15% máu và 10% sát thương.</details></div>`}
// Cấp: 0 Hoàng, 1 Huyền, 2 Địa, 3 Thiên. Tư chất: Hoàng 0, Huyền 0-3, Địa 3-6, Thiên 6-10.
// Mỗi skill: [cấp, tư chất, [[chỉ số trong ST, mức tối thiểu]]]. Địa tối đa 1 điều kiện, Thiên tối đa 2.
const RANK=['Hoàng','Huyền','Địa','Thiên'],RC=['#d8b04a','#b77cff','#c98d5a','#62d5e8'];
const R={};
// Thiên: tư chất 6-10, tối đa 2 chỉ số tối thiểu
[['Hàng Long Chưởng',6,[0,10]],['Như Lai Chưởng',7,[8,10]],['Kamehameha',7,[8,12]],['Huyết Bạo Thuật',7,[3,12]],['Thất Thương Quyền',8,[3,10],[0,8]],['Độc Cô Cửu Kiếm',8,[0,10],[1,8]],['Phán Tử Kiếm',8,[0,10],[8,8]],['Chu Tước Sinh Tức',9,[3,10],[7,8]]].forEach(([n,t,...q])=>R[n]=[3,t,q]);
// Địa: tư chất 3-6, tối đa 1 chỉ số tối thiểu
[['Cuồng Nộ',3,[3,8]],['Cửu Dương',3],['Trụy Tinh',3],['Thanh Long Chiến Khí',3],['Phản Kính',4,[6,8]],['Bất Tử Công',4,[3,8]],['Thiên Hạ Vô Cẩu',4,[1,8]],['Thái Cực Quyền',5,[2,8]],['Bá Thể',5,[3,10]],['Phật Nộ Hỏa Liên',6,[8,10]]].forEach(([n,t,...q])=>R[n]=[2,t,q]);
// Huyền: tư chất 0-3
[[1,['Kim Cang Tráo','Ám Kình','Đồng Tử Công','Huyền Vũ Chân Khí']],[2,['Liên Tinh Kiếm','Long Trảo Thủ','Bạch Hổ Cương','Khổng Tước Vũ','Ma Tâm Dẫn','Vô Tướng Công','Long Tượng Công','Hỗn Nguyên Nhất Khí','Quỳ Hoa Bảo Điển','Nghịch Huyết Ma Công']],[3,['Kỳ Lân Ấn']]].forEach(([t,l])=>l.forEach(n=>R[n]=[1,t,[]]));
// tính lại chỉ số theo các hiệu ứng đang bật
function boost(a){const p=[...a.p0];
 if(a.sl.includes(102)&&!lack(102,a.p0,a.tc).length){const k=Math.min(6,Math.floor(((a.dtt||0)%28)/4));for(const i of[0,1,2,4,5,6,7])p[i]=Math.round(pv(a,3*k))}
 if(a.sl.includes(106)&&!lack(106,a.p0,a.tc).length){p[6]=Math.min(50,Math.round(p[6]*1.2));p[7]=Math.round(p[7]*1.2)}
 if(a.thang>0)for(let i=0;i<10;i++)p[i]+=2;
 p[0]+=a.lt||0;
 for(let t=0;t<(a.ctl||0);t++)for(const[i,n]of Object.entries(COTHAN[t][1]))p[i]+=n;
 if(a.sl.includes(78)&&!lack(78,a.p0,a.tc).length){a.tkk=Math.max(0,Math.min(9,Math.floor((1-a.hp/a.max)*10+1e-9)));const k=1+pv(a,.05)*a.tkk;p[4]*=k;for(const i of[5,6])p[i]=Math.min(50,p[i]*k)}
 if(a.giant>0)for(const i of[0,1,4,5,6,7])p[i]*=1.25;
 if(a.hn>0){let s=0;for(const i of[1,2,4,5,6,7]){s+=p[i]*.3;p[i]*=.7}p[0]+=Math.min(15,s)}if(a.lh)for(let i=0;i<10;i++)p[i]+=2*a.lh+(i==7?4*a.lh:0);for(const i of a.bnz||[])p[i]=0;if(a.bnw)for(const i of[4,5,6])p[i]+=pv(a,2)*(a.bnh||0);if(a.htk){const t=a.htk.t,k=t<5?1-.2*Math.floor(t):0;for(let i=0;i<10;i++)p[i]*=k}return p}
const has=(a,i)=>a.sl.includes(i)&&!lack(i,a.p0||a.p,a.tc).length;
let lastSk=-1;
const NOCOPY=[0,8,14,57,58,69,...PSID];
const rank=i=>R[SK[i][0]]||[0,0,[]];
const lack=(i,p,t)=>{const[,need,req]=rank(i);return[...(t<need?['Tư chất '+need]:[]),...req.filter(([s,m])=>p[s]<m).map(([s,m])=>ST[s][0]+' '+m)]};
let tc=0,info=-1;
const sum=a=>a.reduce((x,y)=>x+y,0);
// bớt dần chỉ số cao nhất cho đến khi tổng còn đúng n điểm
const fit=(a,n)=>{a=[...a];while(sum(a)>n)a[a.indexOf(Math.max(...a))]--;return a};
function preset(a){pts=fit(a,50-tc);stats()}
function setTc(d){tc=Math.max(0,Math.min(10,tc+Math.min(d,50-sum(pts)-tc)));stats()}
function detail(){if(info<0)return'';const i=info,s=SK[i],[r,need,req]=rank(i),miss=lack(i,pts,tcx());
return`<div class="dt" style="border-color:${RC[r]}"><img alt="" src="${ico(i)}"><div><b>${s[0]}</b><br><span style="color:${RC[r]}">${RANK[r]} cấp</span>, loại ${TABS[cat(i)]}<br>${s[3]}<br>Mana ${s[1]}, hồi chiêu ${s[2]}s (thực tế ${(s[2]*(1-pts[9]*.025)).toFixed(1)}s)<br>Yêu cầu: tư chất ${need}${req.map(([k,m])=>', '+ST[k][0]+' '+m).join('')}${miss.length?`<br><span style="color:#ff8a6a">Chưa đủ: ${miss.join(', ')}. Vào đấu sẽ không dùng được.</span>`:''}<div class="row">${btn('Đặt vào phím '+KEYS[sel],`info=-1;put(${i})`,'go')}${btn('Đóng','info=-1;build()')}</div></div></div>`}
let tab=0;const TABS=['Tất cả','Tấn công','Phòng thủ','Buff','Khống chế'];
const cat=i=>[5,6,13,20,25,30,32,34,38,42,51,55,61,67,70,78,81,83,86,89,111,130].includes(i)?2:[0,1,11,14,15,21,26,29,45,46,56,57,60,62,63,64,69,71,73,74,90,92,94,96,102,104,106,109,110,113,116,118,119,122,123,125,127,128,132,133].includes(i)?3:[126,134,16,18,19,27,31,33,35,37,40,49,52,65,72,114].includes(i)?4:1;
function build(){const sy=ui.scrollTop;scene='build';ui.innerHTML=`<h2>Xếp skill</h2><div class="pn">Chọn một ô phím, rồi chọn skill để đặt vào. Skill đang ở ô khác sẽ đổi chỗ.
<div class="row">${slots.map((s,i)=>btn(`${KEYS[i]}: ${SK[s][0]}`,`sel=${i};build()`,i==sel?'go':'')).join('')}</div><div class="row">${TABS.map((t,k)=>btn(`${t} (${k?SK.filter((s,i)=>cat(i)==k).length:SK.length})`,`tab=${k};ui.scrollTop=0;build()`,k==tab?'go':'')).join('')}</div><div class="cd">${SK.map((s,i)=>tab&&cat(i)!=tab?'':`<button class="${slots[sel]==i?'go':''}" style="border-color:${RC[rank(i)[0]]}" onclick="info=${i};build()"><img alt="" src="${ico(i)}">${s[0]}${slots.includes(i)?` [${KEYS[slots.indexOf(i)]}]`:''}</button>`).join('')}</div></div><div class="row">${btn('Về menu','menu()')}${btn('Tiếp: chỉ số','info=-1;stats()','go')}</div>${detail()}`;ui.scrollTop=sy}
function put(s){const j=slots.indexOf(s);if(j>=0)slots[j]=slots[sel];slots[sel]=s;sel=(sel+1)%5;build()}
function stats(){scene='stats';const y=ui.scrollTop,left=50-sum(pts)-tc;
ui.innerHTML=`<h2>Cộng chỉ số: còn ${left} điểm</h2><div class="pn"><table>${ST.map((s,i)=>`<tr><td>${s[0]}</td><td>${btn('−5',`add(${i},-5)`)} ${btn('−',`add(${i},-1)`)} <meter max="${s[1]}" value="${pts[i]}"></meter> ${btn('+',`add(${i},1)`)} ${btn('+5',`add(${i},5)`)} ${pts[i]}/${s[1]}</td><td>${s[2](pts[i])}</td></tr>`).join('')}</table><div class="row">Tư chất (tốn điểm, không tăng chỉ số) ${btn('−','setTc(-1)')} <b>${tc}/10</b> ${btn('+','setTc(1)')}</div>${slots.some(i=>lack(i,pts,tcx()).length)?`<div style="color:#ff8a6a">${slots.filter(i=>lack(i,pts,tcx()).length).map(i=>SK[i][0]+': cần '+lack(i,pts,tcx()).join(', ')).join('<br>')}</div>`:''}</div>
<div class="row">${btn('Sửa skill','build()')}${btn('Đặt lại','pts.fill(0);stats()')}${btn('Cân bằng','preset(Array(10).fill(5))')}${btn('Tấn công','preset([15,10,8,7,0,0,0,0,5,5])')}${btn('Phòng thủ','preset([5,0,4,15,12,8,6,0,0,0])')}<select onchange="level=+this.value" aria-label="Độ khó">${['Dễ','Thường','Khó','Cao thủ','Tông sư'].map((n,i)=>`<option value="${i}" ${i==level?'selected':''}>${n}</option>`).join('')}</select>${btn('Vào đấu','fight()','go')}</div>`;ui.scrollTop=y}
function add(i,d){pts[i]=Math.max(0,Math.min(ST[i][1],pts[i]+Math.min(d,50-sum(pts)-tc)));stats()}
R['Trường Sinh Quyết']=[1,2,[]];
R['A Tu La Thủ']=[2,5,[[1,6]]];
R['Quy Khư Bạo']=[2,4,[[8,4]]];
R['Vô Địch Ý']=[3,7,[[0,10],[2,8]]];
R['Thiên Nhân Hợp Nhất']=[3,8,[[8,5],[7,10]]];

R['Tịch Tà Kiếm Pháp']=[1,3,[]];R['Đại Hoang Chỉ']=[2,5,[[8,4]]];R['Đăng Tiên Bộ']=[1,2,[]];R['Tam Khí Quy Lai']=[2,4,[[4,15]]];R['Vô Tướng Thủ']=[3,7,[[0,20],[2,15]]];
R['Khai Thiên Kiếm']=[3,6,[[0,20],[1,8]]];R['Nguyên Thần Pháp']=[1,2,[]];R['Quan Âm Lệ']=[2,4,[[2,15]]];R['Tiêu Lực']=[1,3,[]];
R['Bất Động Minh Vương']=[1,3,[]];R['Cửu U Châm']=[3,8,[[8,4]]];R['Thiên Lôi Động']=[2,4,[[2,15]]];R['Cổ Thần Quyết']=[3,9,[[4,20],[7,15]]];R['Đại Thiên Lục']=[3,10,[[8,5],[7,20]]];
R['Thiên La Thủ']=[1,3,[]];R['Quyền Tâm Kiếm']=[2,5,[[8,4]]];R['Sinh Tử Bộ']=[3,7,[[8,5],[7,20]]];R['Hoành Tảo Thiên Quân']=[1,2,[]];R['Tế Khí Pháp']=[2,4,[]];
R['Đào Hoa Sát']=[1,3,[]];R['Bất Diệt Thể']=[2,5,[[4,18]]];R['Kiếm Khí Trường Tồn']=[1,2,[]];R['Thiên Long Bát Âm']=[2,5,[[8,5]]];R['Dịch Cân Kinh']=[3,7,[[8,5],[7,20]]];

R['Ách Nạn Độc Thể']=[1,3,[]];R['Huyết Ma Kinh']=[2,4,[]];R['Độc Tôn Công']=[2,5,[[7,15]]];R['Âm Dương Chưởng']=[2,6,[[0,15],[8,4]]];R['Thăng Tiên Ý']=[3,10,[]];

R['Đạo Tâm Chủng Ma']=[2,5,[[8,4]]];R['Thần Chiếu Ngọc Sách']=[2,4,[]];R['Pháp Thiên Tượng Địa']=[3,7,[[0,20]]];R['Ngũ Lôi Quyết']=[1,3,[]];R['Trảm Thiên']=[3,8,[[0,22],[2,18]]];
R['Kình Thiên Kiếm']=[3,8,[[0,22]]];R['Hung Thần Ác Trảo']=[1,3,[[0,14]]];R['Bách Hoa Điêu Linh']=[3,7,[[8,4]]];R['Niết Bàn Chỉ']=[2,4,[]];R['Thập Nhật Phần Thiên']=[3,10,[[8,9]]];
R['Tử Vi Chân Quyết']=[3,8,[[8,5],[0,20]]];
R['Hình Thiên Biến']=[3,9,[]];R['Đạo Tiên Thể']=[1,2,[]];R['Ngự Kiếm Thuật']=[2,6,[[8,9]]];R['Thiên Thủ']=[2,5,[[0,18]]];
const tcx=(t=tc,l=slots)=>l.includes(106)&&t>=4?Math.min(10,t+5):t;

R['Bát Nạn Ma Công']=[3,9,[[3,10],[7,20]]];R['Nhu Thuật']=[1,1,[]];R['Hắc Lang Quyền']=[2,5,[[2,16]]];R['Thần Niệm Hóa Thiên']=[3,8,[[8,5],[0,20]]];R['Linh Áp']=[1,3,[]];

R['Luân Hồi Quyết']=[3,8,[]];R['Hoàng Tuyền Dẫn']=[2,4,[[8,2]]];R['Thốn Quyền']=[1,2,[]];R['Dưỡng Khí Thuật']=[2,5,[[0,16]]];R['Hồng Trần Kiếp']=[3,9,[[8,5],[7,20]]];

R['La Sinh Môn']=[2,4,[[4,15]]];R['Mộng Kiếm Ca']=[3,7,[[2,18],[8,4]]];R['Ngũ Cầm Quyền']=[3,8,[[0,18],[2,18]]];R['Thiên Nhãn Thông']=[1,2,[]];R['Phong Thiên Thủ']=[2,5,[[7,16]]];
