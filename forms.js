const todayTH=()=>new Date(Date.now()+25200000).toISOString().slice(0,10);
function editMember(i,annual=false){
 const id=Object.keys(db.m)[i],p=annual?member(id):db.m[id]||['M'+String(Math.max(0,...Object.keys(db.m).map(x=>+x.slice(1)))+1).padStart(3,'0')];
 const defaultP=addressFor_(db,p);
 const old=String(p[1]||'').match(/^(นางสาว|นาง|นาย|น\.ส\.)\s*(\S+)\s+(.+)$/)||[],title=p[7]||(old[1]==='นางสาว'?'น.ส.':old[1]);
 const info=['','','เลขประชาชน 13 หลัก','','','บ้านเลขที่','','','ชื่อ','นามสกุล','วันเดือนปีเกิด','หมู่','ตำบล','อำเภอ','จังหวัด','รหัสไปรษณีย์','เบอร์โทรศัพท์ (ไม่บังคับ)'];
 const fields=[7,8,9,10,4,2,16,5,11,12,13,14,15].map(j=>{
 if(j===7)return '<label>คำนำหน้า<select name="7" required><option value="">เลือก</option>'+['นาย','นาง','น.ส.'].map(t=>'<option '+(t===title?'selected':'')+'>'+t+'</option>').join('')+'</select></label>';
 if(j===4)return '<label>อายุวันนี้<input id=ageToday readonly></label>';
 const section=j===5?'<div class="row" style="grid-column:1/-1;padding:10px;background:#edf7f4;border-radius:10px"><b>ที่อยู่สมาชิก</b><button type="button" id="useCentral">ใช้ที่อยู่กลาง</button><small id="addressNote" role="status">เติมเฉพาะช่องว่าง ยกเว้นบ้านเลขที่</small></div>':'';
 return section+field(info[j],j,defaultP[j]||(j===8?old[2]:j===9?old[3]:''),j===10?'date':'text').replace(' required ',j===16?' inputmode="tel" ':j===2&&id?' readonly ':' required ')
 }).join('');
 modal((annual?'แก้เฉพาะปี '+Y:id?'ทะเบียนกลาง':'เพิ่มสมาชิกกลาง')+' • '+esc(p[0]),'<small>'+(annual?'ใช้กับปีที่เลือกเท่านั้น':'แก้ครั้งเดียวใช้ทุกปีและทั้งสองธนาคาร สัญญาที่บันทึกข้อมูลไว้แล้วคงเดิม')+'</small><div class=details>'+fields+'</div>'+Object.entries(db.y).filter(([y,o])=>id&&o.rows.some(x=>x.id===id||x.g.includes(id))).map(([y,o])=>'<small>'+y+' • กู้ '+money(o.rows.find(x=>x.id===id)?.v||0)+' • ค้ำ '+o.rows.filter(x=>x.g.includes(id)).map(x=>esc(db.m[x.id][1])).join(', ')+'</small>').join(''),f=>{
 const v=Array.from({length:17},(_,j)=>(f[j]||'').trim());v[0]=p[0];v[16]=v[16].replace(/[- ]/g,'');send({k:annual?'annual':'member',p:v})
 });
 $('useCentral').onclick=()=>{
  let count=0;
  centralValues().forEach((value,i)=>{
   const input=$('form').elements.namedItem(String(i+11));
   if(!input.value.trim()){input.value=value;count++}
  });
  $('addressNote').textContent=count?'เติมแล้ว '+count+' ช่อง ตรวจสอบก่อนบันทึก':'กรอกครบแล้ว คงที่อยู่เดิมไว้';
 };
 const dob=$('form').elements.namedItem('10');dob.max=todayTH();dob.oninput=()=>$('ageToday').value=age_(dob.value,todayTH())??(p[4]?'ปีเกิด '+p[4]:'');dob.oninput()
}
function edit(i){
 const r=rows()[i],t=r?.terms||{};
 modal('จัดสรรเงินกู้ • '+Y,(r?nameOf(r.id):'<label>ผู้กู้จากทะเบียนกลาง<select required name=id>'+opts('',rows().map(x=>x.id))+'</select></label>')+'<div class=details>'+field('เงินต้น (บาท)','v',r?.v,'number')+field('ดอกเบี้ยต่อปี (%)','rate',t.rate??9,'number').replace('required','required step=".01" min="0" max="100"')+field('วันที่กู้','start',t.start||year().s,'date')+field('ครบกำหนดชำระ','end',t.end||year().e,'date')+[0,1].map(j=>'<label>ผู้ค้ำ '+(j+1)+'<select required name=g'+j+'>'+opts(r?.g[j],[r?.id])+'</select></label>').join('')+'</div><button type=button id=copyGuards>คัดลอกผู้ค้ำจากปี '+(Y-1)+'</button><small id=guardHint aria-live=polite></small><p id=calc></p><small>ครบปีคิดตามอัตรารายปี ระยะอื่นคิดวันจริงหาร 365</small>'+(r?.flag?'<label><input type=checkbox name=ok required> ตรวจยอดต่าง '+money(r.other)+' บาทแล้ว</label>':'')+(r&&Y>2568?'<button type=button onclick="removeDraft('+i+')">ลบร่างปีนี้</button>':''),f=>send({k:'save',id:r?.id||f.id,v:+f.v,rate:+f.rate,start:f.start,end:f.end,g:[f.g0,f.g1],ok:!!f.ok}));
 const fields=$('form').elements, borrower=fields.namedItem('id')
 const guards=[fields.namedItem('g0'),fields.namedItem('g1')]
 const copy=$('copyGuards'),hint=$('guardHint')
 function previousGuards(){
  const id=r?.id||borrower?.value
  const g=db.y[Y-1]?.rows.find(x=>x.id===id)?.g
  if(!id||g?.length!==2||new Set([id,...g]).size!==3||!g.every(k=>db.m[k]?.[0]===k))return null
  return g
 }
 function updateCopy(){
  copy.disabled=!previousGuards()
  hint.textContent=!r&&!borrower?.value?'เลือกผู้กู้ก่อน':copy.disabled?'ไม่พบผู้ค้ำครบ 2 คนในปีที่แล้ว กรุณาเลือกเอง':''
 }
 if(borrower)borrower.onchange=()=>{
  guards.forEach(el=>{el.innerHTML=opts('',[borrower.value])})
  updateCopy()
 }
 guards.forEach(el=>el.onchange=updateCopy)
 copy.onclick=()=>{
  const g=previousGuards()
  if(!g)return updateCopy()
  if(guards.some((el,j)=>el.value&&el.value!==g[j])&&!confirm('แทนที่ผู้ค้ำที่เลือกไว้ด้วยรายชื่อจากปี '+(Y-1)+' หรือไม่'))return
  guards.forEach((el,j)=>{el.value=g[j]})
  hint.textContent='คัดลอกแล้ว 2 คน ตรวจสอบหรือเปลี่ยนรายชื่อก่อนยืนยันบันทึก'
 }
 updateCopy()
 const calc=()=>{
 const form=$('form'),c=carry_(db,Y,r?.id||form.elements.namedItem('id')?.value,bank);
 const amount=form.elements.namedItem('v'),rate=form.elements.namedItem('rate');
 if(c){amount.value=c.balance;rate.value=c.rate;amount.step='0.01'}
 else if(amount.readOnly){amount.value='';rate.value=9;amount.step='1'}
 amount.readOnly=rate.readOnly=!!c;
 $('calc').nextElementSibling.textContent=c?(c.projected?'ยอดตามแผน ยังไม่รับชำระ • ':'')+'ยกยอดจากปีก่อน • คิดต้น 10% จาก '+money(c.original)+' บาท และจ่ายดอกเบี้ยเท่าปีแรก':'ครบปีคิดตามอัตรารายปี ระยะอื่นคิดวันจริงหาร 365';
 const f=Object.fromEntries(new FormData(form)),v=+f.v,z=interest_({v,terms:{...f,...c,rate:+f.rate}});$('calc').textContent=v&&isFinite(z)&&f.end>f.start?'ดอกเบี้ย '+money(z)+' • ชำระงวดนี้ '+money(principal_({v,terms:c},payKind())+z)+' บาท':'กรอกเงินต้นและระยะเวลากู้'};
 $('form').addEventListener('input',calc);$('box').addEventListener('close',()=>$('form').removeEventListener('input',calc),{once:true});calc()
}
function approveLoan(i){
 const r=rows()[i],t=r.terms;
 modal('อนุมัติเงินกู้เลขที่ '+r.n,'<p>'+nameOf(r.id)+' • '+money(r.v)+' บาท</p><p>ผู้ค้ำ '+r.g.map(nameOf).join(' และ ')+'</p><p>'+dt(t.start)+' ถึง '+dt(t.end)+'</p><p>'+t.rate+'% ต่อปี • ดอกเบี้ย '+money(interest_(r))+' บาท</p><strong>ชำระงวดนี้ '+money(principal_(r,payKind())+interest_(r))+' บาท</strong><label><input type=checkbox required> ยืนยันอนุมัติและล็อกข้อมูลสัญญา</label>',()=>send({k:'approve',id:r.id}))
}

function sharedAddress(){
 const labels=['หมู่ที่','ตำบล','อำเภอ','จังหวัด','รหัสไปรษณีย์'];
 const v=centralValues();
 modal('ที่อยู่กลาง','<p>ใช้ร่วมกันทุกปี ทั้งสองธนาคาร สำหรับผู้กู้และผู้ค้ำ เติมเฉพาะช่องว่าง เก็บบ้านเลขที่และข้อมูลที่กรอกไว้เดิม</p><div class=details>'+labels.map((l,i)=>field(l,'ad'+i,v[i])).join('')+'</div>',f=>send({k:'address',address:labels.map((_,i)=>f['ad'+i].trim())}))
}

function centralValues(){return db.address||['6','บ้านพร้าว','นครไทย','พิษณุโลก','65120']}
