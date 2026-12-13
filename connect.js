let access='',expiry=0;
function showGate(message){
 access='';db=null;pending=false;document.body.className='';
 $('box').close();$('form').replaceChildren();$('app').hidden=true;
 $('gate').hidden=false;$('status').textContent=message;
}
async function requestData(action,rev){
 if(!access||Date.now()>expiry)return showGate('หมดเวลาเข้าสู่ระบบ โปรดเข้าสู่ระบบอีกครั้งแล้วตรวจข้อมูล');
 let response;
 try{
 response=await fetch('https://script.googleapis.com/v1/scripts/'+encodeURIComponent(settings.deploymentId)+':run',{
 method:'POST',redirect:'error',cache:'no-store',credentials:'omit',
 headers:{Authorization:'Bearer '+access,'Content-Type':'application/json'},
 body:JSON.stringify({function:'run',parameters:action?[action,rev]:[],devMode:false})});
 const result=await response.json();
 if(response.status===401)return showGate('กรุณาเข้าสู่ระบบใหม่');
 if(!response.ok||result.error||!result.response?.result?.y)throw Error(result.error?.details?.[0]?.errorMessage||result.error?.message||'ตรวจการตั้งค่า Apps Script API');
 done(result.response.result);$('app').hidden=false;$('gate').hidden=true
 }catch(e){
 if(action)showGate('ยังยืนยันการบันทึกไม่ได้ กรุณาโหลดข้อมูลใหม่ก่อนทำซ้ำ • '+e.message);
 else showGate('โหลดข้อมูลไม่ได้ • '+e.message)
 }
}
function login(){
 if(!settings.clientId||!settings.deploymentId)return showGate('รอตั้งค่ารหัส Google OAuth และ Apps Script API ใน config.js');
 if(!window.google?.accounts?.oauth2)return showGate('โหลดบริการ Google ไม่สำเร็จ โปรดรีเฟรช');
 google.accounts.oauth2.initTokenClient({client_id:settings.clientId,scope:'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/userinfo.email',include_granted_scopes:false,
 callback:r=>{if(!r.access_token)return showGate('เข้าสู่ระบบไม่สำเร็จ');access=r.access_token;expiry=Date.now()+Number(r.expires_in)*1000-60000;$('status').textContent='กำลังอ่านข้อมูลจากกองทุน…';requestData(null,null)},error_callback:()=>showGate('กรุณาเข้าสู่ระบบอีกครั้ง')}).requestAccessToken()
}
$('login').onclick=login;
$('exit').onclick=()=>location.reload();
if(!settings.clientId||!settings.deploymentId){
 $('login').hidden=true;
 $('status').textContent='อยู่ระหว่างเชื่อมบัญชี Google สำหรับผู้ดูแลระบบ';
}
