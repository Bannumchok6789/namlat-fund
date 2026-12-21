function iso_(s){return typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s}
function age_(dob,s){return iso_(dob)&&iso_(s)?+s.slice(0,4)-dob.slice(0,4)-(s.slice(5)<dob.slice(5)):null}
function baseLoan_(r){return r.terms?.original??r.v}
function balance_(r){return Math.round((r.v-(r.pay?.principal||0))*100)/100}
function receivedPrincipal_(r,a){
 const min=principal_(r,a.type);
 if(a.principal===undefined)return min;
 const v=a.principal;
 if(a.bank!=='baac'||a.type!=='ten'||typeof v!=='string'||!/^\d+(\.\d{1,2})?$/.test(v)||!(+v>=min&&+v<=r.v))throw Error('ตรวจเงินต้นขั้นต่ำ 10% และไม่เกินยอดคงเหลือ');
 return +v
}
function principal_(r,type){
 if(type==='interest')return 0;
 if(type==='full')return r.v;
 if(type==='ten')return Math.min(r.v,Math.round(baseLoan_(r)*10)/100);
 throw Error('เลือกวิธีชำระ')
}
function carry_(db,y,id,bankName='baac'){
 const old=db.y[y-1]?.rows.find(x=>x.id===id);
 if(!old)return null;
 const projected=!old.pay;
 if(projected&&(bankName!=='baac'||!(priorLoan_('baac',y-1,old)||old.terms?.approved||old.terms?.original!=null)))return null;
 const balance=projected?Math.round((old.v-principal_(old,'ten'))*100)/100:balance_(old);
 if(balance<=0)return null;
 return {original:baseLoan_(old),fixed:old.terms?.fixed??interest_(old),rate:old.terms?.rate??9,balance,projected}
}
function refreshPlans_(book){
 for(const key of Object.keys(book).map(Number).sort((a,b)=>a-b)){
  const yr=book[key];if(key<=2568||yr.closed)continue;
  for(const r of yr.rows){
   if(r.snap||r.pay||r.terms?.approved)continue;
   const c=carry_({y:book},key,r.id);
   if(!c)continue;
   r.v=c.balance;
   r.terms={start:'',end:'',...r.terms,...c,approved:false}
  }
 }
}
function interest_(r){
 if(r.pay)return r.pay.interest;
 const t=r.terms;if(t?.fixed!=null)return t.fixed;if(!t)return Math.round(r.v*9)/100;
 const days=(Date.parse(t.end)-Date.parse(t.start))/86400000;
 const year=+t.end.slice(0,4)===+t.start.slice(0,4)+1&&t.start.slice(5)===t.end.slice(5);
 return Math.round(r.v*Math.round(t.rate*100)*(year?365:days)/36500)/100
}
function changeFund_(db,a){
 const y=db.y[a.y],r=y.rows.find(z=>z.id===a.id);
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 const person=id=>addressFor_(db,db.m[id]);
 if(a.k==='member'||a.k==='annual'){
  let p=a.p;
  check(Array.isArray(p)&&p.length===17&&p.every(t=>typeof t==='string'&&t.length<=100)&&/^M\d+$/.test(p[0]),'ตรวจข้อมูลสมาชิก');
  const old=db.m[p[0]];
  check(!old||old[2]===p[2],'ห้ามเปลี่ยนเลขบัตรเดิม');
  check(/^\d{13}$/.test(p[2])&&!Object.values(db.m).some(x=>x[2]===p[2]&&x[0]!==p[0]),'ตรวจเลขบัตรประชาชนซ้ำ');
  check(['นาย','นาง','น.ส.'].includes(p[7])&&[5,8,9,11,12,13,14].every(j=>p[j].trim())&&/^\d{5}$/.test(p[15]),'ตรวจชื่อ ที่อยู่ และรหัสไปรษณีย์');
  check(!p[16]||/^0\d{8,9}$/.test(p[16]),'เบอร์โทรต้องขึ้นต้นด้วย 0 และมี 9 หรือ 10 หลัก หรือเว้นว่างได้');
  check(iso_(p[10])&&+p[10].slice(0,4)>=1800&&Date.parse(p[10])<=Date.now(),'ตรวจวันเกิด');
  p[1]=p[7]+p[8]+' '+p[9];p[3]='';p[4]=String(+p[10].slice(0,4)+543);p[6]=old?.[6]||'';
  if(a.k==='annual'){
   check(old&&!y.closed&&!y.rows.some(x=>(x.snap||x.pay||x.terms?.approved)&&[x.id,...x.g].includes(p[0])),'ข้อมูลปีนี้ถูกล็อก');
   y.people=y.people||{};y.people[p[0]]=p
  }else{
   if(old)for(const yr of Object.values(db.y)){
    if(yr.rows.some(x=>[x.id,...x.g].includes(p[0]))){
     yr.people=yr.people||{};if(!yr.people[p[0]])yr.people[p[0]]=old
    }
   }
   db.m[p[0]]=p
  }
  return
 }
 if(a.k==='new'){
  if(!a.empty&&a.bank!=='baac')check(!y.rows.some(x=>x.terms?.approved&&!x.pay),'รับชำระรายการที่อนุมัติให้ครบก่อนยกยอด หรือเปิดปีว่าง');
  apply_(db,a);
  const next=db.y[a.y+1];
  next.rows=a.empty?[]:next.rows.filter((x,i)=>{
   const old=y.rows[i];
   if(old.pay)return balance_(old)>0;
   if(a.bank==='baac'&&(priorLoan_(a.bank,a.y,old)||old.terms?.approved||old.terms?.original!=null))return !!carry_(db,a.y+1,x.id,a.bank);
   return true
  });
  next.rows.forEach((x,i)=>{
   x.n=i+1;
   const c=carry_(db,a.y+1,x.id,a.bank);
   if(c){x.v=c.balance;x.terms={...c,start:'',end:'',approved:false}}
  });return
 }
 check(!y.closed,'ปิดปีแล้ว');
 if(a.k==='approve'){
  const previous=db.y[a.y-1]?.rows.find(x=>x.id===a.id);
  check(!previous?.terms?.approved||previous.pay,'กรุณาบันทึกการชำระปีก่อน');
  const c=carry_(db,a.y,a.id,a.bank);
  check(!c?.projected,'ยอดตามแผน กรุณารับชำระปีก่อนก่อนอนุมัติ');
  check(!c||(r?.v===c.balance&&r.terms?.fixed===c.fixed&&r.terms?.original===c.original),'กรุณาบันทึกร่างใหม่ตามยอดยกมา');
  check(iso_(r?.terms?.start)&&iso_(r?.terms?.end)&&!r.terms.approved&&!r.flag&&!r.snap&&!r.pay&&r.g.length===2,'ตรวจรายการก่อนอนุมัติ');
  const group=[r.id,...r.g].map(person);
  check(group.every(p=>p&&age_(p[10],r.terms.start)>0),'กรุณากรอกข้อมูลรายปีของผู้กู้และผู้ค้ำให้ครบ');
  r.terms={...r.terms,approved:true,profiles:group};return
 }
 if(a.k==='save'||a.k==='remove')check(!r?.terms?.approved,'อนุมัติแล้ว');
 if(a.k==='save'){
  const {start,end,rate}=a;
  check(iso_(start)&&iso_(end)&&+start.slice(0,4)+543===a.y&&end>start,'ตรวจวันกู้และครบกำหนด');
  check(Number.isFinite(rate)&&rate>=0&&rate<=100&&Math.abs(Math.round(rate*100)-rate*100)<1e-7,'ตรวจอัตราดอกเบี้ย');
  const c=carry_(db,a.y,a.id,a.bank);
  check(!c||(a.v===c.balance&&rate===c.rate),'ต้องใช้ยอดคงเหลือและอัตราปีแรก');
  if(c&&!Number.isInteger(a.v)){
   check(!r?.snap&&!r?.pay&&db.m[a.id]&&(!r?.flag||a.ok),'ตรวจรายการยกยอด');
   check(Array.isArray(a.g)&&a.g.length===2&&new Set([a.id,...a.g]).size===3&&a.g.every(id=>Object.prototype.hasOwnProperty.call(db.m,id)),'ตรวจผู้ค้ำทั้งสองคน');
   check(y.rows.reduce((sum,x)=>sum+(x===r?0:Math.round(x.v*100)),Math.round(a.v*100))<=100000000,'เกินวงเงิน');
   const row=r||{id:a.id,n:1+Math.max(0,...y.rows.map(x=>x.n))};
   if(!r)y.rows.push(row);
   Object.assign(row,{v:a.v,g:a.g,flag:false})
  }else apply_(db,a);
  y.rows.find(x=>x.id===a.id).terms={...c,start,end,rate,approved:false};return
 }
 if(a.k==='pay'){
  if(priorLoan_(a.bank,a.y,r)){
   check(!r.pay,'สัญญานี้มีรายการรับชำระแล้ว');
   check(!r.flag,'กรุณาตรวจสอบยอดเดิมก่อนรับชำระ');
   check(iso_(a.d),'กรุณาตรวจวันที่รับชำระ');
   check(!y.s||a.d>=y.s,'วันที่รับชำระอยู่ก่อนวันทำสัญญากลาง');
   r.pay={date:a.d,type:a.type,principal:receivedPrincipal_(r,a),interest:interest_(r)};return
  }
  check(r?.terms?.approved&&a.d>=r.terms.start,'ต้องอนุมัติก่อนและตรวจวันที่รับเงิน');
  const amount=interest_(r),principal=receivedPrincipal_(r,a);
  apply_({...db,y:{...db.y,[a.y]:{...y,s:r.terms.start}}},{...a,type:a.type==='ten'?'interest':a.type});
  r.pay={...r.pay,type:a.type,principal,interest:amount};return
 }
 apply_(db,a)
}

