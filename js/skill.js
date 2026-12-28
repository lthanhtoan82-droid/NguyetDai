// tên, mana, hồi chiêu, mô tả, hàng VFX [y,h,w,x...]
const SK=[
['Tụ Lực',0,1,'Giữ phím, đứng yên để hồi 22 Mana/giây',[45,110,140,128,307,487,667]],
['Cường Hóa',20,10,'5 giây: +20% sức mạnh, +15% tốc đánh và nhanh nhẹn',[175,130,140,128,307,487,667]],
['Chưởng Khí',15,3,'Đạn phép bay ngang, 65 sát thương',[340,95,150,125,300,475,660]],
['Cự Quyền',20,5,'Đấm nặng, đẩy lùi, 110 sát thương vật lý',[455,135,180,140,330,545,750]],
['Tập Sát',25,6,'Lướt xuyên, 120 sát thương vật lý',[622,100,180,135,320,520,705]],
['Kim Cang Tráo',25,10,'Giáp chắn 160 ST trong 2,5s; vỡ thì nổ đẩy lùi',V(45,140,200,217,440,662,885,1115)],
['Ảnh Bộ',20,5.5,'Lướt tàng hình ra sau lưng đối thủ',V(210,115,200,195,420,655,870,1105)],
['Chấn Quyền',30,7.5,'95 ST, hất tung, choáng 0,5s',V(355,130,220,195,395,630,880,1120)],
['Kamehameha',15,10,'Giữ phím bắn tia 30 ST/0,2s (tối đa 1,8s), tốn 18 Mana/s',V(510,100,165,302,302)],
['Phi Tiêu',10,2,'Phóng nhanh, 35 ST vật lý',V(645,70,180,500,500)],
['Liên Hoàn Cước',30,7.5,'4 cú đá, mỗi cú 28 ST; dùng được trên không',V3(25,125,170,503,503)],
['Thiêu Đốt Ý Chí',20,11,'5 giây: +25% tốc chạy, tốc đánh; ra đòn nhanh hơn',V3(172,128,170,780,780)],
['Đấm Móc',20,5,'80 ST, hất đối thủ lên cao',V3(312,133,160,778,778)],
['Hỏa Khí',0,12,'Thoát combo: 45 ST, đẩy lùi, +20 Mana',V3(460,140,160,670,670)],
['Cuồng Nộ',15,8,'Bật/tắt: +30% ST, mạnh và lì hơn, mất 25 máu/giây',V3(618,124,180,778,778)],
['Kiếm Pháp',20,8,'6 giây: rút kiếm, +35% tầm đánh J, +10% ST vật lý; hồi chiêu tính sau khi hết kiếm',V4([20,148,264,132,396,660,924])],
['Sư Tử Hống',0,9.5,'40 ST quanh người, choáng 0,6s, trúng thì +20 Mana',V4([168,154,264,132,396,660,924])],
['Trụy Tinh',25,6.5,'Nhảy lao xuống, sóng chấn động 105 ST, hất ngã; dùng được trên không',V4([322,143,264,132,396,660,924])],
['Hấp Tinh',0,9,'45 ST, trúng thì hút 25 Mana của đối thủ',V4([465,137,264,132,396,660,924])],
['Ám Kình',20,6,'4 giây: J đặt ấn (tối đa 3). Nổ khi đủ 3, hết giờ hoặc bấm lại: 35 ST mỗi ấn, xuyên đỡ',V4([602,133,264,132,396,660,924])],
['Phản Kính',25,8.5,'Thủ kính 0,8s: phản đòn phép và đạn với 120% sát thương',V5([20,142,264,132,396,660,924])],
['Tĩnh Tâm',15,9,'Giải choáng, ấn Ám Kình, mọi hiệu ứng xấu; hồi 80 HP, +20% kháng hiệu ứng 3s',V5([162,150,264,132,396,660,924])],
['Huyết Trảo',20,6,'Lướt ngắn cào 85 ST, hồi máu bằng 40% sát thương gây ra',V5([312,148,264,132,396,660,924])],
['Bạt Đao Thuật',30,7,'5 nhát quanh người, mỗi nhát 24 ST, hất nhẹ',V5([460,160,264,132,396,660,924])],
['Kiếm Khí',25,5.5,'Đâm 60 ST vật lý rồi bắn mũi kiếm 50 ST phép',V5([620,115,264,132,396,660,924])],
['U Bộ',20,7.5,'Giải choáng và nhảy lùi nhanh, dùng được khi đang trúng đòn',V6([20,147,264,132,396,660,924])],
['Cửu Dương',25,11,'6 giây: đòn trúng gây Thiêu Đốt 15 ST phép/giây trong 3s, tối đa 3 tầng',V6([167,148,264,132,396,660,924])],
['Mê Hồn',25,8.5,'Làn hương 40 ST, choáng 0,5s, khóa skill 1,5s',V6([315,135,264,132,396,660,924])],
['Xuyên Tâm Chỉ',20,6,'75 ST tầm trung, 40% giảm 25% sát thương đối thủ 3,5s',V6([450,138,264,132,396,660,924])],
['Thất Thương Quyền',40,16,'Trả 70% máu hiện tại; đòn trúng kế tiếp trong 5s gây ×7 sát thương',V6([588,152,264,132,396,660,924])],
['Tàng Ảnh',25,10,'Tàng hình 1,8s, chạy nhanh +15%; đòn đầu tiên trúng +30% sát thương',V7([20,150,264,132,396,660,924])],
['Cầm Nã Thủ',20,6,'Chộp sát người, không đỡ được bằng K: 90 ST, quật ngã',V7([170,142,264,132,396,660,924])],
['Phân Thân',25,9.5,'Lùi lại, để ảo ảnh 2,5s; đánh vào nó sẽ nổ 40 ST và khựng',V7([312,146,264,132,396,660,924])],
['Hàn Sương',20,6,'55 ST phép tầm trung, làm chậm 35% trong 2,5s',V7([458,130,264,132,396,660,924])],
['Thôn Khí',0,8.5,'Vận khí 1s: nhận nửa sát thương, không khựng, hồi 25–40 Mana',V7([588,152,264,132,396,660,924])],
['Câu Khí',20,5.5,'Luồng khí tầm trung 50 ST, kéo đối thủ lại sát và khựng',V8([20,150,330,165,495,825,1155])],
['Liên Tinh Kiếm',30,7.5,'Đứng yên đâm 5 nhát tầm dài, mỗi nhát 24 ST',V8([170,135,330,165,495,825,1155])],
['Vô Ảnh Cước',15,3.5,'Cú đá cực nhanh 55 ST, dùng ngắt chiêu gồng',V8([305,145,330,165,495,825,1155])],
['Thái Cực Quyền',25,9,'Thủ 0,9s: hóa giải đòn cận chiến và trả lại 120%',V8([450,145,330,165,495,825,1155])],
['Long Trảo Thủ',30,8,'3 nhát vuốt bám đuổi: 35, 35, 60 ST, nhát cuối đánh văng',V8([595,150,330,165,495,825,1155])],
['Hàng Long Chưởng',35,9.5,'3 rồng khí bay hình quạt, mỗi con 45 ST',V9([20,162,264,132,396,660,924])],
['Phi Hoa',20,5,'Nhảy lùi, rải 3 cánh hoa, mỗi cánh 22 ST',V9([182,130,264,132,396,660,924])],
['Đồng Tử Công',20,10,'5 giây: +35% kháng vật lý, đòn thường khó đẩy lùi bạn',V9([312,138,264,132,396,660,924])],
['Như Lai Chưởng',40,11,'Bàn tay vàng tiến 1,2s: 4 nhịp 28 ST, đẩy lùi liên tục',V9([450,152,264,132,396,660,924])],
['Cáp Mô Công',25,7.5,'Nhảy bổ 60 ST, gây độc 18 ST/giây trong 4s',V9([602,143,264,132,396,660,924])],
['Bất Tử Công',35,16,'4 giây: +10% máu tối đa, hồi 15 máu/giây',V10([20,152,264,132,396,660,924])],
['Bạch Hổ Cương',30,12,'6 giây: J thành vuốt hổ, +25% tầm, trúng thì phá 20% giáp 2,5s',V10([172,140,264,132,396,660,924])],
['Khổng Tước Vũ',25,8,'4–8 lông vũ hình quạt theo tốc đánh, mỗi chiếc 25 ST phép',V10([312,143,264,132,396,660,924])],
['Thiên Hạ Vô Cẩu',35,9,'Xoay côn 1,5s: 8 nhịp 18 ST, gạt đạn, hút đối thủ lại',V10([455,140,264,132,396,660,924])],
['Ma Tâm Dẫn',30,10.5,'50 ST quanh người; 4s giảm sát thương, tốc chạy, kháng hiệu ứng',V10([595,150,264,132,396,660,924])],
['Bái Nguyệt Đao',25,5.5,'Sóng đao lưỡi liềm bay xa, 75 ST vật lý, xuyên nhẹ giáp',V11([38,115,205,356,563,771,978])],
['Chu Tước Sinh Tức',0,0,'Bị động, 1 lần/trận: đòn kết liễu chỉ để lại 1 HP, bất tử 0,6s rồi hồi 20% máu',V11([170,130,205,356,563,771,978])],
['Độc Cô Cửu Kiếm',30,9.5,'Chém 360° 85 ST; trúng thì ép 1 skill của địch vào hồi chiêu',V11([320,135,205,356,563,771,978])],
['Hải Lãng Chưởng',20,6,'Chưởng 55 ST phép, sóng lan 35 ST đẩy lùi xa',V11([470,110,205,356,563,771,978])],
['Huyết Bạo Thuật',40,15,'Đốt 70% máu hiện tại, nổ quanh người bằng lượng máu đã mất, xuyên đỡ',V11([598,132,205,356,563,771,978])],
['Huyền Vũ Chân Khí',25,12,'Giáp ảo 220 HP trong 6s, chịu thay sát thương; vỡ thì hất nhẹ đối thủ gần đó',V12([42,118,200,365,571,773,977])],
['Tiên Thiên Công',0,0,'Bị động: +30 Mana tối đa, +15% tốc độ hồi Mana',V12([180,122,200,365,571,773,977])],
['Vô Tướng Công',15,10,'Tung lại skill vừa dùng gần nhất (của mình hoặc địch); trả thêm nửa Mana gốc. Chỉ chép Hoàng và Huyền',V12([322,122,200,365,571,773,977])],
['Phán Tử Kiếm',50,18,'Tụ 1s (bị đánh sẽ ngắt), chém trúng ở mọi khoảng cách: 60 ST + 12% máu tối đa địch. Không Parry được, đỡ K vẫn giảm, lướt né được',V12([460,125,200,365,571,773,977])],
['Thiết Sa Chưởng',20,5,'70 ST vật lý tầm ngắn; 45% phá đạn đang bay tới, phá được thì +20% ST',V12([598,128,200,365,571,773,977])],
['Long Tượng Công',0,0,'Bị động: mỗi 6s trong trận +1 Sức mạnh, tối đa 10 tầng',V13([30,128,200,365,571,773,977])],
['Tiêu Dao Du',15,6,'Dịch chuyển ngẫu nhiên, cách địch hơn 120px, tàng hình 0,2s',V13([178,125,200,365,571,773,977])],
['Hỗn Nguyên Nhất Khí',30,14,'5s: chuyển 30% Giáp, hai Kháng, Nhanh nhẹn, Tốc đánh, Kháng hiệu ứng thành Sức mạnh (tối đa +15)',V13([318,135,200,365,571,773,977])],
['Thanh Long Chiến Khí',30,12,'5s hào quang rồng: địch đứng sát chịu 20 ST phép mỗi 0,5s, không ngắt chiêu',V13([460,135,200,365,571,773,977])],
['Bá Thể',35,16,'6s: to 1,4×, +25% Sức mạnh, Giáp, hai Kháng, Kháng hiệu ứng, Tốc đánh, +20% máu; không bị đẩy lùi, chậm 40%',V13([608,125,200,365,571,773,977])],
['Kỳ Lân Ấn',35,11,'Đập ấn tầm gần 85 ST phép; trúng thì Phong ấn 1,2s: không di chuyển, lướt, ra chiêu, chỉ đỡ K',V14([28,135,200,365,571,773,977])],
['Quỳ Hoa Bảo Điển',25,8,'4 đến 8 kim theo Tốc đánh, mỗi kim 15 ST và hồi 5 HP',V14([190,115,200,365,571,773,977])],
['Kim Nhạn Công',0,0,'Bị động: nhảy đúp, nhảy cao +35%, giảm 20% ST khi ở trên không',V14([332,115,200,365,571,773,977])],
['Phật Nộ Hỏa Liên',50,16,'Tụ 0,8s, sen lửa 500 ST phép + 18% máu tối đa địch, không Parry, phá đỡ, hất tung',V14([478,100,200,365,571,773,977])],
['Nghịch Huyết Ma Công',0,4,'Mất 30% máu hiện tại, +30 MP, 6s +20% ST và +15% Tốc đánh, tối đa 3 tầng. Dùng lần thứ 4 trong trận sẽ tự thua',V14([598,132,200,365,571,773,977])],
['Trường Sinh Quyết',0,0,'Bị động: hồi 5 HP/giây, tổng tối đa 500 HP mỗi trận',V15([30,135,190,366,569,775,981])],
['A Tu La Thủ',35,14,'5 giây: mỗi đòn J thành 4 đòn, mỗi đòn 35% sát thương; hiệu ứng khi trúng chỉ tính 1 lần',V15([178,130,190,366,569,775,981])],
['Quy Khư Bạo',35,11,'Hố đen hút đối thủ trong 260px suốt 0,4s rồi nổ 110 ST phép, hất văng',V15([316,136,190,366,569,775,981])],
['Vô Địch Ý',0,0,'Bị động: mỗi đòn trúng +3% sát thương (tối đa 12 tầng). Mất khi trúng đòn hoặc 3s không đánh trúng',V15([462,134,190,366,569,775,981])],
['Thiên Nhân Hợp Nhất',0,0,'Bị động: tăng 30% hiệu quả của mọi skill bị động đang trang bị',V15([616,132,190,366,569,775,981])]];
function V15(r){r.im='v15';return r}
// ==== BỊ ĐỘNG ====
// Thêm skill bị động mới: (1) thêm tên vào PSN, (2) trong game.js nhân con số hiệu ứng với pv(a, số).
// Thiên Nhân Hợp Nhất sẽ tự tăng cho skill đó.
const PSN=['Chu Tước Sinh Tức','Tiên Thiên Công','Long Tượng Công','Kim Nhạn Công','Trường Sinh Quyết','Vô Địch Ý','Thiên Nhân Hợp Nhất'];
const PSID=PSN.map(n=>SK.findIndex(s=>s[0]===n));
const TNHN=SK.findIndex(s=>s[0]==='Thiên Nhân Hợp Nhất'),TN_RATE=.3;
const tn=a=>a.sl.includes(TNHN)&&!lack(TNHN,a.p0||a.p,a.tc).length?1+TN_RATE:1;
const pv=(a,x)=>x*tn(a);
function V10(r){r.im='v10';return r}
const FEATHER=[745,60,264,132,396];FEATHER.im='v10';
function V9(r){r.im='v9';return r}
const DRAGON=[745,60,264,132,396],PETAL=[805,60,264,132,396];DRAGON.im=PETAL.im='v9';
function V8(r){r.im='v8';return r}
let PJ=0;
function V11(r){r.im='v11';return r}
function V12(r){r.im='v12';return r}
function V13(r){r.im='v13';return r}
function V14(r){r.im='v14';return r}
function V7(r){r.im='v7';return r}
const PASSIVE=['immortal','tiger','iron','taiji','buff','will','rage','shield','blink','sword','calm','tieuluc','cuuu','ngukiem','actrao','nieban','sun','seven','dark','mirror','ubo','clone','absorb','stealth'];
function popClone(owner,att){const c=owner.clone;owner.clone=null;vfx(SK[32][4],c.x,375,.45);say({x:c.x,y:0},'Ảo ảnh!','#cdf');S.parry();damage(owner,att,40,1,.4,20)}
function V6(r){r.im='v6';return r}
function V5(r){r.im='v5';return r}
const HIGH=['j','heavy','fist','upper','qi','finger','stab','vkick'];
function V4(r){r.im='v4';return r}
function V3(y,h,w,...x){const r=[y,h,w,...x];r.im='v3';return r}
function V(y,h,w,...x){const r=[y,h,w,...x];r.im='v2';return r}
I.s4.src=S4;I.s6.src=S6;I.v5.src=S7;I.s8.src=S8;I.v6.src=S9;I.s10.src=S10;I.v7.src=S11;I.s12.src=S12;I.v8.src=S13;I.s14.src=S14;I.v9.src=S15;I.s16.src=S16;I.v10.src=S17;I.v4.src=S5;const KEYS='MNHUI',WW=1800;let cam=420;

