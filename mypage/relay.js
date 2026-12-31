'use strict';
(()=>{
const BASE='https://sinsekai-ii-bridge.prettycacao4.chatgpt.site/v1/';
const ISSUER="eLdzVutuwlnNuYRw-V6EcQbih4_DLQ4HYzLu-dzqTbE";
const PREFIX="SINSEKAI-II profile relay v1\nhttps://sinsekai-ii-server.jp/mypage/\nhttps://sinsekai-ii-bridge.prettycacao4.chatgpt.site\n";
const encode=s=>new TextEncoder().encode(s);
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
const unpack=s=>Uint8Array.from(atob(s.replaceAll("-","+").replaceAll("_","/")),x=>x.charCodeAt(0));
const rand=n=>crypto.getRandomValues(new Uint8Array(n));
async function api(path,params){
 const opts={method:params?'POST':'GET',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer',credentials:'omit',mode:'cors',signal:AbortSignal.timeout(9000)};
 if(params){opts.body=JSON.stringify(params);opts.headers={'Content-Type':'text/plain;charset=utf-8'};}
 const r=await fetch(BASE+path,opts);
 if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))throw Error();
 return r.json();
}
const canonical=()=>window.top===window&&location.origin+location.pathname==='https://sinsekai-ii-server.jp/mypage/';
async function verifiedKey(){
 const {pub,cert}=await api('key');
 if(!/^[A-Za-z0-9_-]{392}\.[A-Za-z0-9_-]{43}$/.test(pub)||!/^[A-Za-z0-9_-]{86}$/.test(cert))throw Error();
 const authority=await crypto.subtle.importKey('raw',unpack(ISSUER),'Ed25519',false,['verify']);
 if(!await crypto.subtle.verify('Ed25519',authority,unpack(cert),encode(PREFIX+pub)))throw Error();
 return crypto.subtle.importKey('spki',unpack(pub.split('.')[0]),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
}
// Start verifying only the public relay key while the callback UI loads.
// At most one consumer, in this document only. Never cache profile responses.
let warm=null,warmed=0;
window.prepareProfile=()=>{
 if(!canonical()||warm)return;
 warmed=Date.now();
 warm=verifiedKey().catch(()=>null);
};
window.addEventListener('pagehide',()=>{warm=null;});
window.requestProfile=async message=>{
 try{
 if(!canonical())throw Error();
 const age=Date.now()-warmed;
 const prepared=age>=0&&age<10000?warm:null;
 warm=null;
 const pk=(prepared&&await prepared)||await verifiedKey();
 const id=b64(rand(32)),secret=rand(32),iv=rand(12);
 const box=await crypto.subtle.importKey('raw',secret,'AES-GCM',false,['encrypt','decrypt']);
 const wrap=b64(await crypto.subtle.encrypt('RSA-OAEP',pk,secret));
 secret.fill(0);
 const payload=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encode(id+'.in')},box,encode(JSON.stringify(message)));
 const blob=b64([...iv,...new Uint8Array(payload)]);
 if(!(await api('ask',{id,wrap,blob})).ok)throw Error();
 const end=Date.now()+34000;
 let poll=0;
 while(Date.now()<end){
  const wait=[450,650,850,1050][poll++]||1250;
  await new Promise(resolve=>setTimeout(resolve,wait));
  const data=await api('result',{id});
  if(data.waiting===true)continue;
  if(!/^[A-Za-z0-9_-]{38,22000}$/.test(data.blob))throw Error();
  const sealed=unpack(data.blob);
  const json=await crypto.subtle.decrypt({name:'AES-GCM',iv:sealed.slice(0,12),additionalData:encode(id+'.out')},box,sealed.slice(12));
  return JSON.parse(new TextDecoder().decode(json));
 }
 }catch{}
 return {ok:false,error:'busy'};
};
})();