function setupBooks_(db){
 if(!db.books){
  db.books={baac:db.y,gsb:{2568:{rows:[]}}};
  db.reports={baac:[],gsb:[]}
 }
}

function addressFor_(db,p){
 if(!p||!p[0]||!db.address)return p;
 const copy=p.slice();
 db.address.forEach((v,i)=>{if(!String(copy[11+i]??'').trim())copy[11+i]=v});
 return copy
}
function priorLoan_(bank,y,r){return bank==='baac'&&+y===2568&&!!r?.key&&!r.terms}
function bankChange_(db,a){
 setupBooks_(db);
 if(!['baac','gsb'].includes(a.bank)||!Number.isInteger(a.y)||!db.books[a.bank][a.y])throw Error('ตรวจธนาคารและปี');
 if(a.k==='pay'&&a.type!==(a.bank==='baac'?'ten':'full'))throw Error('วิธีรับชำระไม่ตรงกับธนาคาร');
 if(a.k==='address'){
  const v=a.address;
  if(!Array.isArray(v)||v.length!==5||!v.every(x=>typeof x==='string'&&x.trim()&&x.length<=75)||!/^\d{1,3}$/.test(v[0])||!/^\d{5}$/.test(v[4]))throw Error('ตรวจหมู่และรหัสไปรษณีย์');
  db.address=v.map(x=>x.trim());return
 }
 if(a.k==='report'){
  const list=db.reports[a.bank];
  if(typeof a.name!=='string'||!a.name.trim()||a.name.length>65||list.some(x=>x.name===a.name.trim())||list.length>=80||![1,2].includes(a.mode)||!Array.isArray(a.cols)||!a.cols.length||a.cols.length>7||!a.cols.every(i=>Number.isInteger(i)&&i>=2&&i<=8)||new Set(a.cols).size!==a.cols.length)throw Error('ตรวจชื่อและคอลัมน์รายงาน');
  list.push({name:a.name.trim(),mode:a.mode,cols:a.cols});return
 }
 const book=db.books[a.bank];
 if(a.k==='deleteYear'){
  const yr=book[a.y];
  if(a.confirmYear!==String(a.y)||a.y<=2568||!book[a.y-1]||a.y!==Math.max(...Object.keys(book).map(Number)))throw Error('ยืนยันปีล่าสุดให้ถูกต้อง');
  if(yr.closed||yr.rows.some(r=>r.snap||r.pay||r.terms?.approved))throw Error('ลบได้เฉพาะปีร่างที่ยังไม่มีสัญญาหรือการรับชำระ');
  delete book[a.y];return
 }
 if(a.k==='member'&&db.m[a.p?.[0]]){
  for(const years of Object.values(db.books))for(const yr of Object.values(years)){
   const id=a.p[0];
   if(yr.rows.some(x=>[x.id,...x.g].includes(id))){
    yr.people=yr.people||{};yr.people[id]=yr.people[id]||db.m[id]
   }
  }
 }
 changeFund_({...db,y:book},a)
 if(a.bank==='baac')refreshPlans_(book)
}
function apply_(db,a){
const need=(x,m)=>{if(!x)throw Error(m)}, yrs=db.y,m=db.m,y=yrs[a.y], k=a.k,valid=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&new Date(d).toISOString().slice(0,10)===d;
need(y,'ไม่พบปี');
if(k==='new'){
need(!yrs[+a.y+1]&&+a.y===Math.max(...Object.keys(yrs).map(Number)),'เปิดจากปีล่าสุดเท่านั้น');
yrs[+a.y+1]={rows:y.rows.map((r,i)=>({id:r.id,n:i+1,v:r.v,g:[],flag:r.flag,other:r.other}))};return}
if(k==='member'){
let p=a.p;need(Array.isArray(p)&&p.length===7&&p.every(x=>typeof x==='string'&&x.length<120)&&/^M\d+$/.test(p[0])&&p[1].trim()&&/^\d{13}$/.test(p[2])&&+p[4]>2400&&+p[4]<+a.y&&p[5]&&/^\d+$/.test(p[6]),'ตรวจชื่อ เลขบัตร 13 หลัก ปีเกิด บ้านเลขที่ และเลขบัญชี');
need(!Object.values(m).some(x=>x[2]===p[2]&&x[0]!==p[0]),'เลขบัตรซ้ำ');m[p[0]]=p;return}
need(!y.closed,'ปีนี้ปิดแล้ว');
let r=y.rows.find(x=>x.id===a.id);
if(k==='close'){need(y.rows.length&&y.rows.every(x=>x.pay),'ต้องรับชำระครบทุกคน');y.closed=true;return}
if(k==='dates'){need(valid(a.s)&&valid(a.e)&&a.e>a.s&&!y.rows.some(x=>x.snap||x.pay&&x.pay.date<a.s),'ตรวจวันที่ หรือมีการออกเอกสารแล้ว');y.s=a.s;y.e=a.e;return}
if(k==='pay'){need(r&&r.g.length===2&&!r.pay&&!r.flag&&valid(a.d)&&(!y.s||a.d>=y.s)&&['full','interest'].includes(a.type),'ตรวจวันที่ ยอดเงิน หรือรายการซ้ำ');r.pay={date:a.d,principal:a.type==='full'?r.v:0,interest:Math.round(r.v*9)/100};return}
need(Object.hasOwnProperty.call(m,a.id),'ไม่พบสมาชิก');
need(!r?.snap&&!r?.pay,'ยอดถูกล็อกแล้ว');
if(k==='remove'){need(r&&+a.y>2568,'ลบได้เฉพาะร่างปีใหม่');y.rows.splice(y.rows.indexOf(r),1);return}
need(k==='save'&&Number.isInteger(a.v)&&a.v>0&&a.v+y.rows.reduce((s,x)=>s+(x===r?0:x.v),0)<=1000000,'ยอดต้องเป็นบาทเต็มและรวมไม่เกินหนึ่งล้านบาท');
need(Array.isArray(a.g)&&a.g.length===2&&new Set([a.id,...a.g]).size===3&&a.g.every(x=>Object.hasOwnProperty.call(m,x)),'ต้องมีผู้ค้ำต่างกัน 2 คน และห้ามค้ำตนเอง');
need(!r?.flag||a.ok,'ยืนยันยอดที่ต่างกันก่อน');
if(!r){r={id:a.id,n:Math.max(0,...y.rows.map(x=>x.n))+1};y.rows.push(r)}
Object.assign(r,{v:a.v,g:a.g,flag:false})
}