;const V16=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v16';return r};
SK.push(
['Tịch Tà Kiếm Pháp',25,6.5,'Lướt kiếm xuyên tới rồi lướt về chỗ cũ, mỗi lượt 45 ST vật lý',V16(0)],
['Đại Hoang Chỉ',40,12,'Đánh dấu chỗ địch đứng, ngón tay cổ ngữ giáng xuống: 180 ST phép, phá đỡ K, hất tung (né được bằng cách chạy khỏi vòng)',V16(1)],
['Đăng Tiên Bộ',20,7,'Nhảy lên, đạp 3 bước trên không (A/D chỉnh hướng), mỗi bước trúng đầu địch 35 ST vật lý',V16(2)],
['Tam Khí Quy Lai',0,0,'Bị động: mỗi 10% máu đã mất +5% Giáp và hai Kháng (tối đa +45%)',V16(3)],
['Vô Tướng Thủ',30,9,'Phóng bàn tay hư ảnh tầm trung 80 ST vật lý; trúng thì 50% cướp 2 điểm một chỉ số ngẫu nhiên đến hết trận (tối đa 5 lần)',V16(4)]);
PSN.push('Tam Khí Quy Lai');PSID.push(78);
const V17=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v17';return r};
SK.push(
['Khai Thiên Kiếm',45,12,'Kiếm khí bán nguyệt khổng lồ: (100 + 15×Tư chất) ST vật lý, to hơn theo Sức mạnh, bay nhanh theo Tốc đánh. Tốc đánh ≥15: không Parry được. Tư chất ≥8: thêm 12% máu tối đa địch',V17(0)],
['Nguyên Thần Pháp',0,0,'Bị động: giảm thêm 30% thời gian choáng, phong ấn, khóa skill, làm chậm, thiêu đốt, độc và hiệu ứng xấu',V17(1)],
['Quan Âm Lệ',30,8.5,'Ám khí giọt nước gần như tàng hình, 140 ST vật lý; chỉ Parry được nếu bấm K cực sát lúc trúng',V17(2)],
['Tiêu Lực',20,7.5,'Trong 1,2s: đòn kế tiếp trúng bạn gây 0 ST nhưng hất bạn văng xa. Dùng được khi đang trúng đòn',V17(3)],
['Hám Địa Thối',20,6,'Dậm đất, 3 gai đá trồi liên tiếp, mỗi gai 28 ST vật lý, hất tung',V17(4)]);
SK[84][4].op='source-over'; // gai đá giữ màu thật, không cộng sáng
PSN.push('Nguyên Thần Pháp');PSID.push(81);
const V18=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v18';return r};
SK.push(
['Đào Hoa Sát',15,8,'Giữ phím: gió hoa đào quét phía trước, 14 ST phép mỗi 0,2s, đẩy lùi nhẹ; tối đa 5s, tốn 12 Mana/s. Hồi chiêu tính sau khi ngừng',V18(0)],
['Bất Diệt Thể',0,0,'Bị động: cứ nhận đủ 300 ST thì bất tử và miễn khống chế 1s (hồi 6s, trong lúc hồi không cộng dồn)',V18(1)],
['Kiếm Khí Trường Tồn',25,7.5,'Kiếm khí dài bay xuyên màn hình, 65 ST phép; trúng thì bào 12 Mana/s của địch trong 4s',V18(2)],
['Thiên Long Bát Âm',40,11.5,'Gảy đàn phóng 8 luồng âm ba so le, mỗi luồng 32 ST phép',V18(3)],
['Dịch Cân Kinh',0,0,'Bị động: hiệu ứng xấu trên người bị hóa giải sau 0,3s, mỗi hiệu ứng đổi thành +25 HP và +15 Mana (hồi 1,5s)',V18(4)]);
PSN.push('Bất Diệt Thể','Dịch Cân Kinh');PSID.push(86,89);
const V19=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v19';return r};
SK.push(
['Thiên La Thủ',25,12,'6 giây: J thành chưởng khí bay xa 280px, 24 ST vật lý, hưởng Sức mạnh và Tốc đánh. Hồi chiêu tính sau khi hết',V19(0)],
['Quyền Tâm Kiếm',40,11.5,'Lơ lửng 0,8s tỏa kiếm quanh người: 6 nhịp 32 ST phép, nhịp cuối hất văng; né được đòn quét thấp',V19(1)],
['Sinh Tử Bộ',50,0,'1 lần/trận: hút máu để cân bằng hai bên, chuyển tối đa 350 HP. Máu bạn nhiều hơn thì bị hút ngược',V19(2)],
['Hoành Tảo Thiên Quân',25,7.5,'Quét thương quanh người 55 ST rồi chém sóng bán nguyệt 75 ST vật lý, xuyên nhẹ giáp',V19(3)],
['Tế Khí Pháp',0,0,'1 lần/trận: đốt hết Mana, mỗi 1 Mana hồi 3 HP (tối đa 450). Từ đó đến hết trận không hồi Mana',V19(4)]);
const V20=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v20';return r};
SK.push(
['Bất Động Minh Vương',0,0,'Bị động: đứng yên, không ra đòn 2s được 1 lớp lá chắn 30 ST, tối đa 3 lớp',V20(0)],
['Cửu U Châm',0,0,'1 lần/trận, 120s: +35% sức mạnh, +30% tốc đánh, +25% nhanh nhẹn, +12 HP/s, +10 Mana/s. Hết 120s mà trận chưa xong thì tự thua',V20(1)],
['Thiên Lôi Động',30,8.5,'Nhảy giáng xuống chỗ địch, sét quanh người 110 ST phép, tê liệt 2,5s: giảm 30% nhanh nhẹn và 25% tốc đánh',V20(2)],
['Cổ Thần Quyết',0,0,'Bị động: tổng ST đã chịu đạt 10 / 100 / 1000 / 5000 / 8000 thì tăng chỉ số vĩnh viễn trong trận',V20(3)],
['Đại Thiên Lục',0,0,'Bị động: hiệu ứng xấu bạn nhận bị chép sang địch với thời gian gấp đôi (phong ấn, khóa skill tối đa 3s)',V20(4)]);
PSN.push('Bất Động Minh Vương','Cổ Thần Quyết','Đại Thiên Lục');PSID.push(95,98,99);
const owns=(a,i)=>a.sl.includes(i)&&!lack(i,a.p0||a.p,a.tc).length;
// Cổ Thần Quyết: [mốc ST, tăng chỉ số theo thứ tự ST]
const COTHAN=[[10,{4:1,5:1}],[100,{4:2,5:2,6:2,0:1}],[1000,{0:2,3:3,4:3}],[5000,{0:5,3:5,4:2,7:2}],[8000,Object.fromEntries([...Array(10).keys()].map(i=>[i,10]))]];
function coThan(a){if(!owns(a,98))return;while(!end&&(a.ctl||0)<COTHAN.length&&(a.taken||0)>=COTHAN[a.ctl||0][0]){
  const up=COTHAN[a.ctl||0][1];a.ctl=(a.ctl||0)+1;const hp=(up[3]||0)*10,mp=(up[8]||0)*6;a.max+=hp;a.hp+=hp;a.mm+=mp;a.ctg=.6;say(a,'Cổ Thần mốc '+a.ctl,'#ffd35c');vfx(SK[98][4],a.x,385-a.y,.6,1,1.2)}}
