const storageKey='namlat.paired.v1',pinBox=$('pin'),notice=$('status'),gate=$('gate');
let device,token='',timer,deadline=0,mode='login',working=false;
try{device=JSON.parse(localStorage.getItem(storageKey))}catch{}
const validURL=url=>/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{30,}\/exec$/.test(url);
const reasons={SETUP:'ให้เจ้าของเปิดชีตแล้วรัน pairDevice ก่อน',PAIR:'รหัสจับคู่ผิด หมดอายุ หรือใช้แล้ว',DEVICE:'กรุณาจับคู่เครื่องนี้ใหม่',PIN:'PIN ไม่ถูกต้อง',LOCKED:'กรอกผิดครบ 5 ครั้ง โปรดลองอีกครั้งใน 15 นาที',SESSION:'หมดเวลา กรุณาใส่ PIN ใหม่',BUSY:'ระบบกำลังประมวลผล กรุณาลองอีกครั้ง',DENIED:'เข้าถึงไม่ได้'};
function screen(next,note=''){
 mode=next;pinBox.reset();$('pairFields').disabled=$('pairFields').hidden=mode!=='pair';
 $('newFields').disabled=$('newFields').hidden=mode!=='change';
 $('confirmFields').disabled=$('confirmFields').hidden=mode==='login';
 $('pinLabel').textContent=mode==='change'?'PIN ปัจจุบัน':mode==='pair'?'ตั้ง PIN 6 หลัก':'PIN 6 หลัก';
 $('login').textContent={pair:'จับคู่และตั้ง PIN',login:'เข้าระบบ',change:'เปลี่ยน PIN'}[mode];
 $('options').hidden=!device||mode!=='login';$('back').hidden=!device||mode==='login';
 notice.textContent=note||{login:'กรอก PIN เพื่อเปิดทะเบียน',pair:'ตั้งค่าครั้งแรกบนเครื่องส่วนตัวเท่านั้น',change:'ยืนยันรหัสเดิมแล้วตั้งรหัสใหม่'}[mode];
}
function generate(){return Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('')}
async function api(op,fields={},dest=device){
 if(!dest||!validURL(dest.url))throw Error('ตรวจ URL ของเว็บแอปที่ลงท้ายด้วย /exec');
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),25000);
 let result;
 try{
 const response=await fetch(dest.url,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl.signal,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({op,device:dest.key,token,...fields})});
 if(!response.ok)throw Error();result=await response.json()
 }catch(e){throw Error(ctrl.signal.aborted?'รอเกิน 25 วินาที โปรดลองใหม่':'ติดต่อ GAS ไม่ได้ ตรวจ URL และการเผยแพร่เว็บแอป PIN')}
 finally{clearTimeout(timeout)}
 if(result.error)throw Error(reasons[result.error]||result.message||'อ่านข้อมูลไม่ได้');
 return result
}
function lock(note='ล็อกแล้ว'){
 clearTimeout(timer);if(token)api('logout').catch(()=>{});token='';deadline=0;
 pending=false;document.body.className='';db=null;T=0;$('box').close();$('form').replaceChildren();
 for(const id of ['hero','bodyRows','title','msg','year','nav','actions'])$(id).replaceChildren();
 $('search').value=$('filter').value='';$('app').hidden=true;gate.hidden=false;screen('login',note)
}
function arm(){clearTimeout(timer);deadline=Date.now()+1800000;timer=setTimeout(()=>lock('ครบ 30 นาที กรุณาใส่ PIN อีกครั้ง'),1800000)}
document.addEventListener('visibilitychange',()=>{if(token&&Date.now()>=deadline)lock()});
window.addEventListener('pagehide',()=>{if(token)lock()});
async function requestData(action,rev){
 const started=token;
 try{
 if(!token||Date.now()>=deadline)throw Error('กรุณาใส่ PIN อีกครั้ง');
 const {db:d}=await api('data',{action,rev});
 if(started!==token)return;
 if(!d?.y||!d?.m||!d.rev)throw Error('ข้อมูลไม่ครบ');
 done(d);$('app').hidden=false;gate.hidden=true;arm()
 }catch(e){if(started===token)lock((action?'ตรวจยอดก่อนบันทึกซ้ำ • ':'')+e.message)}
}
pinBox.onsubmit=async e=>{
 e.preventDefault();if(working)return;
 const f=Object.fromEntries(new FormData(pinBox));
 if(mode!=='login'&&f.confirm!==(f.next||f.pin)){notice.textContent='PIN สองช่องไม่ตรงกัน';return}
 working=true;$('login').disabled=true;notice.textContent='กำลังตรวจสอบ…';
 pinBox.querySelectorAll('input[type=password]').forEach(x=>x.value='');
 try{
 if(mode==='pair'){
 const dest={url:f.url.trim(),key:generate()};
 localStorage.setItem(storageKey+'.test','1');localStorage.removeItem(storageKey+'.test');
 await api('pair',{code:f.code.trim(),pin:f.pin},dest);localStorage.setItem(storageKey,JSON.stringify(dest));device=dest;
 screen('login','จับคู่สำเร็จ กรุณาใส่ PIN เพื่อเข้าสู่ระบบ');return
 }
 if(mode==='change'){await api('change',{pin:f.pin,next:f.next});screen('login','เปลี่ยน PIN แล้ว');return}
 const result=await api('login',{pin:f.pin});token=result.token;arm();notice.textContent='กำลังอ่านทะเบียน…';await requestData(null,null);
 }catch(e){notice.textContent=e.message}
 finally{working=false;$('login').disabled=false}
};
$('exit').onclick=()=>lock();$('repair').onclick=()=>{if(!working)screen('pair')};$('change').onclick=()=>{if(!working)screen('change')};$('back').onclick=()=>{if(!working)screen('login')};
screen(device?'login':'pair')
