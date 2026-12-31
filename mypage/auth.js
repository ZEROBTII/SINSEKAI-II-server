'use strict';
(()=>{
 const REDIRECT='https://sinsekai-ii-server.jp/mypage/';
 const CLIENT='1431959407083782286';
 const PENDING='sinsekai.official.oauth.v1';
 const ACTIVE='sinsekai.official.session.v1';
 // This opt-in cannot authenticate a request. Session tokens stay tab-local.
 const DEVICE='sinsekai.official.return.v1';
 const SIGNOUT='sinsekai.official.signout.v1';
 const TRIED='sinsekai.official.attempt.v1';
 let callbackFlow=null;
 const MAX_LOGIN=5*60*1000, MAX_SESSION=8*60*60*1000;
 const token=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{43}$/.test(s);
 const canonical=()=>window.top===window && location.origin+location.pathname===REDIRECT;
 const stateError='ログインの確認ができませんでした。この画面からもう一度ログインしてください。';
 const storageError='ログインにはブラウザのサイトデータが必要です。通常のブラウザで開いてください。';
 const expired='ログインの有効期限が切れました。もう一度ログインしてください。';

 // Consume a single callback before loading any UI. Never log the URL or save the code.
 function readReturn(){
  if(!canonical())return {blocked:true};
  try{window.opener=null;}catch{}
  if(!location.search&&!location.hash)return null;
  const hash=location.hash;
  const params=new URLSearchParams(location.search);
  try{
   history.replaceState(null,'',REDIRECT);
   if(location.search||location.hash)return {blocked:true};
  }catch{return {blocked:true};}
  if(!params.size)return null;
  let flow;
  try{
   const raw=sessionStorage.getItem(PENDING);
   sessionStorage.removeItem(PENDING);
   flow=raw?JSON.parse(raw):null;
  }catch{return {error:storageError};}
  callbackFlow=flow;
  const age=Date.now()-flow?.started;
  if(hash||!flow||!Number.isSafeInteger(flow.started)||age<0||age>=MAX_LOGIN||
    !token(flow.state)||!token(flow.verifier)||params.getAll('state').length!==1||
    flow.state!==params.get('state'))return {error:stateError};
  if(params.getAll('iss').length!==1||params.get('iss')!=='https://discord.com')return {error:'認証元をDiscordと確認できませんでした。再度ログインしてください。'};
  if(params.has('error')){
   return {error:params.get('error')==='access_denied'?'Discordでのログインをキャンセルしました。':stateError};
  }
  const code=params.get('code');
  if(params.getAll('code').length!==1||params.size!==3||!code||!/^[A-Za-z0-9._~-]{1,512}$/.test(code))return {error:stateError};
  return {op:'login',code,verifier:flow.verifier};
 }

 let returned=readReturn();
 const base64url=bytes=>btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
 const random=()=>base64url(crypto.getRandomValues(new Uint8Array(32)));
 const validSession=(record,now=Date.now())=>!!record&&token(record.session)&&
  Number.isSafeInteger(record.started)&&Number.isSafeInteger(record.until)&&
  record.started<=now&&record.until>now&&record.until-record.started<=MAX_SESSION;
 function drop(key){
  try{sessionStorage.removeItem(key);}catch{}
 }
 function preferred(){
  try{
   const v=JSON.parse(localStorage.getItem(DEVICE)||'null');
   if(v&&token(v.salt)&&token(v.tag))return v;
  }catch{}
  return null;
 }
 function signoutStamp(){
  try{return localStorage.getItem(SIGNOUT)||'';}catch{return '';}
 }
 function forget(){
  try{localStorage.removeItem(DEVICE);}catch{}
 }
 async function accountTag(uid,salt){
  if(typeof uid!=='string'||!/^[1-9][0-9]{4,18}$/.test(uid)||!token(salt))return '';
  const material=new TextEncoder().encode('SINSEKAI II return v1/'+salt+'/'+uid);
  return base64url(new Uint8Array(await crypto.subtle.digest('SHA-256',material)));
 }
 function retryAllowed(){
  try{
   const last=Number(sessionStorage.getItem(TRIED)||0);
   return Date.now()-last>=60000;
  }catch{return false;}
 }
 // OAuth is attempted only on a fresh visit, never on back navigation or an error.
 const freshVisit=!returned&&!location.search&&!location.hash&&canonical()&&
   window.performance?.getEntriesByType?.('navigation')?.[0]?.type!=='back_forward';
 if(canonical()&&!returned?.error&&!returned?.blocked){
  try{if(returned||validSession(JSON.parse(sessionStorage.getItem(ACTIVE)||'null')))window.prepareProfile?.();}catch{}
 }
 function revoke(session){
  if(!canonical()||!token(session)||typeof window.requestProfile!=='function')return;
  try{Promise.resolve(window.requestProfile({op:'logout',session})).catch(()=>{});}catch{}
 }

 function start(){
  const ui=window.ProfileUI;
  if(!ui||returned?.blocked||!canonical()){
   const main=document.getElementById('main');
   main.innerHTML='<section class="bound card entry state"><h1>マイページ</h1><p>公式サイトのマイページを直接開いてください。</p><a class="more" href="'+REDIRECT+'" target="_top" rel="noopener noreferrer">公式マイページを開く</a></section>';
   return;
  }
  let record=null, generation=0, expiry, hidden=false, pending=false;
  // Only the explicit Discord registration link arms a single return check.
  // Both flags live in this page only, never in storage or in a URL.
  let needsLink=false,awaitReturn=false;
  // The selected record is local to this page and is never part of the login.
  let admin=false, page=1, selection=null, view='self', idle;
  function clearViewer(){
   clearTimeout(idle);
   admin=false; page=1; selection=null; view='self';
  }
  function clearRegistration(){
   needsLink=false;
   awaitReturn=false;
  }
  function reset(message='',invalidate=false){
   generation++;
   clearViewer();
   pending=false;
   clearRegistration();
   clearTimeout(expiry);
   const prev=record?.session;
   record=null;
   drop(ACTIVE);
   drop(PENDING);
   ui.login(message);
   if(invalidate)revoke(prev);
  }
  function checkExpiry(){
   if(record&&!validSession(record)){
    reset(expired,true);
    return false;
   }
   return true;
  }
  function remember(r){
   if(!validSession(r))throw Error('expired');
   sessionStorage.setItem(ACTIVE,JSON.stringify(r));
   record=r;
   clearTimeout(expiry);
   expiry=setTimeout(checkExpiry,Math.max(1,r.until-Date.now()+5));
  }
  async function login(automatic=false){
   const preference=automatic?preferred():null;
   if(automatic&&(!preference||!retryAllowed()))return ui.login();
   const optIn=automatic||document.getElementById('device-return')?.checked===true;
   const stamp=signoutStamp();
   if(hidden||pending||!canonical())return;
   reset('',true);
   const seq=++generation;
   pending=true;
   ui.loading(automatic?'前回のDiscordアカウントを確認しています':'Discordを開いています');
   try{
    const verifier=random(),state=random(),started=Date.now();
    const challenge=base64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
    if(seq!==generation||hidden||!canonical())return;
    const url=new URL('https://discord.com/oauth2/authorize');
    url.search=new URLSearchParams({client_id:CLIENT,response_type:'code',scope:'identify',
     redirect_uri:REDIRECT,state,code_challenge:challenge,code_challenge_method:'S256'}).toString();
    if(automatic){
     url.searchParams.set('prompt','none');
     sessionStorage.setItem(TRIED,String(started));
    }
    sessionStorage.setItem(PENDING,JSON.stringify({state,verifier,started,automatic,optIn,stamp,salt:preference?.salt}));
    if(automatic)location.replace(url.href);
    else location.assign(url.href);
   }catch{
    if(seq===generation)reset('Discordのログイン画面を開けませんでした。ブラウザのサイトデータ設定をご確認ください。');
   }
  }
  async function load(callback,onOpen=false){
   if(hidden||pending||!canonical()||!checkExpiry())return;
   if(!callback&&!record)return login();
   clearViewer();
   clearRegistration();
   const seq=++generation;
   pending=true;
   ui.loading('管理Botの連携を確認しています');
   let result;
   try{
    result=await window.requestProfile(callback||{op:'get',session:record.session});
   }catch{result={ok:false,error:'failed'};}
   if(generation!==seq||hidden||!canonical()){
    if(callback&&result?.session)revoke(result.session);
    return;
   }
   pending=false;
   if(!checkExpiry())return;
   const setup=result?.ok===false&&result.error==='unlinked'&&result.setup===true;
   if(result?.ok!==true&&!setup){
    if(callback&&callbackFlow?.automatic&&['link','unlinked','member','missing','forbidden'].includes(result?.error)&&
       preferred()?.salt===callbackFlow.salt)forget();
    if(result?.error==='expired'){
     reset(expired);
     if(onOpen&&freshVisit&&preferred()&&retryAllowed())return login(true);
     return;
    }
    const type=['unlinked','link','missing','member','busy'].includes(result?.error)?result.error:'failed';
    if(type!=='busy'&&type!=='failed')reset('',true);
    ui.problem(type,/^[ITU][0-9]{2,3}$/.test(result?.step)?result.step:'');
    return;
   }
   if(callback){
    const now=Date.now();
    if(!token(result.session)||!Number.isSafeInteger(result.expires)||result.expires*1000<=now){
     revoke(result.session);
     return reset(stateError);
    }
    const flow=callbackFlow;
    callbackFlow=null;
    const stamp=flow?.stamp??'';
    let binding=null;
    if(flow?.optIn){
     try{
      const salt=flow.automatic?flow.salt:random();
      const tag=await accountTag(result.account?.uid,salt);
      if(tag)binding={salt,tag};
     }catch{}
    }
    if(generation!==seq||hidden||!canonical()){revoke(result.session);return;}
    if(stamp!==signoutStamp()){
     revoke(result.session);
     return reset('別のタブでログアウトしました。');
    }
    const expected=preferred();
    if(flow?.automatic&&(!binding||!expected||binding.salt!==expected.salt||binding.tag!==expected.tag)){
     revoke(result.session);
     if(expected?.salt===flow.salt)forget();
     return reset('前回と同じアカウントを確認できません。Discordのアカウントを確認してログインしてください。');
    }
    let nextStamp=stamp;
    if(!flow?.automatic){
     // A successful manual login also invalidates stale tabs on a shared browser.
     try{
      const next=random();
      localStorage.setItem(SIGNOUT,next);
      nextStamp=next;
     }catch{}
     forget();
    }
    try{
     remember({session:result.session,started:now,until:Math.min(now+MAX_SESSION,result.expires*1000),stamp:nextStamp});
    }catch{
     revoke(result.session);
     return reset(storageError);
    }
    if(!flow?.automatic){
     if(binding){
      try{localStorage.setItem(DEVICE,JSON.stringify(binding));}catch{forget();}
     }else forget();
    }
    drop(TRIED);
   }
   needsLink=setup;
   admin=result.admin===true;
   if(setup)return ui.setup(result.channel,result.account,...(admin?[true]:[]));
   ui.show(result.data,result.account,...(admin?[true]:[]));
  }
  function startIdle(){
   if(view==='self'||hidden||pending)return;
   clearTimeout(idle);
   idle=setTimeout(()=>{if(!hidden&&view!=='self'&&!pending)load();},5*60*1000);
  }
  async function review(op,value){
   if(!admin||hidden||pending||!canonical()||!record||!checkExpiry())return;
   const message={op,session:record.session};
   if(op==='roster'){
    if(!Number.isSafeInteger(value)||value<0||value>100000)return;
    page=value||page;
    message.page=page;
    selection=null;
   }else if(op==='inspect'&&token(value)){
    message.key=selection=value;
   }else return;
   clearRegistration();
   clearTimeout(idle);
   const seq=++generation;
   pending=true;
   view=op;
   ui.loading(op==='roster'?'連携済みの参加者を確認しています':'参加者の記録を確認しています');
   let r;
   try{r=await window.requestProfile(message);}catch{r={ok:false,error:'busy'};}
   if(generation!==seq||hidden||!canonical())return;
   pending=false;
   if(!checkExpiry())return;
   if(r?.error==='expired')return reset(expired);
   if(r?.error==='forbidden')return reset('管理者権限を確認できませんでした。もう一度ログインしてください。',true);
   startIdle();
   if(!r||r.ok!==true||r.view!==op)return ui.adminProblem(['busy','missing'].includes(r?.error)?r.error:'failed');
   if(op==='inspect')return ui.inspect(r.data);
   if(!Number.isSafeInteger(r.page)||r.page<1||r.page>page)return ui.adminProblem('failed');
   page=r.page;
   ui.roster(r.rows,page,r.pages,r.total);
  }
    window.addEventListener('profile-board',async e=>{
   const v=e.detail;
   if(!v||typeof v.action!=='string'||hidden||pending||!record||!canonical()||!checkExpiry()||
     (needsLink&&!admin)||!['self','board'].includes(view)||(v.action!=='list'&&view!=='board'))return;
   clearRegistration();
   clearTimeout(idle);
   const seq=++generation;
   pending=true;
   view='board';
   ui.loading('遠征掲示板を確認しています');
   let r;
   try{r=await window.requestProfile({...v,op:'board',session:record.session});}catch{}
   if(generation!==seq||hidden||!canonical())return;
   pending=false;
   if(!checkExpiry())return;
   if(r?.error==='expired')return reset(expired);
   if(r?.error==='forbidden')return reset('参加権限を確認できませんでした。もう一度ログインしてください。',true);
   startIdle();
   ui.board(r);
  });
  window.addEventListener('profile-market',async e=>{
   const {kind,v}=e.detail||{};
   if(!kind||!v||hidden||pending||view!=='self'||!record||!canonical()||!checkExpiry())return;
   const settings=v.op==='settings';
   if(settings?(!admin||!['settings','reveal'].includes(kind)):(needsLink||v.op!=='shop'||!['read','exchange'].includes(kind)))return;
   const seq=++generation;pending=true;ui.pending45(kind);
   let r;
   try{r=await window.requestProfile({...v,session:record.session});}catch{}
   if(generation!==seq||hidden||!canonical())return;
   pending=false;
   if(!checkExpiry())return;
   if(r?.error==='expired')return reset(expired);
   if(r?.error==='forbidden')return reset('管理者権限を確認できません。ログインし直してください。',true);
   if(kind==='reveal'&&document.visibilityState!=='visible')return ui.result45(kind,null);
   if(!settings&&(kind==='exchange'||r?.held===0&&r?.ok&&r?.spent>0&&r?.reason==='limit')){
    await load();
    if(generation!==seq+1||!record||view!=='self'||needsLink||hidden)return;
    return ui.result45('exchange',r);
   }
   ui.result45(kind,r);
  });

  async function changeFrame(event){
   const v=event.detail;
   if(hidden||pending||view!=='self'||needsLink||!record||!canonical()||!checkExpiry()||
     !token(v?.ticket)||!Number.isSafeInteger(v.charge)||!['classic','ocean','forest','dusk','rookie','atlas','gamma','beta','alpha'].includes(v.frame))return;
   const seq=++generation;
   pending=true;
   ui.loading('アイコン枠を確認しています');
   let r;
   try{r=await window.requestProfile({op:'frame',session:record.session,frame:v.frame,ticket:v.ticket,charge:v.charge});}catch{}
   if(generation!==seq||hidden||!canonical())return;
   pending=false;
   if(!checkExpiry())return;
   if(r?.error==='expired')return reset(expired);
   const ok=r?.ok===true&&r.view==='frame'&&r.frame===v.frame&&r.paid===v.charge;
   const message=ok?(r.paid?r.paid+' SPで交換し、アイコン枠を変更しました。':'アイコン枠を変更しました。'):
     r?.error==='funds'?'SPが足りません。':r?.error==='changed'?'所持状況が変わりました。もう一度選んでください。':
      '結果を確認できませんでした。交換済みの枠とSP履歴を確認してください。';
   await load();
   if(generation===seq+1&&record&&view==='self'&&!needsLink&&!hidden)ui.feedback(message);
  }
  window.addEventListener('profile-frame',changeFrame);
  function restore(onOpen=false){
   let old;
   try{
    const raw=sessionStorage.getItem(ACTIVE);
    old=raw?JSON.parse(raw):null;
    if(!validSession(old)||(old.stamp??'')!==signoutStamp()){
     drop(ACTIVE);
     if(onOpen&&freshVisit&&preferred()&&retryAllowed())return login(true);
     return ui.login(old?expired:'');
    }
    remember({session:old.session,started:old.started,until:old.until,stamp:old.stamp??''});
   }catch{return reset(storageError);}
   load(null,onOpen);
  }
  window.addEventListener('profile-login',()=>login(false));
  window.addEventListener('profile-refresh',()=>view==='self'?load():review(view,selection||page));
  window.addEventListener('profile-roster',e=>review('roster',e.detail));
  window.addEventListener('profile-inspect',e=>review('inspect',e.detail));
  window.addEventListener('profile-home',()=>{if((admin||view==='board')&&record)return load();});
  for(const name of ['pointerdown','keydown','scroll'])document.addEventListener(name,startIdle,{passive:true});
  window.addEventListener('profile-register',()=>{
   if(needsLink&&record&&!hidden&&!pending&&canonical()&&checkExpiry())awaitReturn=true;
  });
  function resume(){
   if(hidden||document.visibilityState!=='visible'||!checkExpiry())return;
   // Keep manual refresh available, but never start OAuth from a browser event.
   if(awaitReturn&&needsLink&&record&&!pending&&canonical())return load();
  }
  window.addEventListener('focus',resume);
  document.addEventListener('visibilitychange',resume);
  window.addEventListener('profile-logout',()=>{
   forget();drop(TRIED);
   try{localStorage.setItem(SIGNOUT,random());}catch{}
   reset('ログアウトしました。自動ログインも解除しました。',true);
  });
  window.addEventListener('storage',e=>{
   if((e.key===SIGNOUT||e.key===null)&&!hidden)reset('このブラウザでログアウトしました。',true);
  });
  window.addEventListener('pagehide',()=>{
   generation++;
   clearViewer();
   hidden=true;
   pending=false;
   clearRegistration();
   clearTimeout(expiry);
   record=null;
   ui.login();
  });
  window.addEventListener('pageshow',event=>{
   if(event.persisted&&hidden&&canonical()){hidden=false;restore();}
  });
  const callback=returned;
  returned=null;
  if(callback?.error){
   if(callbackFlow?.automatic){
    if(preferred()?.salt===callbackFlow.salt)forget();
    ui.login('自動ログインできませんでした。Discordでログインしてください。');
   }else ui.login(callback.error);
  }else if(callback)load(callback);
  else restore(true);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
 else start();
})();