// Đại Thiên Lục: chép hiệu ứng xấu vừa nhận sang đối thủ
const DEBUFF=['poison','bt','chill','shred','seal','hush','weak','curse','drain','para','slw','bld','aoc'];
function daiThien(a,o){const last=a.dtl||(a.dtl={});if(!owns(a,99)||end)return;let n=0;
 for(const k of DEBUFF){const v=a[k]||0;if(v>(last[k]||0)+.001){let t=2*v*ten(o);if(k=='seal'||k=='hush')t=Math.min(3,t);
     o[k]=Math.max(o[k]||0,t);if(k=='bt')o.burn=Math.max(o.burn,Math.min(3,a.burn*2));(o.dtl||(o.dtl={}))[k]=o[k];n++}
   last[k]=v}
 if(n){say(o,'Đại Thiên Lục ×2','#c58cff');vfx(SK[99][4],o.x,385-o.y,.45,o.f,1)}}
// cộng dồn sát thương cho Bất Diệt Thể; trả về true nếu vừa kích hoạt
function took(d,v){if(d.nk&&d.nk.length){const s=d.nk[d.nk.length-1];if((s.hp-=v)<=0){d.nk.pop();say({x:d.x,y:d.y+70},'Vỡ phi kiếm','#9df')}}if(d.suns>0){d.sunhit=(d.sunhit||0)+v;while(d.sunhit>=400&&d.suns>0){d.sunhit-=400;d.suns--;say({x:d.x,y:d.y+70},'Tắt 1 mặt trời','#ffb347')}}d.taken=(d.taken||0)+v;if(!d.sl.includes(86)||lack(86,d.p0||d.p,d.tc).length||d.bdcd>0||d.hp<=0)return false;
 d.bdsum=(d.bdsum||0)+v;if(d.bdsum<300)return false;
 d.bdsum=0;d.bdcd=6;d.bd=pv(d,1);d.inv=Math.max(d.inv,d.bd);d.st=0;d.push=0;say({x:d.x,y:d.y+45},'Bất Diệt!','#ffd35c');vfx(SK[86][4],d.x,375-d.y,.6,1,1.2);return true}
