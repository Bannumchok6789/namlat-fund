function pages(data,part){const t=[["สัญญากู้เงินกองทุนหมู่บ้านและชุมชนเมือง","เลขที่สัญญา {{contract_no}}","เขียนที่ กองทุนหมู่บ้านน้ำลัด","{{contract_date}}","ข้าพเจ้า {{borrower_name}} อายุ {{borrower_name_age}} ปี บ้านเลขที่ {{borrower_name_house}} หมู่ที่ 6 ถนน นครไทย ชาติตระการ บ.น้ำลัด ตำบลบ้านพร้าว อำเภอนครไทย จังหวัดพิษณุโลก รหัสไปรษณีย์ 65120","เลขบัตรประชาชน {{citizen_id}}","ซึ่งต่อไปนี้เรียกว่า “ผู้กู้” ขอทำหนังสือฉบับนี้ไว้ให้แก่กองทุนหมู่บ้าน  บ้านน้ำลัด  หมู่ที่   6","ข้อ 1. ผู้กู้ได้รับเงินจากผู้ให้กู้ เป็นเงินจำนวน {{loan_amount}} บาท ({{amount_text}}) และผู้กู้ได้รับเงินจำนวนดังกล่าวไปถูกต้องครบถ้วนเรียบร้อยแล้วในวันที่ทำสัญญานี้","ข้อ 2. ผู้กู้ยินยอมเสียดอกเบี้ยให้ผู้ให้กู้ตามที่ผู้ให้กู้ประกาศกำหนด ร้อยละ {{interest_rate}} ต่อปี","ข้อ 3. ผู้กู้ยินยอมชำระต้นเงินกู้และดอกเบี้ยเงินกู้เป็นงวดรายปี กำหนดระยะเวลาการชำระหนี้เงินกู้และดอกเบี้ยให้แก่ผู้ให้กู้ โดยเริ่มชำระต้นเงินกู้และดอกเบี้ยเงินกู้ตั้งแต่วันที่ {{start_date}} เป็นต้นไป จะชำระหนี้เงินกู้ดังกล่าวให้หมดสิ้นภายในวันที่ {{due_date}}","ข้อ 4. ถ้าผู้กู้ผิดนัดไม่ชำระเงินกู้และดอกเบี้ยตามงวดชำระภายในกำหนด 1 วัน นับแต่วันที่ครบกำหนดงวดชำระ ผู้กู้ยินยอมให้คิดดอกเบี้ยผิดนัดเพิ่มอีกในอัตราร้อยละ 0.5 ต่อเดือนของยอดเงินกู้ที่ค้างชำระจนกว่าจะชำระหมดสิ้น","ข้อ 5. กรณีที่ผู้กู้ไม่ปฏิบัติตามสัญญาหรือปฏิบัติผิดสัญญาข้อหนึ่งข้อใด ให้ถือว่าผู้กู้ผิดนัดทั้งหมดและให้ผู้ให้กู้มีสิทธิเรียกร้องให้ผู้กู้ชำระเงินกู้คืนทันทีและยินยอมชดใช้ค่าเสียหายที่ผู้ให้กู้พึงได้รับอันเนื่องมาจากการผิดสัญญาจนเต็มจำนวนทุกประการ","ลงชื่อ .................................. ผู้กู้\n( {{borrower_name}} )","ลงชื่อ .................................. คู่สมรส\n( .................................. )","ลงชื่อ .................................. พยาน\n( .................................. )","ลงชื่อ .................................. พยาน\n( .................................. )"],["สัญญาค้ำประกัน","เขียนที่ กองทุนหมู่บ้านน้ำลัด","{{contract_date}}","ข้าพเจ้า {{guarantor_1}} อายุ {{guarantor_1_age}} ปี บ้านเลขที่ {{guarantor_1_house}} หมู่ที่ 6 ถนน นครไทย ชาติตระการ บ.น้ำลัด ตำบลบ้านพร้าว อำเภอนครไทย จังหวัดพิษณุโลก รหัสไปรษณีย์ 65120","ข้าพเจ้า {{guarantor_2}} อายุ {{guarantor_2_age}} ปี บ้านเลขที่ {{guarantor_2_house}} หมู่ที่ 6 ถนน นครไทย ชาติตระการ บ.น้ำลัด ตำบลบ้านพร้าว อำเภอนครไทย จังหวัดพิษณุโลก รหัสไปรษณีย์ 65120","จำนวนเงิน {{loan_amount}} บาท ({{amount_text}})","กำหนดชำระเสร็จสิ้นภายในวันที่ {{due_date}} ข้าพเจ้าทราบข้อผูกพันในหนังสือสัญญาดังกล่าว ข้าพเจ้ายินยอมค้ำประกันการปฏิบัติตามข้อผูกพันดังกล่าวทุกประการเสมือนหนึ่งเป็นลูกหนี้ร่วม","ข้อ 2. เมื่อปรากฏว่า ผู้กู้ไม่ชำระหนี้ซึ่งข้าพเจ้าค้ำประกันไว้นี้ให้แก่กองทุนหมู่บ้านตามข้อผูกพันไม่ว่าเพราะเหตุใด ข้าพเจ้ายินยอมรับผิดชอบชำระหนี้คืนให้แก่กองทุนหมู่บ้านฯ ทั้งเงินต้น ดอกเบี้ย และค่าปรับ โดยกองทุนหมู่บ้านจะเรียกจากผู้ค้ำประกันคนใดคนหนึ่งหรือหลายคนในบรรดาผู้ค้ำประกันร่วมโดยสิ้นเชิงหรือบางส่วนก็ตามแต่กองทุนหมู่บ้านจะเรียก","ข้อ 3. กรณีที่กองทุนหมู่บ้านยอมผ่อนเวลาให้ผู้กู้ ข้าพเจ้าเป็นอันตกลงด้วยในการผ่อนเวลาทุกคราว จึงไม่เป็นเหตุให้ข้าพเจ้าหลุดพ้นจากความรับผิดในการค้ำประกันตามหนังสือนี้","ข้อ 4. แม้ในกรณีที่ผู้กู้ถึงแก่ความตายไปจนเกินอายุความแล้ว ข้าพเจ้ายังคงรับผิดชอบชำระหนี้ของผู้กู้ให้แก่กองทุนหมู่บ้านตามหนังสือค้ำประกันนี้ทุกประการ โดยข้าพเจ้าสละสิทธิไม่ยกข้อต่อสู้ทางทายาทผู้รับมรดกในเรื่องอายุความขึ้นต่อสู้กองทุนหมู่บ้านแต่อย่างใด","ข้าพเจ้าเข้าใจข้อความในหนังสือค้ำประกันนี้โดยตลอดแล้ว จึงลงลายมือชื่อไว้เป็นสำคัญต่อหน้าพยาน ณ วัน เดือน ปี ที่ระบุไว้ข้างต้น","ลงชื่อ .................................. ผู้ค้ำประกัน\n( {{guarantor_1}} )","ลงชื่อ .................................. ผู้ค้ำประกัน\n( {{guarantor_2}} )","ลงชื่อ .................................. คู่สมรส\n( .................................. )","ลงชื่อ .................................. คู่สมรส\n( .................................. )","ลงชื่อ .................................. พยาน\n( .................................. )","ลงชื่อ .................................. พยาน\n( .................................. )"]]
;
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
const val=k=>data[k]?'<b>'+safe(data[k])+'</b>':'<u style="width:'+(/age|house|_no/.test(k)?9:/name|guarantor|amount_text/.test(k)?50:k==='loan_amount'?24:36)+'mm"></u>';
const fill=s=>safe(s).replace(/\{\{(\w+)\}\}/g,(_,k)=>val(k));
function date(k,extra){let w=data[k].replace(/เดือน|พ\.ศ\.|วันที่/g,' ').trim().split(/\s+/);if(data[k]&&w.length!==3)return '<div>'+val(k)+' '+extra+'</div>';return '<div class=date>'+['วันที่',0,'เดือน',1,'พ.ศ.',2,extra].map(x=>'<div>'+(typeof x==='number'?(w[x]?'<b>'+safe(w[x])+'</b>':'<u style="width:85%"></u>'):x)+'</div>').join('')+'</div>'}
return [0,1].map(i=>{const a=t[i];
const selected=data.choices[i],group=data.group;
function info(idx){
 const p=group[idx]||[],vals=[p[7],p[8]||p[1],p[9],age_(p[10],data.start)??'',p[10]?data.date(p[10]):'',p[5],p[11],p[12],p[13],p[14],p[15],p[2],p[16]];
 const labels=['','','','อายุ ','เกิดวันที่ ','บ้านเลขที่ ','หมู่ที่ ','ตำบล','อำเภอ','จังหวัด','รหัสไปรษณีย์ ','เลขบัตรประชาชน ','โทร. '];
 const name=[0,1,2].filter(k=>selected.includes(k)).map(k=>vals[k]).filter(Boolean).join(' ')
 const items=keys=>keys.filter(k=>selected.includes(k)&&(k!==12||vals[k])).map(k=>'<span>'+labels[k]+'<b>'+safe(vals[k]||'…')+'</b>'+(k===3?' ปี':'')+'</span>').join('')
 const second=items([9,10,4,11,12])
 return '<div class=profile><div class=identity><span class=who>ข้าพเจ้า '+(name?'<b>'+safe(name)+'</b>':'')+'</span>'+items([3,5,6,7,8])+'</div>'+(second?'<div class=identity>'+second+'</div>':'')+'</div>'
}
let b=a.map(fill),j=i?1:2;
let out='<article class='+ (i?'guarantee':'loan') +'><h2>'+b[0]+'</h2><header><div>'+(i?'อ้างอิงสัญญากู้เลขที่ '+val('contract_no'):b[1])+'</div><div></div><div>'+b[j]+'</div><div>วันที่ '+b[j+1]+'</div></header><div class=lead></div>'+(i?'<div>ผู้กู้　'+val('borrower_name')+'</div>':'');
if(i){
 const spaced=k=>!data[k]?'<span class=when>......... / ......................... / ............</span>':'<b class=when>'+safe(data[k]||'…').replace(/ /g,'　')+'</b>';
 out='<article class=guarantee><h2>'+b[0]+'</h2><div class=place>เขียนที่　กองทุนหมู่บ้านน้ำลัด</div><div class=day>วันที่ '+spaced('signed')+'</div>'+
 [1,2].map(who=>{
 const person=group[who]||[],bold=x=>'<b>'+safe(x??'…')+'</b>';
 const item=(k,l,v,z='')=>selected.includes(k)&&(k!==12||v)?'<span>'+l+' '+bold(v)+' '+z+'</span>':'';
 const name=[person[7],person[8]||person[1],person[9]].map((x,k)=>selected.includes(k)?x:'').filter(Boolean).join(' ');
 return  '<div class=surety><div class=identity><span>ผู้ค้ำประกันคนที่ '+who+'</span><span class=who>ข้าพเจ้า '+bold(name)+'</span>'+item(3,'อายุ',age_(person[10],data.start),'ปี')+item(5,'บ้านเลขที่',person[5])+item(6,'หมู่',person[11])+item(7,'ต.',person[12])+item(8,'อ.',person[13])+'</div>'+
 '<div class=identity>'+item(9,'จังหวัด',person[14])+item(10,'รหัสไปรษณีย์',person[15])+item(4,'เกิดวันที่',person[10]?data.date(person[10]):'…')+item(11,'เลขบัตรประชาชน',person[2])+item(12,'โทร.',person[16])+'</div></div>'}).join('')+
 '<p class=firstClause>ข้อ 1. ตามที่ '+val('borrower_name')+' ได้ทำสัญญากู้เงินกับกองทุนหมู่บ้านน้ำลัด <span class=when>ลงวันที่ '+(data.contract_date?val('contract_date'):'...... / ................. / ........')+'</span></p>'+
 '<div style="text-align:left;word-spacing:normal;break-before:avoid">จำนวนเงิน&nbsp;'+val('loan_amount')+'&nbsp;บาท ('+val('amount_text')+')</div>'+
 '<div>กำหนดชำระเสร็จสิ้นภายในวันที่　'+spaced('due_date')+'　'+b[6].slice(b[6].indexOf('ข้าพเจ้าทราบ'))+'</div>';
}
for(let h=i?7:j+2;h<(i?11:12);h++){
let x=b[h],raw=a[h];
if(!i&&data.original&&h===7){
 out+='<p>ข้อ 1. เงินต้นคงเหลือยกมาจากปีก่อน '+val('loan_amount')+' บาท ('+val('amount_text')+')<br>จากเงินกู้เริ่มต้น '+val('original')+' บาท ('+val('original_text')+')</p><p>ข้อ 2. ดอกเบี้ยเท่ากับปีแรก เป็นเงิน '+val('interest')+' บาทต่อปี</p>';continue
}
if(!i&&data.original&&h===8)continue;
if(!i&&h===9){
 out+='<p>ข้อ 3. ระยะเวลาตั้งแต่วันที่ '+val('start_date')+' ถึงวันที่ '+val('due_date')+' ผู้กู้ชำระปีละครั้งภายในวันครบกำหนด โดยชำระ'+(data.bank==='gsb'?'เงินต้นคงเหลือทั้งหมดพร้อมดอกเบี้ย':'เงินต้นร้อยละ 10 ของเงินต้นแรกกู้ แต่ไม่เกินเงินต้นคงเหลือ พร้อมดอกเบี้ยจำนวนเท่ากับปีแรก')+'</p>';continue
}
if(raw.startsWith('ข้าพเจ้า {{')&&raw.includes('ถนน')){
out+=info(i?h-2:0);
}else if(!i&&h===5){continue
}else if(!i&&h===7){let [first,last]=x.split(' และผู้กู้ได้รับ');out+='<p>'+first+'</p>'+(last?'<div>และผู้กู้ได้รับ'+last+'</div>':'')}
else if(!i&&h===5||i&&h===5)out+='<div>'+x.replace('<b>','　　<b>')+'</div>';
else if(!i&&h===6||i&&h===6)out+='<div>'+x+'</div>';
else out+='<p>'+x+'</p>'
}
if(selected.includes(13)||selected.includes(14)||selected.includes(15))out+='<div>'+[13,14,15].filter(k=>selected.includes(k)).map(k=>['อัตราดอกเบี้ย ','ดอกเบี้ย ','ยอดชำระงวดนี้ '][k-13]+'<b>'+safe([data.interest_rate+'% ต่อปี',data.interest+' บาท',data.total+' บาท'][k-13])+'</b>').join('　')+'</div>';
return out+'<div class=spacer></div><section>'+a.slice(i?11:12).map(s=>{let [line,caption='']=s.split('\n'),[left,right]=line.split(/\.{3,}/);return '<div class=sign><div>'+safe(left)+'</div><span></span><div>'+safe(right||'')+'</div><div class=under>(<div>'+fill(caption.replace(/[().]/g,'').trim())+'</div>)</div></div>'}).join('')+'</section></article>'}).filter((_,i)=>!part||part===i+1).join('')}
function words(n){
 if(!Number.isInteger(n)){
 const cents=Math.round(n*100),a=Math.floor(cents/100),b=cents%100;
 return (a?words(a).replace('ถ้วน',''):'')+(b?words(b).replace('บาทถ้วน','สตางค์'):'ถ้วน')
 }
 if(n===1000000)return "หนึ่งล้านบาทถ้วน";let s=String(n),u=['','สิบ','ร้อย','พัน','หมื่น','แสน'];return [...s].map((x,i)=>{let j=s.length-i-1;return +x===0?'':(j===1&&x==1?'':j===1&&x==2?'ยี่':!j&&x==1&&i?'เอ็ด':'ศูนย์ หนึ่ง สอง สาม สี่ ห้า หก เจ็ด แปด เก้า'.split(' ')[x])+u[j]}).join('')+'บาทถ้วน'}
