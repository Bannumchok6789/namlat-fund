function pages(data,part){const t=[["สัญญากู้เงินกองทุนหมู่บ้านและชุมชนเมือง","เลขที่สัญญา {{contract_no}}","เขียนที่ กองทุนหมู่บ้านน้ำลัด","{{contract_date}}","ข้าพเจ้า {{borrower_name}} อายุ {{borrower_name_age}} ปี บ้านเลขที่ {{borrower_name_house}} หมู่ที่ 6 ถนน นครไทย ชาติตระการ บ.น้ำลัด ตำบลบ้านพร้าว อำเภอนครไทย จังหวัดพิษณุโลก รหัสไปรษณีย์ 65120","เลขบัตรประชาชน {{citizen_id}}","ซึ่งต่อไปนี้เรียกว่า “ผู้กู้” ขอทำหนังสือฉบับนี้ไว้ให้แก่กองทุนหมู่บ้าน  บ้านน้ำลัด  หมู่ที่   6","ข้อ 1. ผู้กู้ได้เงินจากผู้ให้กู้ เป็นเงินจำนวน {{loan_amount}} บาท ({{amount_text}}) และผู้กู้ได้รับเงินจำนวนดังกล่าวไปถูกต้องครบถ้วนเรียบร้อยแล้วในวันที่ทำสัญญานี้","ข้อ 2. ผู้กู้ยินยอมเสียดอกเบี้ยให้ผู้ให้กู้ตามที่ผู้ให้กู้ประกาศกำหนด ร้อยละ {{interest_rate}} ต่อปี","ข้อ 3. ผู้กู้ยินยอมชำระต้นเงินกู้และดอกเบี้ยเงินกู้เป็นงวดรายปี กำหนดระยะเวลาการชำระหนี้เงินกู้และดอกเบี้ยให้แก่ผู้ให้กู้ภายในระยะเวลาเริ่มชำระต้นเงินกู้และดอกเบี้ยเงินกู้ตั้งแต่วันที่ {{start_date}} เป็นต้นไป จะชำระหนี้เงินกู้ดังกล่าวให้หมดสิ้นภายในวันที่ {{due_date}}","ข้อ 4. ถ้าผู้กู้ผิดนัดไม่ชำระเงินกู้และดอกเบี้ยตามงวดชำระภายในกำหนด 1 วัน นับแต่วันที่ครบกำหนดงวดชำระผู้กู้ยินยอมให้คิดดอกเบี้ยผิดนัดเพิ่มอีกในอัตราร้อยละ 0.5 ต่อเดือนของยอดเงินกู้ที่ค้างชำระจนกว่าจะชำระหมดสิ้น","ข้อ 5. กรณีที่ผู้กู้ไม่ปฏิบัติตามสัญญาหรือปฏิบัติผิดสัญญาข้อหนึ่งข้อใดให้ถือว่าผู้กู้ผิดนัดทั้งหมดและให้ผู้ให้กู้มีสิทธิเรียกร้องให้ผู้กู้ชำระเงินกู้คืนทันทีและยินยอมชดใช้ค่าเสียหายที่ผู้ให้กู้พึงได้รับอันเนื่องมาจากการผิดสัญญาจนเต็มจำนวนทุกประการ","ลงชื่อ .................................. ผู้กู้\n( {{borrower_name}} )","ลงชื่อ .................................. คู่สมรส\n( .................................. )","ลงชื่อ .................................. พยาน\n( .................................. )","ลงชื่อ .................................. พยาน\n( .................................. )"],["สัญญาค้ำประกัน","เขียนที่ กองทุนหมู่บ้านน้ำลัด","{{contract_date}}","ข้าพเจ้า {{guarantor_1}} อายุ {{guarantor_1_age}} ปี บ้านเลขที่ {{guarantor_1_house}} หมู่ที่ 6 ถนน นครไทย ชาติตระการ บ.น้ำลัด ตำบลบ้านพร้าว อำเภอนครไทย จังหวัดพิษณุโลก รหัสไปรษณีย์ 65120","ข้าพเจ้า {{guarantor_2}} อายุ {{guarantor_2_age}} ปี บ้านเลขที่ {{guarantor_2_house}} หมู่ที่ 6 ถนน นครไทย ชาติตระการ บ.น้ำลัด ตำบลบ้านพร้าว อำเภอนครไทย จังหวัดพิษณุโลก รหัสไปรษณีย์ 65120","จำนวนเงิน {{loan_amount}} บาท ({{amount_text}})","กำหนดชำระเสร็จสิ้นภายในวันที่ {{due_date}} ข้าพเจ้าทราบข้อผูกพันในหนังสือสัญญาดังกล่าว ข้าพเจ้ายินยอมค้ำประกันการปฏิบัติตามข้อผูกพันดังกล่าวทุกประการเสมือนหนึ่งเป็นลูกหนี้ร่วม","ข้อ 2. เมื่อปรากฏว่า ผู้กู้ไม่ชำระหนี้ซึ่งข้าพเจ้าค้ำประกันไว้นี้ให้แก่กองทุนหมู่บ้านตามข้อผูกพันไม่ว่าเพราะเหตุใด ข้าพเจ้ายินยอมรับผิดชอบชำระหนี้คืนให้แก่กองทุนหมู่บ้านฯทั้งเงินต้น ดอกเบี้ย และค่าปรับ โดยกองทุนหมู่บ้านจะเรียกจากผู้ค้ำประกันคนใดคนหนึ่งหรือหลายคนในบรรดาผู้ค้ำประกันร่วมโดยสิ้นเชิงหรือบางส่วนก็ตามแต่กองทุนหมู่บ้านจะเรียก","ข้อ 3. กรณีที่กองทุนหมู่บ้านยอมผ่อนเวลาให้ผู้กู้ ข้าพเจ้าเป็นอันตกลงด้วยในการผ่อนเวลาทุกคราว จึงไม่เป็นเหตุให้ข้าพเจ้าหลุดพ้นจากความผิดในการค้ำประกันตามหนังสือนี้","ข้อ 4. แม้ในกรณีที่ผู้กู้ถึงแก่ความตายไปจนเกินอายุความแล้ว ข้าพเจ้ายังคงรับผิดชอบชำระหนี้ของผู้กู้ให้แก่กองทุนหมู่บ้านตามหนังสือค้ำประกันนี้ทุกประการ โดยข้าพเจ้าสละสิทธิ์ไม่ยกข้อต่อสู้ทางทายาทผู้รับมรดกในเรื่องอายุความขึ้นต่อสู้กองทุนหมู่บ้านแต่อย่างใด","ข้าพเจ้าเข้าใจข้อความในหนังสือค้ำประกันนี้โดยตลอดแล้ว จึงลงลายมือชื่อไว้เป็นสำคัญต่อหน้าพยาน ณ วัน เดือน ปี ที่ระบุไว้ข้างต้น","ลงชื่อ .................................. ผู้ค้ำประกัน\n( {{guarantor_1}} )","ลงชื่อ .................................. ผู้ค้ำประกัน\n( {{guarantor_2}} )","ลงชื่อ .................................. คู่สมรส\n( .................................. )","ลงชื่อ .................................. คู่สมรส\n( .................................. )","ลงชื่อ .................................. พยาน\n( .................................. )","ลงชื่อ .................................. พยาน\n( .................................. )"]]
;
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
const val=k=>data[k]?'<b>'+safe(data[k])+'</b>':'<u style="width:'+(/age|house|_no/.test(k)?9:/name|guarantor|amount_text/.test(k)?50:k==='loan_amount'?24:36)+'mm"></u>';
const fill=s=>safe(s).replace(/\{\{(\w+)\}\}/g,(_,k)=>val(k));
function date(k,extra){let w=data[k].replace(/เดือน|พ\.ศ\.|วันที่/g,' ').trim().split(/\s+/);if(data[k]&&w.length!==3)return '<div>'+val(k)+' '+extra+'</div>';return '<div class=date>'+['วันที่',0,'เดือน',1,'พ.ศ.',2,extra].map(x=>'<div>'+(typeof x==='number'?(w[x]?'<b>'+safe(w[x])+'</b>':'<u style="width:85%"></u>'):x)+'</div>').join('')+'</div>'}
return t.map((a,i)=>{
let b=a.map(fill),j=i?1:2;
let out='<article class='+ (i?'guarantee':'loan') +'><h2>'+b[0]+'</h2><header><div>'+(i?'อ้างอิงสัญญากู้เลขที่ '+val('contract_no'):b[1])+'</div><div></div><div>'+b[j]+'</div><div>'+b[j+1]+'</div></header><div class=lead></div>'+(i?'<div>ผู้กู้　'+val('borrower_name')+'</div>':'');
for(let h=j+2;h<(i?11:12);h++){
let x=b[h],raw=a[h];
if(raw.startsWith('ข้าพเจ้า {{')&&raw.includes('ถนน')){
let [person,...rest]=raw.split('ถนน');out+='<div class=person>'+person.trim().split(/(\{\{\w+\}\})/).flatMap((s,n)=>n===4?['ปี','บ้านเลขที่']:[s]).map(s=>'<div>'+fill(s)+'</div>').join('')+'</div><div class=address>ถนน'+fill(rest.join('ถนน'))+'</div>';
}else if(!i&&h===9&&raw.includes('ตั้งแต่วันที่ {{start_date}}')&&raw.endsWith('ภายในวันที่ {{due_date}}')){
let [start,tail]=raw.split('ตั้งแต่วันที่ {{start_date}}');out+='<p>'+fill(start)+'ตั้งแต่</p>'+date('start_date',fill(tail.split('ภายในวันที่')[0])+'ภายใน')+date('due_date','');
}else if(!i&&h===7){let [first,last]=x.split(' และผู้กู้ได้รับ');out+='<p>'+first+'</p>'+(last?'<div>และผู้กู้ได้รับ'+last+'</div>':'')}
else if(!i&&h===5||i&&h===5)out+='<div>'+x.replace('<b>','　　<b>')+'</div>';
else if(!i&&h===6||i&&h===6)out+='<div>'+x+'</div>';
else out+='<p>'+x+'</p>'
}
return out+'<div class=spacer></div><section>'+a.slice(i?11:12).map(s=>{let [line,caption='']=s.split('\n'),[left,right]=line.split(/\.{3,}/);return '<div class=sign><div>'+safe(left)+'</div><span></span><div>'+safe(right||'')+'</div><div class=under>(<div>'+fill(caption.replace(/[().]/g,'').trim())+'</div>)</div></div>'}).join('')+'</section></article>'}).filter((_,i)=>!part||part===i+1).join('')}
function words(n){if(n===1000000)return "หนึ่งล้านบาทถ้วน";let s=String(n),u=['','สิบ','ร้อย','พัน','หมื่น','แสน'];return [...s].map((x,i)=>{let j=s.length-i-1;return +x===0?'':(j===1&&x==1?'':j===1&&x==2?'ยี่':!j&&x==1&&i?'เอ็ด':'ศูนย์ หนึ่ง สอง สาม สี่ ห้า หก เจ็ด แปด เก้า'.split(' ')[x])+u[j]}).join('')+'บาทถ้วน'}
const paperCSS=`article{font:11pt/1.72 NL,Arial,sans-serif;color:#10141b;padding:16mm 13mm;min-height:296mm;display:flex;flex-direction:column}h2{font-size:13pt;margin:0;text-align:center}p{margin:0;text-indent:18mm}header,.person,.date,.sign{display:grid;align-items:baseline}header{grid-template-columns:52% 21% auto}header div:last-child{grid-column:2/4;text-align:left}.person{grid-template-columns:10% 34% 8% 7% 9% 13% 7% 12%}.address{word-spacing:2mm}.date{padding-left:10mm;grid-template-columns:7% 9% 10% 13% 9% 9% auto}.lead{margin-top:4mm}section,article.loan section{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:5mm 10mm;white-space:normal;font-size:10.8pt;padding:0 2mm 0 6mm}article.loan section{margin-left:54%;grid-template-columns:1fr;padding:0}section{margin-top:0}.spacer{flex:1;min-height:9mm;max-height:36mm}.sign{grid-template-columns:9mm 1fr 16mm;text-align:left}.sign span{border-bottom:.7pt dotted #555;margin-right:1mm}.under{grid-column:2;display:flex;justify-content:space-between;margin-right:1mm}b{font-weight:bold}u{display:inline-block;border-bottom:.7pt dotted #666;height:1.15em;text-decoration:none;vertical-align:baseline}article.loan .spacer{max-height:17mm}
@page{size:A4;margin:0}@media print{article{padding:16mm 13mm;margin:0;width:210mm}main{width:210mm}}@media screen{article{width:210mm;max-width:none}}
.sign{grid-template-columns:9mm 1fr 21mm;white-space:nowrap}.address{word-spacing:1mm}.date{grid-template-columns:7% 7% 9% 12% 7% 8% auto;font-size:10.5pt}.sign span,u{border-bottom:.5pt solid #777}article{line-height:1.81}section,article.loan section{row-gap:6mm}article.loan .spacer{max-height:21mm}
article p{text-wrap:pretty}article.loan p:nth-of-type(4){letter-spacing:-.012em}header b{margin-left:2mm}.address{word-spacing:.65mm}
*{box-sizing:border-box}body{margin:0;background:#e3e9ec}article{background:white;position:relative;margin:0 auto;overflow-wrap:anywhere}article+article{break-before:page}h2{font-size:15pt;padding-bottom:3mm;border-bottom:1pt solid #253440;margin-bottom:3mm}header{grid-template-columns:50% 20% auto}.under{white-space:normal;text-align:center}.sign{grid-template-columns:10mm 1fr 22mm}.draft:after{content:"ฉบับร่าง • สำหรับตรวจสอบ";position:absolute;bottom:5mm;left:13mm;font-size:10pt;color:#963e1c}
@media screen{article+article{margin-top:14px}}@media print{body{background:white}}
`;
titles.push('สัญญาและค้ำประกัน');
paths.push('M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h6');
function contracts(){
 const host=$('hero'),a=rows(),yearData=year();
 host.innerHTML=`<article><div class=row><select id=borrow aria-label="ผู้กู้"></select><select id=part aria-label="เอกสาร"><option value=0>เอกสารทั้งชุด</option><option value=1>สัญญากู้เงิน</option><option value=2>สัญญาค้ำประกัน</option></select><button class=go id=paperPrint disabled>พิมพ์ / บันทึก PDF</button></div>
 <div id=fields class=row></div><small>แก้เฉพาะฉบับพิมพ์ • เลขที่เริ่มจากลำดับในปี อายุประมาณจากปีเกิด ใช้ข้อมูลสมาชิกปัจจุบันและที่อยู่หมู่ 6 ตามแบบเดิม</small>
 <p id=check role=status></p><small>ก่อนลงนาม ควรให้ผู้เชี่ยวชาญตรวจข้อกำหนดเรื่องดอกเบี้ยผิดนัด ลูกหนี้ร่วม และการผ่อนเวลา</small></article>
 <div style="margin-top:16px;overflow:auto;background:#e3e9ec;padding:12px"><iframe id=paper title="ตัวอย่างเอกสาร A4" style="display:block;width:210mm;border:none;margin:auto;height:297mm"></iframe></div>`;
 const pick=$('borrow'),frame=$('paper'),print=$('paperPrint'),fields=$('fields');
 pick.innerHTML=a.map((r,i)=>'<option value="'+i+'">'+esc(r.n)+' · '+nameOf(r.id)+'</option>').join('');
 if(!a.length){$('check').textContent='ยังไม่มีรายการเงินกู้ในปีนี้';frame.hidden=true;return}
 function select(){
  const r=a[pick.value];
  fields.innerHTML=[['no','เลขที่',r.n],['start','วันที่ทำสัญญา',yearData.s],['end','ครบกำหนด',yearData.e],...[r.id,...r.g].map((id,j)=>['age'+j,j?'อายุผู้ค้ำ '+j:'อายุผู้กู้',member(id)?.[4]?Y-member(id)[4]:''])].map(([k,l,v])=>'<label>'+l+'<input id="doc'+k+'" style="display:block;width:'+(k==='start'||k==='end'?'155px" type=date':'84px" type=number min=1')+' value="'+esc(v||'')+'"></label>').join('');
  preview()
 }
 function preview(){
  const r=a[pick.value],get=k=>$('doc'+k)?.value||'',s=get('start'),e=get('end'),date=v=>v?new Date(v+'T12:00').toLocaleDateString('th-TH',{year:'numeric',month:'long',day:'numeric'}):'';
  const people=[r.id,r.g[0],r.g[1]].map(id=>member(id)||[]),v=Number(r.v);
  const data={contract_no:get('no'),contract_date:date(s),start_date:date(s),due_date:date(e),citizen_id:people[0][2],interest_rate:'9',loan_amount:money(v),amount_text:Number.isInteger(v)&&v>0&&v<=1e6?words(v):''};
  const issues=[];
  if(!s||!e||s>=e||Number(s.slice(0,4))+543!==Y)issues.push('ตรวจวันที่สัญญาและวันครบกำหนด');
  if(!/^[1-9]\d*$/.test(data.contract_no))issues.push('ตรวจเลขที่');
  if(r.flag||!data.amount_text)issues.push('ตรวจยอดเงิน');
  if(r.g.length!==2||new Set([r.id,...r.g]).size!==3)issues.push('เลือกผู้ค้ำ 2 คนในเมนูเงินกู้และผู้ค้ำ');
  if(!/^\d{13}$/.test(data.citizen_id))issues.push('ตรวจเลขบัตรผู้กู้');
  people.forEach((m,i)=>{
   const k=['borrower_name','guarantor_1','guarantor_2'][i],age=get('age'+i);
   data[k]=m[1];data[k+'_house']=m[5];data[k+'_age']=age;
   if(!m[1]||!m[5]||!Number.isInteger(+age)||+age<1||+age>120)issues.push('ตรวจชื่อ บ้านเลขที่ และอายุ'+(i?'ผู้ค้ำ '+i:'ผู้กู้'));
  });
  const status=$('check');
  status.textContent=issues.length?'ฉบับร่าง • '+issues.join(' • '):'โปรดตรวจเลขที่ ชื่อ อายุ และที่อยู่ก่อนพิมพ์';
  print.disabled=true;
  const html=pages(data,+$('part').value);
  frame.onload=async()=>{
   const d=frame.contentDocument;
   if(!d)return;
   await d.fonts.ready;
   if(!frame.isConnected||d!==frame.contentDocument||!d.querySelector('article'))return;
   frame.style.height=d.body.offsetHeight+'px';
   if([...d.querySelectorAll('article')].some(el=>el.offsetHeight>1122||el.scrollWidth>el.clientWidth)){status.textContent+=' • ข้อความล้นหน้า A4';return}
   print.disabled=!!issues.length;
  };
  frame.srcdoc='<!doctype html><html lang=th><meta charset=utf-8><link rel=stylesheet href="thai.css"><style>'+paperCSS+'</style><body><main>'+(issues.length?html.replaceAll('<article class=','<article class="draft" data-form=').replaceAll('class="draft" data-form=loan','class="draft loan"'):html)+'</main></body></html>';
 }
 pick.onchange=select;fields.oninput=preview;$('part').onchange=preview;
 print.onclick=()=>frame.contentWindow.print();
 select();
}