// Dịch Cân Kinh
function dichCan(a,o,dt){a.dcg-=dt;a.dcd-=dt;if(!a.sl.includes(89)||lack(89,a.p0||a.p,a.tc).length||end||a.hp<=0)return;
 const on={poison:a.poison>0,burn:a.burn>0,chill:a.chill>0,shred:a.shred>0,seal:a.seal>0,hush:a.hush>0,weak:a.weak>0,curse:a.curse>0,drain:a.drain>0,para:a.para>0,slw:a.slw>0,bld:a.bld>0,aoc:a.aoc>0,marks:o.marks>0},age=a.dcage||(a.dcage={}),ripe=[];
 for(const k in on){age[k]=on[k]?(age[k]||0)+dt:0;if(age[k]>=.3)ripe.push(k)}
 if(!ripe.length||a.dcd>0)return;
 for(const k of ripe){age[k]=0;if(k=='marks')o.marks=0;else{a[k]=0;if(k=='burn')a.tick=0}}
 const h=Math.round(pv(a,25)*ripe.length),m=Math.round(pv(a,15)*ripe.length);a.hp=Math.min(a.max,a.hp+h);a.mp=Math.min(a.mm,a.mp+m);a.dcd=1.5;a.dcg=.6;
 say(a,'Hóa giải +'+h+' HP +'+m+' MP','#9f9');vfx(SK[89][4],a.x,385-a.y,.6,1,1.1)}
