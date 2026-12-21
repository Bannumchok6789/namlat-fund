const endpoint='https://script.google.com/macros/s/AKfycbz6vtM0uIk5oPtqydEg9Q8LdIjZU67ASZPFZxOwS0FELzGk-rHL3WFumHHbohx77e_4/exec',pinBox=$('pin'),notice=$('status'),gate=$('gate');
let token='',timer,deadline=0,mode='login',working=false;
const reasons={SETUP:'ไม่พบ PIN เดิมใน GAS',DEVICE:'โปรดอัปเดต Pin.gs และเผยแพร่เวอร์ชันใหม่',PIN:'PIN ไม่ถูกต้อง',LOCKED:'กรอกผิดครบ 5 ครั้ง โปรดลองอีกครั้งใน 15 นาที',SESSION:'หมดเวลา กรุณาใส่ PIN ใหม่',BUSY:'ระบบกำลังประมวลผล กรุณาลองอีกครั้ง',DENIED:'กรุณาอัปเดต Pin.gs แล้วเผยแพร่เวอร์ชันใหม่ใน Apps Script'};
function screen(next,note=''){
 mode=next;pinBox.reset();$('newFields').disabled=$('newFields').hidden=mode!=='change';
 document.getElementById("gateHeading").textContent=next==='change'?'เปลี่ยน PIN':'เข้าสู่ระบบ';
 $('confirmFields').disabled=$('confirmFields').hidden=mode==='login';
 $('pinLabel').textContent=mode==='change'?'PIN ปัจจุบัน':'กรอกรหัส PIN 6 หลัก';
 $('login').textContent={login:'เข้าสู่ระบบ',change:'เปลี่ยน PIN'}[mode];
 $('options').hidden=mode!=='login';$('back').hidden=mode==='login';
 notice.textContent=note||{login:'',change:'ยืนยันรหัสเดิมแล้วตั้งรหัสใหม่'}[mode];
}
function legacyKey(){
 try{
 const old=JSON.parse(localStorage.getItem('namlat.paired.v1'));
 if(old?.url===endpoint&&/^[a-f0-9]{64}$/.test(old.key))return old.key;
 }catch{}
}
async function api(op,fields={}){
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),25000);
 let result;
 try{
 const response=await fetch(endpoint,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl.signal,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({op,token,device:legacyKey(),...fields})});
 if(!response.ok)throw Error();result=await response.json()
 }catch(e){throw Error(ctrl.signal.aborted?'รอเกิน 25 วินาที โปรดลองใหม่':'ติดต่อ GAS ไม่ได้ ตรวจ URL และการเผยแพร่เว็บแอป PIN')}
 finally{clearTimeout(timeout)}
 if(result.error)throw Object.assign(Error(reasons[result.error]||result.message||'อ่านข้อมูลไม่ได้'),{code:result.error});
 return result
}
function lock(note='ล็อกแล้ว'){
 clearTimeout(timer);clearTimeout(refresh);warning.close();if(token)api('logout').catch(()=>{});token='';deadline=0;
 pending=false;document.body.className='';db=null;T=0;$('box').close();$('form').replaceChildren();
 for(const id of ['hero','bodyRows','title','msg','year','nav','actions'])$(id).replaceChildren();
 $('search').value=$('filter').value='';$('app').hidden=true;gate.hidden=false;screen('login',note)
}
const idleLimit=120*60000,warning=document.createElement('dialog');
let refresh;
warning.innerHTML='<h2>ระบบจะล็อกในอีกไม่เกิน 5 นาที</h2><p>กดเพื่อทำงานต่อโดยไม่ต้องกรอก PIN ใหม่</p><button class="go">อยู่ในระบบต่อ</button>';
document.body.append(warning);
warning.oncancel=e=>e.preventDefault();
function checkIdle(){
 if(!token)return;
 clearTimeout(timer);
 const left=deadline-Date.now();
 if(left<=0)return lock('ไม่มีการใช้งาน 2 ชั่วโมง กรุณาใส่ PIN อีกครั้ง');
 if(left<=300000&&!warning.open)warning.showModal();
 timer=setTimeout(checkIdle,left>300000?left-300000:left);
}
function arm(){
 deadline=Date.now()+idleLimit;
 warning.close();checkIdle()
}
function activity(e){
 if(!token||!e.isTrusted)return;
 if(Date.now()>=deadline){e.preventDefault();e.stopImmediatePropagation();checkIdle();return}
 if(!warning.open)arm()
}
warning.querySelector('button').onclick=()=>{if(token&&Date.now()<deadline)arm();else checkIdle()};
for(const type of ['click','pointerdown','keydown','input','change','wheel','touchmove'])document.addEventListener(type,activity,true);
document.addEventListener('visibilitychange',checkIdle);
// Renew the existing GAS session without replacing unsaved form state or extending the idle limit.
function scheduleRefresh(delay=15*60000){
 clearTimeout(refresh);
 refresh=setTimeout(async()=>{
  const current=token;
  if(!current)return;
  checkIdle();
  if(!token)return;
  if(pending||working)return scheduleRefresh(30000);
  try{
   await api('data',{action:null,rev:null});
   if(token===current)scheduleRefresh()
  }catch(e){
   if(token!==current)return;
   if(e.code==='SESSION')return lock(e.message);
   scheduleRefresh(60000)
  }
 },delay)
}
window.addEventListener('pagehide',()=>{if(token)lock()});
async function requestData(action,rev){
 const started=token;
 try{
 if(!token||Date.now()>=deadline)throw Error('กรุณาใส่ PIN อีกครั้ง');
 const {db:d}=await api('data',{action,rev});
 if(started!==token)return;
 if(d?.y&&!d.books)d.readOnly=true;
 if(!d?.y||!d?.m||!d.rev)throw Error('ข้อมูลไม่ครบ');
 done(d);$('app').hidden=false;gate.hidden=true;scheduleRefresh()
 }catch(e){if(started===token)lock((action?'ตรวจยอดก่อนบันทึกซ้ำ • ':'')+e.message)}
}
pinBox.onsubmit=async e=>{
 e.preventDefault();if(working)return;
 const f=Object.fromEntries(new FormData(pinBox));
 if(mode!=='login'&&f.confirm!==(f.next||f.pin)){notice.textContent='PIN สองช่องไม่ตรงกัน';return}
 working=true;$('login').disabled=true;notice.textContent='กำลังตรวจสอบ…';
 pinBox.querySelectorAll('input[type=password]').forEach(x=>x.value='');
 try{
 if(mode==='change'){await api('change',{pin:f.pin,next:f.next});screen('login','เปลี่ยน PIN แล้ว');return}
 const result=await api('login',{pin:f.pin});token=result.token;arm();notice.textContent='กำลังอ่านทะเบียน…';await requestData(null,null);
 }catch(e){notice.textContent=e.message}
 finally{working=false;$('login').disabled=false}
};
$('exit').onclick=()=>lock();$('change').onclick=()=>{if(!working)screen('change')};$('back').onclick=()=>{if(!working)screen('login')};
screen('login')
