let access='',expiry=0,loading=false;
const signIn=$('login'),message=$('status'),again=document.createElement('button');
again.className='go';again.hidden=true;again.textContent='ลองอ่านข้อมูลอีกครั้ง';
again.style.cssText='width:100%;margin-bottom:12px';signIn.before(again);
function showGate(text,retry=false){
 $('app').hidden=true;$('gate').hidden=false;message.textContent=text;
 pending=false;document.body.className='';db=null;
 if(!retry){access='';expiry=0}
 again.hidden=!retry;signIn.disabled=false;signIn.textContent=retry?'เปลี่ยนบัญชี Google':'เข้าสู่ระบบด้วย Google';
 $('box')?.close?.();$('form')?.replaceChildren();
}
function apiError(code,result){
 const err=result?.error||{},info=err.details?.[0]||{};
 const reason=info.reason||err.status||'';
 const tag=' ('+code+' '+reason+')';
 if(code===401)return 'สิทธิ์หมดอายุ โปรดเข้าสู่ระบบใหม่'+tag;
 if(code===403)return 'ตรวจบัญชีเจ้าของ สิทธิ์ Google Sheets และโครงการ Cloud ของ API'+tag;
 if(code===404)return 'ไม่พบ API ที่เผยแพร่ โปรดตรวจ Deployment ID'+tag;
 if(code===429)return 'มีคำขอมากเกินไป โปรดลองใหม่ภายหลัง'+tag;
 return String(info.errorMessage||err.message||'อ่านผลจาก Apps Script ไม่ได้').slice(0,240)+tag;
}
async function requestData(action,rev){
 if(loading)return;
 if(!access||Date.now()>=expiry)return showGate('หมดเวลาเข้าสู่ระบบ โปรดเข้าสู่ระบบใหม่');
 loading=true;again.hidden=true;signIn.disabled=true;
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),25000);
 let step='เชื่อมต่อ Google Apps Script',retry=true;
 message.textContent='กำลังเชื่อมต่อ Google Apps Script…';
 try{
 const response=await fetch('https://script.googleapis.com/v1/scripts/'+encodeURIComponent(settings.deploymentId)+':run',{
 method:'POST',signal:controller.signal,cache:'no-store',credentials:'omit',redirect:'error',
 headers:{Authorization:'Bearer '+access,'Content-Type':'application/json'},
 body:JSON.stringify({function:'run',parameters:action?[action,rev]:[],devMode:false})});
 step='อ่านคำตอบจาก Google';message.textContent='กำลังอ่านคำตอบจาก Google…';
 retry=![401,403].includes(response.status);
 const result=await response.json();
 if(!response.ok||result.error)throw Error(apiError(response.status,result));
 const d=result.response?.result;
 if(!d?.m||!d?.y||!Object.keys(d.y).length||!d.rev)throw Error('ข้อมูลไม่ครบ ตรวจฟังก์ชัน run และตาราง LoanYears');
 step='แสดงแดชบอร์ด';d.logs??=[];
 for(const yr of Object.values(d.y)){yr.rows??=[];for(const r of yr.rows)r.g??=[]}
 done(d);$('app').hidden=false;$('gate').hidden=true;message.textContent='';
 }catch(e){
 const problem=controller.signal.aborted?'Google ไม่ตอบกลับภายใน 25 วินาที':e.message==='Failed to fetch'?'เชื่อมต่อไม่ได้ ตรวจเครือข่ายและการเข้าถึง Google API':e.message;
 showGate((action?'ยังยืนยันยอดบันทึกไม่ได้ ให้อ่านข้อมูลใหม่ก่อนทำซ้ำ • ':'')+step+' • '+problem,retry);
 }finally{clearTimeout(timer);loading=false;signIn.disabled=false}
}
function login(){
 if(loading)return;
 if(!window.google?.accounts?.oauth2)return showGate('โหลดบริการ Google ไม่สำเร็จ โปรดรีเฟรช');
 try{
 google.accounts.oauth2.initTokenClient({client_id:settings.clientId,scope:'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/userinfo.email',include_granted_scopes:false,
 callback:r=>{
 if(!r.access_token)return showGate('เข้าสู่ระบบไม่สำเร็จ');
 access=r.access_token;expiry=Date.now()+(Number(r.expires_in)||3600)*1000-60000;
 requestData(null,null).catch(()=>showGate('เกิดข้อผิดพลาดระหว่างเปิดแดชบอร์ด โปรดรีเฟรช'))
 },error_callback:()=>showGate('โปรดอนุญาตหน้าต่างลงชื่อเข้าใช้แล้วลองอีกครั้ง')}).requestAccessToken()
 }catch(e){showGate('เปิดบริการ Google ไม่สำเร็จ โปรดรีเฟรช')}
}
signIn.onclick=login;again.onclick=()=>requestData(null,null);
$('exit').onclick=()=>location.reload();
if(!settings.clientId||!settings.deploymentId){signIn.hidden=true;message.textContent='รอตั้งค่าการเชื่อมต่อ Google'}