// hệ số thời gian hiệu ứng xấu còn lại sau Nguyên Thần Pháp
const ten=a=>a.sl.includes(81)&&!lack(81,a.p0||a.p,a.tc).length?1-pv(a,.3):1;

const V21=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v21';return r};
SK.push(
['Ách Nạn Độc Thể',0,0,'Bị động: mỗi 5s tỏa sương độc quanh mình (bán kính 100) trong 2,5s. Địch đứng trong sương mất 10 HP mỗi 0,5s và giảm 15% Giáp, Kháng',V21(0)],
['Huyết Ma Kinh',0,0,'Bị động: mỗi 10% máu đã mất, J dài thêm 8%. Dưới 20% máu, J thành huyết trảm tầm 200',V21(1)],
['Độc Tôn Công',0,0,'Bị động: Sức mạnh, Tốc đánh, Nhanh nhẹn, Giáp, hai Kháng, Kháng hiệu ứng về 0, cứ 4s +3 (tối đa 18 ở giây 24). Giây 28 lặp lại',V21(2)],
['Âm Dương Chưởng',35,9.5,'Lao tới đánh chưởng trắng 60 ST phép, chưởng đen 60 ST ập từ sau lưng địch. Trúng cả hai: tổng 300 ST và choáng 1s',V21(3)],
['Thăng Tiên Ý',50,0,'1 lần/trận, chỉ khi dưới 100 HP: 15s hóa tiên, hồi 500 HP, +2 mọi chỉ số, J xa hơn và đòn thứ 3 phóng kiếm khí, lướt thành dịch chuyển, cúi có giáp 60, nhảy cao và lơ lửng (giữ W)',V21(4)]);
PSN.push('Ách Nạn Độc Thể','Huyết Ma Kinh','Độc Tôn Công');PSID.push(100,101,102);