const paperCSS=`.profile{white-space:pre-wrap;text-wrap:pretty}.profile b{white-space:nowrap}article{font:15pt/1.28 "TH SarabunPSK",Arial,sans-serif;color:#10141b;padding:25mm 20mm 20mm 30mm;min-height:296mm;display:flex;flex-direction:column}h2{font-size:18pt;margin:0;text-align:center}p{margin:0;text-indent:18mm}header,.person,.date,.sign{display:grid;align-items:baseline}header{grid-template-columns:52% 21% auto}header div:last-child{grid-column:1/-1;text-align:center;transform:translateX(-5mm)}.person{grid-template-columns:10% 34% 8% 7% 9% 13% 7% 12%}.address{word-spacing:2mm}.date{padding-left:10mm;grid-template-columns:7% 9% 10% 13% 9% 9% auto}.lead{margin-top:4mm}section,article.loan section{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:5mm 10mm;white-space:normal;font-size:15pt;padding:0 2mm 0 6mm}article.loan section{margin-left:54%;grid-template-columns:1fr;padding:0}section{margin-top:0}.spacer{flex:1;min-height:9mm;max-height:36mm}.sign{grid-template-columns:9mm 1fr 16mm;text-align:left}.sign span{border-bottom:.7pt dotted #555;margin-right:1mm}.under{grid-column:2;display:flex;justify-content:space-between;margin-right:1mm}b{font-weight:700}u{display:inline-block;border-bottom:.7pt dotted #666;height:1.15em;text-decoration:none;vertical-align:baseline}article.loan .spacer{max-height:17mm}
.guarantee h2{border:0;margin:0;padding:0}.guarantee .place{text-align:right;margin-right:7mm}.guarantee .day{text-align:center;margin:1mm 0 5mm}.when{white-space:nowrap}.identity{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:0 4mm;line-height:1.16}.surety{margin-bottom:2mm}.surety .identity:first-child{column-gap:2.5mm}.identity .who{min-width:0;white-space:normal}.identity span{white-space:nowrap}.guarantee p{text-indent:15mm}.guarantee section{padding:0;gap:8mm 10mm}.guarantee .spacer{max-height:23mm}@page{size:A4;margin:0}@media print{article{padding:25mm 20mm 20mm 30mm;margin:0;width:210mm}main{width:210mm}}@media screen{article{width:210mm;max-width:none}}
.sign{grid-template-columns:9mm 1fr 21mm;white-space:nowrap}.address{word-spacing:1mm}.date{grid-template-columns:7% 7% 9% 12% 7% 8% auto;font-size:15pt}u{border-bottom:.5pt solid #777}.sign span{border-bottom:1.15pt dotted #333}article{line-height:1.28}section,article.loan section{row-gap:6mm}article.loan .spacer{max-height:21mm}
article p{text-wrap:pretty}article.loan p:nth-of-type(4){letter-spacing:-.012em}header b{margin-left:2mm}.address{word-spacing:0}
*{box-sizing:border-box}body{margin:0;background:#e3e9ec}article{background:white;position:relative;margin:0 auto;overflow-wrap:anywhere}article+article{break-before:page}h2{font-size:18pt;padding-bottom:3mm;border-bottom:1pt solid #253440;margin-bottom:3mm}header{grid-template-columns:50% 15% auto}.under{white-space:normal;text-align:center}.sign{grid-template-columns:10mm 1fr 22mm}.draft:after{content:"ฉบับร่าง • สำหรับตรวจสอบ";position:absolute;bottom:20mm;left:30mm;font-size:10pt;color:#963e1c}
.surety .identity{align-items:baseline;line-height:1.16;column-gap:2.5mm;justify-content:flex-start}
.surety .identity:first-child{column-gap:1.5mm}
.surety .identity .who{min-width:0;white-space:normal}
.guarantee .firstClause{text-indent:6mm;text-wrap:wrap}.surety{margin-bottom:1.4mm}.surety+p{margin-top:1.6mm}
.guarantee .identity>span{flex:0 0 auto;max-width:100%;white-space:normal;overflow-wrap:anywhere}
.guarantee .identity{flex-wrap:wrap}
.guarantee .under{min-width:0}
.guarantee .under>div{min-width:0;overflow-wrap:anywhere}
.guarantee section{grid-template-columns:repeat(2,minmax(0,1fr))}
.guarantee .sign{grid-template-columns:10mm minmax(0,1fr) 22mm}
.guarantee .when{display:inline-block;white-space:nowrap;text-indent:0}
.guarantee.compact{line-height:1.16}
.guarantee.compact .spacer{min-height:4mm}
.guarantee.compact section{row-gap:4mm}
@media screen{article+article{margin-top:14px}}@media print{body{background:white}}
`;
titles.push('สัญญาและค้ำประกัน');
paths.push('M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h6');
function contracts(){
 const host=$('hero'),a=rows(),yearData=year();
 host.innerHTML=`<article><div class=row><select id=borrow aria-label="ผู้กู้"></select><select id=part aria-label="เอกสาร"><option value=0>เอกสารทั้งชุด</option><option value=1>สัญญากู้เงิน</option><option value=2>สัญญาค้ำทั้งสองคน</option></select><button type=button class=go id=paperPrint disabled>พิมพ์ / บันทึก PDF</button></div>
 <div id=paperDates class=row><label>วันที่ลงนามค้ำประกัน<input id=signedOn type=date></label><label>วันที่กู้<input id=loanOn type=date></label><label>วันครบกำหนด<input id=endOn type=date></label><small>วันที่ในหน้านี้ใช้เฉพาะตอนพิมพ์ เว้นว่างเพื่อเขียนมือ</small></div>
 <div id=fields class=row></div><small>เลือกข้อมูลที่แสดงแยกตามเอกสาร • ชื่อในช่องลงนามและเงื่อนไขหลักคงไว้ตามสัญญา</small>
 <div id=choose></div><p id=check role=status></p><small>ก่อนลงนาม ควรให้ผู้เชี่ยวชาญตรวจข้อกำหนดเรื่องดอกเบี้ยผิดนัด ลูกหนี้ร่วม และการผ่อนเวลา</small></article>
 <div style="margin-top:16px;overflow:auto;background:#e3e9ec;padding:12px"><iframe id=paper title="ตัวอย่างเอกสาร A4" style="display:block;width:210mm;border:none;margin:auto;height:297mm"></iframe></div>`;
 const pick=$('borrow'),frame=$('paper'),print=$('paperPrint'),fields=$('fields');
 pick.innerHTML=a.map((r,i)=>'<option value="'+i+'">'+esc(r.n)+' · '+nameOf(r.id)+'</option>').join('');
 if(!a.length){$('check').textContent='ยังไม่มีรายการเงินกู้ในปีนี้';frame.hidden=true;return}
 const labels=['คำนำหน้า','ชื่อ','นามสกุล','อายุวันกู้','วันเกิด','บ้านเลขที่','หมู่','ตำบล','อำเภอ','จังหวัด','รหัสไปรษณีย์','เลขประชาชน','โทรศัพท์ (ถ้ามี)','สรุปอัตรา','ดอกเบี้ยเป็นบาท','ยอดรวม'];
 $('choose').innerHTML=['ข้อมูลผู้กู้ในสัญญากู้','ข้อมูลผู้ค้ำในสัญญาค้ำ'].map((title,j)=>'<details><summary style="cursor:pointer">'+title+'</summary><div class=row>'+labels.map((l,k)=>'<label><input type=checkbox value="'+k+'" '+((j?[4,13,14,15]:[4,12,13,14,15]).includes(k)?'':'checked')+'>'+l+'</label>').join('')+'</div></details>').join('');
 $('choose').onchange=preview;
 thaiDates($('paperDates'));
 function select(){
 const t=a[pick.value].terms||{},start=t.start||yearData.s,end=t.end||yearData.e;
 $('loanOn').value=$('signedOn').value=iso_(start)?start:'';
 $('endOn').value=iso_(end)?end:'';
 $('loanOn').disabled=iso_(start);$('endOn').disabled=iso_(end);
 for(const id of ['signedOn','loanOn','endOn'])$(id).syncThai();
 $('signedOn').dataset.follow='yes';preview()
}
$('paperDates').oninput=ev=>{
 if(ev.target.id==='signedOn')$('signedOn').dataset.follow='no';
 if(ev.target.id==='loanOn'&&$('signedOn').dataset.follow==='yes'){$('signedOn').value=ev.target.value;$('signedOn').syncThai()}
 preview()
};
 let revision=0;
 function preview(){
  const current=++revision;
  const r=a[pick.value],t=r.terms||{},s=$('loanOn').value,e=$('endOn').value,v=r.v;
 $('signedOn').parentElement.hidden=$('part').value==='1';
  const date=x=>iso_(x)?new Date(x+'T12:00').toLocaleDateString('th-TH',{dateStyle:'long'}):'';
  const group=(t.profiles||[r.id,r.g[0],r.g[1]].map(id=>(legacy(r)&&year().people?.[id])||member(id)||[])).map(p=>addressFor_(db,p));
  const choices=Array.from($('choose').children,el=>Array.from(el.querySelectorAll('input:checked'),x=>+x.value));
  const data={signed:date($('signedOn').value),bank,group,choices,date,start:s,contract_no:r.n+" / "+Y+" • "+bankName(),contract_date:date(s),start_date:date(s),due_date:date(e),interest_rate:String(t.rate??9),loan_amount:money(v),amount_text:words(v),borrower_name:group[0][1],guarantor_1:group[1][1],guarantor_2:group[2][1],interest:money(interest_(r)),total:money(principal_(r,payKind())+interest_(r))};
  fields.textContent=(date(s)||'ยังไม่ตั้งวันที่')+' – '+date(e)+' • '+data.interest_rate+'% ต่อปี • ดอกเบี้ย '+data.interest+' บาท';
  const issues=[];
  if(!iso_(s)||!iso_(e))issues.push('ขาดวันกู้หรือวันครบกำหนด');
  group.forEach((p,n)=>{
   if((n&&$('part').value==='1')||(!n&&$('part').value==='2'))return;
   const fields=['อายุ','วันเกิด','บ้านเลขที่','หมู่ที่','ตำบล','อำเภอ','จังหวัด','รหัสไปรษณีย์','เลขบัตรประชาชน','โทรศัพท์'];
   const values=[age_(p[10],s),p[10],p[5],p[11],p[12],p[13],p[14],p[15],p[2],p[16]];
   const missing=fields.filter((_,j)=>j+3!==12&&choices[n?1:0].includes(j+3)&&!values[j]);
   if(missing.length)issues.push((n?'ผู้ค้ำคนที่ '+n:'ผู้กู้')+' ขาด '+missing.join(', '));
  });
  if(t.fixed!=null){
   fields.textContent+=' • เงินต้นปีแรก '+money(t.original)+' บาท';
   data.original=money(t.original);data.original_text=words(t.original);data.portion=money(principal_(r,'ten'))
  }
  if(!legacy(r)&&!t.approved)issues.push('ยังไม่อนุมัติหรือเป็นรายการเก่าที่ยังไม่มีข้อมูลอนุมัติ');
  if(!legacy(r)&&(!t.profiles||!s||!e||r.flag))issues.push('ตรวจข้อมูลและเงื่อนไขเงินกู้');
  const status=$('check');
  status.textContent=legacy(r)?'กู้แล้วปี 2568 • พิมพ์ได้โดยไม่ต้องอนุมัติซ้ำ '+issues.join(' • '):issues.length?'ฉบับร่าง • '+issues.join(' • '):'โปรดตรวจเลขที่ ชื่อ อายุ และที่อยู่ก่อนพิมพ์';
  const draft=!legacy(r)&&issues.length>0;
  const label=['ทั้งชุด (2 หน้า)','สัญญากู้เงิน','สัญญาค้ำประกัน'][+$('part').value];
  print.disabled=true;
  print.textContent='กำลังจัดหน้า…';
  if(s&&e&&e<=s){status.textContent='วันครบกำหนดต้องหลังวันที่กู้';frame.hidden=true;return}
  frame.hidden=false;
  const html=pages(data,+$('part').value);
  frame.onload=async()=>{
   const d=frame.contentDocument;
   if(!d)return;
   await d.fonts.ready;
   if(current!==revision||!frame.isConnected||d!==frame.contentDocument||!d.querySelector('article'))return;
   for(const row of d.querySelectorAll('.identity')){
    const fields=Array.from(row.children)
    row.style.columnGap='0px'
    const free=row.clientWidth-fields.reduce((n,f)=>n+f.getBoundingClientRect().width,0)
    const gap=free/Math.max(1,fields.length-1)
    row.style.columnGap=(gap<4?8:Math.min(16,gap-.5))+'px'
   }
   for(const el of d.querySelectorAll('article.guarantee'))if(el.offsetHeight>1122)el.classList.add('compact');
   frame.style.height=d.body.offsetHeight+'px';
   if([...d.querySelectorAll('article')].some(el=>el.offsetHeight>1122||el.scrollWidth>el.clientWidth||[...el.querySelectorAll(".profile b")].some(b=>b.getBoundingClientRect().right>el.getBoundingClientRect().right-74))){status.textContent+=' • ข้อความล้นหน้า A4 กรุณาลดช่องข้อมูลที่เลือก';print.textContent='จัดหน้าเกิน A4';return}
   print.textContent=(draft?'พิมพ์ฉบับร่าง • ':'พิมพ์')+label+' / PDF';
   print.disabled=false;
  };
  frame.srcdoc='<!doctype html><html lang=th><meta charset=utf-8><link rel=stylesheet href="sarabun-psk.css"><style>'+paperCSS+'.profile{white-space:normal;break-inside:avoid;margin-bottom:1.5mm}.profile .identity,.surety .identity{align-items:baseline;line-height:1.28}.profile .identity>span,.guarantee .identity>span{flex:none;max-width:100%;white-space:normal;overflow-wrap:anywhere}.profile .identity b{white-space:normal}.identity span:not(.who) b{white-space:nowrap}.loan p{text-wrap:pretty}.loan p b{white-space:nowrap}.draft:after{top:12mm;bottom:auto;left:30mm;font-size:13pt;font-weight:bold}</style><body><main>'+(draft?html.replaceAll('<article class=','<article class="draft" data-form=').replaceAll('class="draft" data-form=loan','class="draft loan"').replaceAll('class="draft" data-form=guarantee','class="draft guarantee"'):html)+'</main></body></html>';
 }
 pick.onchange=select;fields.oninput=preview;$('part').onchange=preview;
 print.onclick=()=>{
  if(print.disabled||!frame.isConnected)return;
  for(const el of $('paperDates').querySelectorAll('select'))if(el.offsetWidth&&!el.reportValidity())return;
  try{
   const w=frame.contentWindow;
   w.focus();w.print()
  }catch(e){$('check').textContent='เปิดหน้าพิมพ์ไม่ได้ กรุณาลองเปิดด้วย Chrome หรือ Edge'}
 };
 select();
}