const V22=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v22';return r};
SK.push(
['Đạo Tâm Chủng Ma',0,0,'Bị động: đánh trúng gắn ấn (10s, làm mới khi trúng tiếp). Mỗi 5s ấn đốt 15 MP địch, bạn hồi 15 MP và 25 HP',V22(0)],
['Thần Chiếu Ngọc Sách',0,0,'Bị động: +5 tư chất trong trận (tối đa 10), Kháng Phép và Kháng hiệu ứng +20%',V22(1)],
['Pháp Thiên Tượng Địa',50,18,'Gọi Pháp Tướng 8s tự đuổi đánh, mỗi đòn 35 ST vật lý. Địch đánh đủ 200 ST thì tan',V22(2)],
['Ngũ Lôi Quyết',30,8.5,'5 tia sét đuổi theo địch, cách nhau 0,25s, mỗi tia 35 ST phép và khựng 0,15s. Di chuyển liên tục để né',(()=>{const r=[510,170,220,110,770,110,770];r.im='v22';return r})()],
['Trảm Thiên',45,14,'Chém tới 140 ST vật lý, để lại vết nứt 6s: đứng gần chịu 25 ST chuẩn mỗi 0,5s và chậm 25%',V22(4)]);
PSN.push('Đạo Tâm Chủng Ma','Thần Chiếu Ngọc Sách');PSID.push(105,106);

const V24=row=>{const r=[row*170,170,260,130,390,650,910];r.im='v24';return r};
SK.push(
['Bát Nạn Ma Công',0,0,'Bị động: mỗi 10s một chỉ số bị ép về 0 (trừ Máu), đủ 8 ở giây 80. Sống tới giây 100 thì Giác Ngộ: lấy lại chỉ số, mỗi lần trúng đòn +2 Giáp và hai Kháng (tối đa +30)',V24(0)],
['Nhu Thuật',0,0,'Bị động: Parry thành công hất đối thủ ở gần lùi khoảng 220px',V24(1)],
['Hắc Lang Quyền',35,12,'Hóa sói 1,2 đến 2,6s theo Tốc đánh và Nhanh nhẹn: không thể bị đánh, bám địch, mỗi 0,3s đánh 18 ST vật lý',V24(2)],
['Thần Niệm Hóa Thiên',50,18,'Lĩnh vực bán kính 320 trong 6s: khi đứng trong đó, đòn J và skill của bạn không Parry được',V24(3)],
['Linh Áp',0,0,'Bị động: khi địch thua bạn từ 3 chỉ số, địch giảm 12% tốc chạy, 10% Tốc đánh và 10% ST',V24(4)]);
PSN.push('Bát Nạn Ma Công','Nhu Thuật','Linh Áp');PSID.push(110,111,114);

const V25=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v25';return r};
SK.push(
['Kình Thiên Kiếm',45,14,'Cự kiếm giáng xuống chỗ địch đang đứng: 240 ST (nửa hưởng Sức mạnh, tính Kháng phép), không đỡ được, hất tung, chậm 40% trong 2,5s. Rìa kiếm 60 ST. Chạy khỏi vòng vàng để né',V25(0)],
['Hung Thần Ác Trảo',25,11,'8 giây: J thành chuỗi 5 đòn trảo (26, 26, 40 hất tại chỗ, 45 đập xuống, 55 chém X). Đòn X gây chảy máu 12 HP/s trong 4s và ấn khiến địch chịu thêm 25% ST trong 5s. Hồi chiêu tính sau khi hết',V25(1)],
['Bách Hoa Điêu Linh',40,13.5,'Luồng hoa bay nhanh: 80 + 1,2 × Mana hiện có của địch, trúng thì đốt sạch Mana địch',V25(2)],
['Niết Bàn Chỉ',15,6,'Giữ phím tối đa 4s: mỗi giây tốn 18 Mana, hồi 45 HP (tối đa 180). Trúng đòn là ngắt. Hồi chiêu tính sau khi ngừng',V25(3)],
['Thập Nhật Phần Thiên',0,0,'Giữ phím: mỗi 0,5s hiến vĩnh viễn 10% Mana tối đa đổi 1 mặt trời (tổng tối đa 10 lần hiến). Mỗi mặt trời đốt địch toàn sân 3 ST/s, thêm một mặt trời thì tất cả mạnh thêm 8%. Cứ chịu 400 ST thì tắt 1 mặt trời, không hoàn Mana',V25(4)]);
// Thập Nhật: tổng ST mỗi giây của n mặt trời
const sunDps=(a,n)=>n?pv(a,3)*n*(1+.08*(n-1)):0;
// sát thương trực tiếp theo thời gian (chảy máu, mặt trời)
function dot(o,d,v,c){if(d.inv>0||end||d.hp<=0)return;v=Math.max(1,Math.round(v*(d.aoc>0?1.25:1)));d.hp=Math.max(0,d.hp-v);say(d,v,c);took(d,v);if(!d.hp&&!phoenix(d,o)){end=1;d.st=99;S.ko();setTimeout(()=>over(d==E),1500)}}

const V26=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v26';return r};
SK.push(['Tử Vi Chân Quyết',50,15,'Hư ảnh Tử Vi chém 3 nhát quét toàn sân, mỗi nhát 90 ST phép. Địch dưới 20 điểm Kháng hiệu ứng: mỗi điểm thiếu +5% ST (tối đa gấp đôi). Đỡ (K) được; bị ngắt thì mất các nhát còn lại',V26(0)]);

SK.push(
['Hình Thiên Biến',0,0,'Bị động, 1 lần/trận: trúng đòn chí tử thì khóa 1 HP trong 20s, không chết và không hồi máu được; hồi Mana và hồi chiêu nhanh 2,5 lần. Hết 20s có thể bị hạ',V26(1)],
['Đạo Tiên Thể',0,0,'Bị động: hồi Mana tăng 40% và thêm 5 Mana/s',V26(2)],
['Ngự Kiếm Thuật',25,2,'Gọi 1 phi kiếm (tối đa 7), tự đâm địch ở gần 30 ST phép. Mỗi kiếm tốn 4 Mana/s, có 120 HP (bạn trúng đòn thì kiếm chịu cùng). Cần hồi Mana từ 12/s: 23 điểm Mana, hoặc Đạo Tiên Thể và 9 điểm',V26(3)],
['Thiên Thủ',35,10,'8 bàn tay ảo lao tới từ nhiều phía, mỗi tay 28 ST (nửa hưởng Sức mạnh, tính Kháng phép), gây khựng. Chạy nhanh khỏi chỗ bị nhắm thì né được',V26(4)]);
PSN.push('Hình Thiên Biến','Đạo Tiên Thể');PSID.push(121,122);
// Mana hồi mỗi giây
const mreg=a=>{const dt2=owns(a,122);return((3+a.p[8]*.4)*(a.sl.includes(56)?1+pv(a,.15):1)*(dt2?1.4:1)+(dt2?5:0))*(a.htb>0?2.5:1)};

const V27=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v27';return r};
SK.push(
['Luân Hồi Quyết',0,0,'Bị động: máu xuống dưới 1000 rồi hồi lại trên 1000 thì được 1 Ấn (tối đa 6). Mỗi Ấn: +2 mọi chỉ số, hồi chiêu nhanh thêm 6%, +4 điểm Kháng hiệu ứng (khoảng 5%)',V27(0)],
['Hoàng Tuyền Dẫn',30,10,'Mở cổng sau lưng địch 2,5s, hút lùi địch vào cổng, mỗi 0,5s gây 20 ST phép khi ở gần',V27(1)],
['Thốn Quyền',0,0,'Bị động: Parry thành công thì trong 2s, đòn vật lý trúng kế tiếp bỏ qua toàn bộ Giáp và Kháng vật lý',V27(2)],
['Dưỡng Khí Thuật',0,0,'Bị động: mỗi 1s không ra đòn tích +15 ST (không giới hạn), xả vào đòn trúng đầu tiên. Một đòn vẫn tối đa 40% máu địch',V27(3)],
['Hồng Trần Kiếp',50,0,'1 lần/trận: huyết quang xuyên thẳng 120 ST phép (né bằng nhảy). Trúng: chỉ số địch giảm 20% mỗi giây, về 0 trong 12s rồi hồi lại',V27(4)]);
PSN.push('Luân Hồi Quyết','Thốn Quyền','Dưỡng Khí Thuật');PSID.push(125,127,128);

const V28=row=>{const r=[row*170,170,220,110,330,550,770];r.im='v28';return r};
SK.push(
['La Sinh Môn',25,11,'Dựng cửa quỷ trước mặt 4,5s (250 HP): chặn địch đi qua (nhảy cao thì vượt được), đỡ đòn vật lý và đạn từ phía trước. Mọc trúng địch: 45 ST',V28(0)],
['Mộng Kiếm Ca',35,10.5,'3 hư ảnh kiếm lần lượt đâm vào chỗ địch đứng, mỗi nhát 55 ST vật lý, khựng 0,4s, nhát cuối phá đỡ. Lướt ra xa để né',V28(1)],
['Ngũ Cầm Quyền',0,0,'Bị động: J thành Hổ trảo 45, nhảy + J thành Hạc cước 42, ngồi + J thành Hùng chưởng 48, Parry xong Linh Hầu bắn tên 38, lướt trúng địch là Linh Lộc húc 35 (hồi 2s)',V28(2)],
['Thiên Nhãn Thông',0,0,'Bị động: hiện toàn bộ skill đối thủ đang mang dưới thanh máu của họ',V28(3)],
['Phong Thiên Thủ',0,0,'Bị động: khung Parry dài hơn 35%. Parry thành công thì địch bị phong 1,5s, chỉ đi lại và đỡ được (6s mới phong lại được)',V28(4)]);
PSN.push('Ngũ Cầm Quyền','Thiên Nhãn Thông','Phong Thiên Thủ');PSID.push(132,133,134);
