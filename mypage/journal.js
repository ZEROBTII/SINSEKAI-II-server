'use strict';
(()=>{
const page=document.getElementById('main');
const mainUrl='/';
const day=86400000;
const hours=[10,30,50,80,100,150,200,300,400,500,600,700,800,900,1000,1500,2000];
const hourNames='見習いサバイバー 駆け出しサバイバー 一般サバイバー 中堅サバイバー ベテランサバイバー 熟練サバイバー 歴戦のサバイバー 達人サバイバー 猛者サバイバー エリートサバイバー 孤高のサバイバー マスターサバイバー グランドサバイバー レジェンドサバイバー ARKの守護者 ARKの英雄 ARKの神'.split(' ');
const levels=[100,150,195,200,210,215,220,230],levelNames='百錬者 探求者 到達者 超越者 覚醒者 覇者 極めし者 創世の主'.split(' ');
const nextBonus=[[15,'採取2倍・2日間'],[37,'テイム2倍・2日間'],[74,'採取とテイム2倍・3日間'],[89,'採取と成長2倍・3日間'],[103,'テイムと成長2倍・3日間'],[118,'採取・テイム・成長2倍・3日間'],[133,'採取3倍・3日間'],[147,'採取・テイム・成長3倍・5日間']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const n=x=>x.toLocaleString('ja-JP');
const sum=a=>a.reduce((s,x)=>s+x,0);
const dur=m=>m<60?m+'分':n(Math.floor(m/60))+'時間'+(m%60?m%60+'分':'');
const jst=t=>new Date(new Date(t).getTime()+9*3600000).toISOString();
const short=t=>jst(t).slice(5,10).replace('-','/');
const at=t=>t?short(t)+' '+jst(t).slice(11,16):'未取得';
const date=t=>t?esc(t.slice(0,10).replaceAll('-','/')):'未取得';
const icon=(s,size=22)=>'<svg width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-'+s+'"></use></svg>';
const title=(i,name)=>'<h2>'+icon(i,24)+name+'</h2>';
const link=(url,text)=>'<a class="more" target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+'</a>';
const meter=(value,max)=>'<progress class="meter" aria-hidden="true" value="'+value+'" max="'+max+'"></progress>';
const pill=(s,style='')=>'<span class="pill '+style+'">'+s+'</span>';
const metric=(label,value)=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>';
function portrait(src,frame){
 const palette=['ocean','forest','dusk'].includes(frame)?frame:'classic';
 // The Bot sends a small static thumbnail, never a Discord ID or an image URL.
 const match=typeof src==='string'&&src.length<=16384&&/^data:image\/(webp|png);base64,([a-zA-Z0-9+/]+={0,2})$/.exec(src);
 const valid=match&&match[2].length%4===0&&match[2].length>=24&&
   (match[1]==='png'?match[2].startsWith('iVBORw0KGgo'):match[2].startsWith('UklGR')&&match[2].slice(11,16)==='XRUJQ');
 const image=valid?'<img class="portrait-icon" alt="Discordアイコン" width="128" height="128" src="'+src+'">':'';
 return '<div class="portrait" data-frame="'+palette+'"><div class="portrait-face">'+icon('compass',56)+image+'</div>'+
  '<svg class="portrait-rim" viewBox="0 0 160 160" aria-hidden="true">'+
   '<circle cx="80" cy="80" r="66" fill="none" stroke="var(--rim)" stroke-width="9"/>'+
   '<circle cx="80" cy="80" r="66" fill="none" stroke="var(--trim)" stroke-width="1.5"/>'+
   '<path d="M80 1 87 14 80 22 73 14Z M1 80 14 73 22 80 14 87Z M159 80 146 73 138 80 146 87Z" fill="var(--trim)" stroke="var(--rim)" stroke-width="2"/>'+
   '<path d="m80 7 3.5 7L80 18l-3.5-4Z" fill="var(--jewel)"/>'+
   '<path d="M65 136H95L92 151 80 158 68 151Z" fill="var(--rim)" stroke="var(--trim)" stroke-width="1.5"/>'+
   '<path d="M74 141h5m2 0h5m-12 9h5m2 0h5m-9.5-9v9m7-9v9" fill="none" stroke="var(--trim)" stroke-width="2"/>'+
  '</svg></div>';
}
function mast(tag,heading,sub,avatar,frame){
 const member=avatar!==undefined;
 const art=member?portrait(avatar,frame):'<img src="/join/fieldwork.webp" width="1536" height="1024" alt="" fetchpriority="high">';
 return '<section class="mast"><div class="bound banner'+(member?' survivor':'')+'"><div class="copy"><div class="eyebrow">'+tag+'</div><h1>'+heading+'</h1>'+sub+'</div>'+art+'</div></section>';
}
page.addEventListener('error',e=>{
 if(e.target?.classList?.contains('portrait-icon'))e.target.remove();
},true);
function community(b){
 const head='<section id="book" class="card community"><div class="head">'+title('book','みんなの生物図鑑')+pill('全員で共有','green')+'</div>';
 if(!b)return head+'<p>最新の集計は公式図鑑で確認できます。</p>'+link(mainUrl+'about/biological/','生物図鑑を見る')+'</section>';
 const next=b.total===147?nextBonus.find(([goal])=>b.count<goal):null;
 const xp=next?'<p>あと <b>'+n(next[0]-b.count)+'種</b> で'+next[1]+'</p>':b.count===b.total?'<p>全種登録を達成しました。</p>':'';
 return head+
 '<div class="bookline"><div class="big">'+b.count+' <small>/ '+b.total+' 種</small></div><b>'+Math.round(1000*b.count/b.total)/10+'%</b></div>'+meter(b.count,b.total)+xp+
 '<div class="booktail"><small>'+n(b.heads)+'頭　'+(b.at?at(b.at)+' 集計':'集計時刻は未取得')+'</small>'+link(mainUrl+'about/biological/','未登録種を見る')+'</div></section>';
}
function activity(d){
 const week=sum(d.week),max=Math.max(...d.week,1);
 const when=new Date(jst(d.at)),index=(when.getUTCDay()+6)%7;
 const mon=Date.parse(d.at)-day*index;
 const chart=d.week.map((v,k)=>{
  let future=k>index,desc=future?'集計前':dur(v);
  return '<div class="col '+(k===index?'today':future?'future':'')+'" aria-label="'+short(mon+day*k)+' '+desc+'"><b>'+(!future?v:'–')+'</b><svg class="plot" aria-hidden="true" width="100%" height="70" preserveAspectRatio="none"><rect width="100%" height="'+100*v/max+'%" y="'+100*(1-v/max)+'%"/></svg><span>'+'月火水木金土日'[k]+'</span></div>';
 }).join('');
 const maps=d.maps.map((v,i)=>'<div class="map"><div><b>'+['Astraeos','Dragontopia'][i]+'</b><strong>'+dur(v)+'</strong></div>'+meter(v,Math.max(week,1))+'</div>').join('');
 return '<section id="week" class="card"><div class="head">'+title('clock','今週のプレイ時間')+pill(short(mon)+' 〜 '+short(d.at))+'</div><div class="bookline"><div class="big">'+dur(week)+'</div><small>単位は分</small></div><div class="chart">'+chart+'</div>'+maps+
 (d.events?'<dl class="events">'+metric('ログイン',n(d.events[0])+'回')+metric('死亡',n(d.events[2])+'回')+'</dl>':'<p class="muted">今週のログイン・死亡記録は確認待ちです。</p>')+'</section>';
}
function towers(t){
 const caps=[20,20,20,20,4],where=['Big Trees','Electric Island','Glacier','Volcano','Elemental Island'];
 const count=t&&sum(t.areas);
 return '<section id="tower" class="card"><div class="head">'+title('tower','監視塔の解放')+pill('Dragontopia')+'</div>'+
 (t?'<div class="bookline"><div class="big">'+count+' <small>/ 84 基</small></div><b>'+(t.verified?'全基認定済み':count===84?'認定待ち':'残り '+(84-count)+' 基')+'</b></div>'+meter(count,84)+
 '<ul class="regions">'+t.areas.map((v,i)=>'<li><span>'+where[i]+'</span>'+meter(v,caps[i])+'<strong>'+v+' / '+caps[i]+'</strong></li>').join('')+'</ul>':
 '<p class="pending">本人の監視塔記録を照合中です。セーブ読取後にもう一度確認してください。</p>')+
 '<p class="hint">'+icon('medal',20)+'全84基の照合で<wbr>「天空の踏破者」</p></section>';
}
function boss(d){
 return '<section id="boss" class="card"><div class="head">'+title('sword','ドラソラック討伐')+'</div>'+
 d.boss.map((b,i)=>'<div class="boss"><div class="head"><h3><span>'+'γβα'[i]+'</span>'+['ガンマ','ベータ','アルファ'][i]+'</h3>'+
 pill(b.cert?'討伐認定済み':b.award?'称号の付与記録あり':'認定未確認',b.cert?'green':'')+'</div>'+
 (b.runs?'<dl>'+metric('討伐',n(b.runs)+'回')+metric('最速',b.best===null?'未取得':Math.floor(b.best/60)+'分'+String(b.best%60).padStart(2,'0')+'秒')+metric('支援',b.support===null?'未取得':n(b.support)+'回')+'</dl>':
 '<small>'+(b.runs===0?'個別の討伐記録 0件':'キャラクターの照合待ち')+'</small>')+'</div>').join('')+'</section>';
}
function earned(titles,bossTitles){
 const held=[...new Set(titles)];
 const bossSet=new Set(Array.isArray(bossTitles)?bossTitles.slice(0,100):[]);
 const boss=held.filter(t=>bossSet.has(t)),other=held.filter(t=>!bossSet.has(t));
 const badge=(items,symbol)=>items.map(t=>'<span>'+icon(symbol,16)+'<bdi>'+esc(t)+'</bdi></span>').join('');
 const bossGroup=boss.length?'<div class="boss-titles"><h3>ボス討伐称号</h3><div class="badges">'+badge(boss,'sword')+'</div></div>':'';
 const rest=other.length?'<div class="badges">'+badge(other,'medal')+'</div>':'';
 return {count:held.length,html:bossGroup+rest};
}
function honors(d){
 const goal=(v,unit,stages,names,label)=>{
  if(v===null)return '<p class="muted">'+label+'は確認待ちです。</p>';
  const k=stages.findIndex(x=>v<x);
  if(k<0)return '<p class="hint">'+label+'の最終条件に到達</p>';
  const target=stages[k];
  return '<div class="goal"><small>'+label+'　'+target+unit+'で</small><div><b>'+names[k]+'</b><strong>あと '+(unit?dur(Math.round((target-v)*60)):(target-v)+'レベル')+'</strong></div>'+meter(v,target)+'</div>';
 };
 const titles=earned(d.titles,d.bossTitles);
 return '<section id="roles" class="card"><div class="head">'+title('medal','所持称号')+pill(titles.count+'件')+'</div>'+
 (titles.html||'<div class="badges"><small>対象のDiscordロールは確認できませんでした。</small></div>')+'<h3>次の称号まで</h3>'+
 goal(d.total/60,'時間',hours,hourNames,'累計')+goal(d.level,'',levels,levelNames,'Lv.')+'</section>';
}
function overview(d){
 return '<section class="card overview"><dl>'+metric('累計プレイ',dur(d.total))+metric('プレイ日数',n(d.days)+'日')+metric('累計経験値',d.xp===null?'確認待ち':BigInt(d.xp).toLocaleString('ja-JP'))+metric('最終プレイ日',date(d.last))+'</dl></section>';
}
const palettes={classic:'標準',ocean:'蒼海',forest:'翠林',dusk:'夕映え'};
const whole=x=>Number.isSafeInteger(x)&&x>=0&&x<1e9;
function wallet(d){
 const s=d.sp;
 if(!s||!whole(s.balance)||!whole(s.earned)||!whole(s.cap)||s.earned>s.cap||!s.cap||
  !Number.isFinite(Date.parse(s.starts))||!Array.isArray(s.rows)||s.rows.length!==5||
  !s.rows.every(x=>x&&typeof x.label==='string'&&whole(x.sp)&&whole(x.goal)&&x.goal&&whole(x.current)&&['分','日'].includes(x.unit)&&typeof x.paid==='boolean')||
  !Array.isArray(s.owned)||!s.owned.includes('classic')||!s.owned.includes(d.frame)||
  !Object.keys(palettes).every(k=>whole(s.prices?.[k]))||s.prices.classic!==0)return null;
 return s;
}
function missions(d){
 const sp=wallet(d);
 const rows=sp?sp.rows:personalGoals(d).rows;
 const live=sp&&Date.parse(d.at)>=Date.parse(sp.starts);
 const done=rows.filter(x=>x.current>=x.goal).length;
 return '<section class="card" id="missions"><div class="head">'+title('flag','ミッション')+
  pill(sp&&!live?short(sp.starts)+' 開始':done+' / '+rows.length+' 達成','green')+'</div>'+
 rows.map(({label,goal,current,unit,sp:bonus,paid})=>{
  const left=goal-current;
  const value=v=>unit==='分'?dur(v):v+unit;
  const state=paid?'獲得済み':left<=0?(sp?'集計中':'達成'):'あと '+value(left);
  return '<div class="goal task"><div><b>'+esc(label)+'</b>'+(sp?pill('+'+bonus+' SP',paid?'green':''):'')+'</div>'+
   meter(Math.min(current,goal),goal)+'<div class="task-caption"><small>'+value(current)+' / '+value(goal)+'</small><small>'+state+'</small></div></div>';
 }).join('')+'</section>';
}
let frameOffer=null;
function studio(d,reading){
 const s=wallet(d);
 if(!s)return '<section class="card studio"><div class="head">'+title('medal','SINSEKAI SP')+pill('集計待ち')+'</div></section>';
 const can=!reading&&typeof s.ticket==='string'&&/^[a-zA-Z0-9_-]{43}$/.test(s.ticket);
 const future=Date.parse(d.at)<Date.parse(s.starts);
 const history=(Array.isArray(s.history)?s.history:[]).filter(x=>x&&whole(x.amount)&&typeof x.label==='string'&&typeof x.day==='string').slice(0,5);
 const purchases=(Array.isArray(s.purchases)?s.purchases:[]).filter(x=>x&&Object.hasOwn(palettes,x.frame)&&whole(-x.amount)&&typeof x.day==='string').slice(0,3);
 const lines=history.concat(purchases).sort((x,y)=>y.day.localeCompare(x.day)).map(x=>
  '<li><small>'+esc(x.day.slice(5).replace('-','/'))+'</small><span>'+esc(x.frame?palettes[x.frame]+'の枠':x.label)+'</span><b>'+(x.amount>0?'+':'')+x.amount+' SP</b></li>').join('');
 const frames=Object.entries(palettes).map(([key,label])=>{
  const owned=s.owned.includes(key),using=d.frame===key;
  const cost=owned?0:s.prices[key],left=cost-s.balance;
  const action=using?'使用中':owned?'着せ替える':left>0?'あと '+left+' SP':'交換する';
  return '<div class="item'+(using?' wearing':'')+'">'+portrait(d.avatar,key)+'<b>'+label+'</b><small>'+
   (owned?(key==='classic'?'標準装備':'交換済み'):n(cost)+' SP')+'</small>'+
   (can?'<button type="button" data-frame-choice="'+key+'"'+(using||left>0?' disabled':'')+'>'+action+'</button>':using?pill('使用中','green'):'')+'</div>';
 }).join('');
 return '<section class="card studio" id="studio">'+
  '<div class="wallet"><div><span>所持ポイント</span><strong>'+n(s.balance)+' <small>SP</small></strong></div>'+
  '<div><span>今週の獲得</span><b>'+s.earned+' / '+s.cap+' SP</b>'+meter(s.earned,s.cap)+'</div></div>'+
  (future?'<p class="opening">'+at(s.starts)+' からミッション達成でSPを獲得できます。</p>':'')+
  '<p id="style-feedback" role="status"></p>'+
  '<details id="shop"><summary>'+icon('compass',21)+' SPショップ <small>アイコン枠</small></summary>'+
  '<div class="frames">'+frames+'</div><small>公式サイト専用のSPで交換できます。交換した枠は何度でも着せ替えられます。</small></details>'+
  (lines?'<details><summary>'+icon('note',19)+' 最近のSP履歴</summary><ul class="transactions">'+lines+'</ul></details>':'')+'</section>';
}
function feedback(message){
 const status=document.getElementById('style-feedback');
 const box=document.getElementById('shop');
 if(!status||!box)return;
 status.textContent=message;
 box.open=true;
 document.getElementById('studio').scrollIntoView({block:'start'});
}
const headline=()=>mast('SURVIVOR LOG','自分の冒険記録','<p>今週のプレイ時間と<br>監視塔・討伐・称号の記録</p>');
const button=(action,label,symbol,style='primary')=>
 '<button type="button" class="'+style+'" data-action="'+action+'">'+icon(symbol,19)+label+'</button>';
const leave=()=>button('logout','ログアウト','logout','leave');
const notice='<p class="privacy">運営担当の管理者は、連携したキャラクターのプレイ記録を閲覧できます。</p>';
// Selection keys stay in memory only.
let rosterKeys=[];
function render(mode,markup,message){
 rosterKeys=[];frameOffer=null;
 document.body.className=mode;
 page.innerHTML=markup;
 document.getElementById('status').textContent=message;
 window.scrollTo(0,0);
}
function login(message=''){
 const msg=message?'<p class="notice" role="alert">'+esc(message)+'</p>':'';
 const form='<section class="card entry"><div class="head">'+title('person','マイページを開く')+pill('Discord連携','green')+'</div>'+msg+
  '<p>SINSEKAI IIに参加しているDiscordアカウントでログインしてください。</p>'+
  button('login','Discordでログイン','right','primary discord')+
  '<p class="trusted">'+icon('shield',18)+'<span>管理Botと連携済みなら、そのまま自分の記録が開きます。再連携は不要です。</span></p>'+notice+'</section>';
 const info='<aside class="glance"><h2>確認できる記録</h2><ul>'+
  [['clock','プレイ時間','曜日別・マップ別の内訳'],['flag','ミッション','今日と今週の達成状況'],['tower','監視塔と討伐','エリア別の解放数と討伐記録'],['medal','称号','次の称号までの条件']].map(([symbol,key,text])=>
  '<li>'+icon(symbol,23)+'<div><b>'+key+'</b><small>'+text+'</small></div></li>').join('')+'</ul></aside>';
 render('login',headline()+'<div class="bound gate">'+form+info+'</div>',message||'Discordでログインできます。');
}
function loading(message=''){
 const label=message||'本人の記録を確認しています';
 render('login',headline()+'<section class="bound card entry state"><div class="wait">'+
  '<span class="loader" aria-hidden="true"></span><h2>'+esc(label)+'</h2></div>'+leave()+'</section>',label);
}
function verified(a){
 if(!a||typeof a.username!=='string'||!a.username||a.username.length>64||
   typeof a.uid!=='string'||!/^[1-9][0-9]{16,18}$/.test(a.uid))return null;
 const display=typeof a.display==='string'&&a.display.length<=64&&a.display?a.display:a.username;
 const joined=typeof a.joined==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(a.joined)?date(a.joined):null;
 const titles=Array.isArray(a.titles)?a.titles.filter(s=>typeof s==='string'&&s.length<=120).slice(0,100):[];
 const b=a.book,num=n=>Number.isSafeInteger(n)&&n>=0;
 const book=b&&num(b.total)&&b.total>0&&b.total<=5000&&num(b.count)&&b.count<=b.total&&num(b.heads)&&
   (b.at===null||typeof b.at==='string'&&Number.isFinite(Date.parse(b.at)))?b:null;
 return {uid:a.uid,username:esc(a.username),display:esc(display),joined,titles,book,bossTitles:a.bossTitles,avatar:a.avatar,frame:a.frame};
}
function identity(a,linked){
 if(!a)return '';
 const roles=linked?'':earned(a.titles,a.bossTitles).html;
 return '<section class="card identity"><div class="head">'+title('person','Discordアカウント')+
  pill(linked?'ゲーム連携済み':'Discord認証済み','green')+'</div>'+
  '<div class="id-main"><div class="id-name"><b><bdi>'+a.display+'</bdi></b>'+
  '<span dir="ltr">@'+a.username+'</span></div>'+
  (a.joined?'<div class="joined"><small>サーバー参加日</small><b>'+a.joined+'</b></div>':'')+'</div>'+
  roles+
  '<details class="member-id"><summary>自分のDiscord IDを確認</summary>'+
  '<div><code>'+a.uid+'</code><button type="button" data-copy="id">コピー</button></div>'+
  '<small role="status"></small></details></section>';
}
const adminEntry=(admin,unlinked=false)=>admin===true?
 '<div class="admin-entry"><div class="bound"><p>'+(unlinked?'参加者の記録は、ご自身のゲーム連携前でも確認できます。':'連携済みの参加者を選んでプレイ記録を確認できます。')+'</p><button type="button" data-page="1">'+
 icon('shield',20)+'<span>管理者</span>参加者の記録を見る'+icon('right',19)+'</button></div></div>':'';
function setup(channel,account,admin=false){
 const a=verified(account);
 const go=typeof channel==='string'&&/^[1-9][0-9]{16,18}\/[1-9][0-9]{16,18}$/.test(channel)
  ?'<a href="https://discord.com/channels/'+channel+'" class="primary open-channel" target="_blank" rel="noopener noreferrer">マイプロフィールを開く'+icon('right',18)+'</a>'
  :'<p>チャンネルが見当たらない場合は、サーバー内で <b>!link</b> を使ってください。</p>';
 const steps='<section class="card entry initial"><div class="head">'+title('compass','ゲームと連携する')+pill('初回のみ')+'</div>'+
  '<p>プレイ時間やミッションを表示するには、サバイバーの登録が必要です。</p>'+
  '<ol><li>ARKでサーバーにログインします。</li><li>ゲームに入ったまま、Discordの「マイプロフィール」で<b>「連携確認・登録」</b>を開きます。</li><li>自分のサバイバー名とプレイヤー名を選び、<b>「自分のキャラクターとして連携」</b>を押します。</li></ol>'+
  go+'<p class="trusted">'+icon('shield',18)+'<span>登録すると、Discordアカウントとゲーム内の名前が管理者に通知されます。</span></p>'+notice+
  '<p>登録後、このタブに戻ると自動で確認します。画面が変わらない場合は下のボタンを押してください。</p>'+
  button('refresh','記録を確認する','refresh')+'</section>';
 const main=mast('SURVIVOR LOG','マイページ','<p>Discordでログイン済み<br>ゲーム連携は初回だけです。</p>',a?.avatar??null,a?.frame);
 const sideline='<div class="side-info">'+identity(a,false)+community(a?.book)+
  '<div class="change-account"><p>すでに連携した方は、ログインしたDiscordアカウントをご確認ください。</p>'+leave()+'</div></div>';
 render('login registering',adminEntry(admin,true)+main+'<div class="bound gate first-link">'+steps+sideline+'</div>',
  admin===true?'管理者として参加者の記録を確認できます。':'Discord認証済み。ゲームとの初回連携が必要です。');
}
function problem(type,step=''){
 const info={
  unlinked:['ゲーム連携が見つかりません','ゲームにログインしたまま、Discordの「マイプロフィール」で「連携確認・登録」を開くか、サーバー内で <b>!link</b> を使ってください。登録したら、ここで再確認できます。'],
  link:['連携の確認が必要です','連携先が重複しているか、記録に食い違いがあります。連携は解除せず、運営へご相談ください。'],
  missing:['プレイ記録を確認できません','連携先の記録がまだ届いていません。ゲームに参加し、記録が反映されてから再確認してください。'],
  member:['サーバーへの参加を確認できません','SINSEKAI IIのDiscordサーバーで参加手続きが済んでいるか、アカウントが合っているかを確認してください。'],
  busy:['ただいま混み合っています','少し時間をおいてから、再確認してください。'],
  failed:['記録を読み込めませんでした','接続を確認し、しばらくしてから再確認してください。']
 };
 let [name,text]=Object.hasOwn(info,type)?info[type]:info.failed;
 if(/^[ITU][0-9]{2,3}$/.test(step)){
  name=step.startsWith('T')?'Discordの認証を完了できませんでした':'Discordのアカウント確認が必要です';
  text='この画面からもう一度お試しください。解消しない場合は、運営に次の番号だけをお知らせください。<br><b>確認番号　'+step+'</b>';
 }
 render('login',headline()+'<section class="bound card entry state">'+title('compass',name)+'<p>'+text+'</p>'+
  button('refresh','再確認する','refresh')+leave()+'</section>',name);
}
function adminBar(name=''){
 return '<div class="bar admin-bar"><div class="bound"><span>'+icon('shield',19)+'管理者閲覧・読み取り専用</span>'+
  '<div class="tools">'+button('refresh','更新','refresh','refresh')+leave()+'</div></div>'+
  '<div class="admin-nav"><div class="bound">'+
  (name?'<bdi>'+esc(name)+'</bdi>'+button('roster','参加者一覧','right','back-list'):'')+
  button('home','自分のページ','person','back-home')+'</div></div></div>';
}
function adminProblem(type){
 const reasons={
  missing:['参加者の記録を開けません','連携状態や記録が変わった可能性があります。一覧から選び直してください。'],
  busy:['ただいま混み合っています','少し時間をおいてから、もう一度お試しください。'],
  failed:['記録を読み込めませんでした','接続を確認してから、もう一度お試しください。']
 };
 const [heading,detail]=Object.hasOwn(reasons,type)?reasons[type]:reasons.failed;
 render('admin',adminBar()+'<section class="bound card entry state"><h1>'+esc(heading)+'</h1><p>'+esc(detail)+'</p>'+
  button('roster','参加者一覧に戻る','right','primary back-list')+'</section>',heading);
}
function roster(rows,current,pages,total){
 const label=s=>typeof s==='string'&&s.length<=120;
 const validRow=r=>r&&typeof r.key==='string'&&/^[A-Za-z0-9_-]{43}$/.test(r.key)&&label(r.name)&&label(r.player);
 if(![current,pages,total].every(Number.isSafeInteger)||current<1||current>pages||total<0||
   !Array.isArray(rows)||rows.length>30||rows.length>total||!rows.every(validRow)||
   new Set(rows.map(r=>r.key)).size!==rows.length)return adminProblem('failed');
 const heading=mast('SURVIVOR LOG','参加者の記録','<p>サバイバーを選ぶと<br>冒険記録が開きます。</p>');
 const caption=(pages===1?'':'このページの')+'サバイバー名・プレイヤー名で検索';
 const search=rows.length?'<label class="roster-search" for="roster-filter">'+caption+
  '<input type="search" id="roster-filter" aria-controls="roster-list" autocomplete="off" spellcheck="false" maxlength="120" placeholder="名前を入力"></label>':'';
 const list=rows.map(({name,player},i)=>'<li><button type="button" data-row="'+i+'">'+icon('person',21)+
  '<span><b><bdi>'+esc(name||'サバイバー名未取得')+'</bdi></b><small>プレイヤー　<bdi>'+esc(player||'未取得')+
  '</bdi></small></span>'+icon('right',19)+'</button></li>').join('');
 const turn=(p,t)=>'<button type="button" data-page="'+p+'"'+(p<1||p>pages?' disabled':'')+'>'+t+'</button>';
 const pager=pages>1?'<nav aria-label="参加者一覧のページ" class="pager">'+turn(current-1,'前へ')+
  '<span>'+current+' / '+pages+' ページ</span>'+turn(current+1,'次へ')+'</nav>':'';
 const panel='<section class="bound card roster"><div class="head">'+title('person','連携済みの参加者')+
  pill('全'+n(total)+'人','green')+'</div><p class="privacy">5分間操作がないと自分のページに戻ります。</p>'+search+
  '<p id="roster-found" role="status">'+(rows.length?'':'表示できる参加者はいません。')+'</p>'+
  '<ul id="roster-list">'+list+'</ul>'+pager+'</section>';
 render('admin directory',adminBar()+heading+panel,'参加者一覧、全'+n(total)+'人。'+current+'ページ目。');
 rosterKeys=rows.map(r=>r.key);
}
page.addEventListener('input',event=>{
 if(event.target.id!=='roster-filter')return;
 const normalize=s=>s.normalize('NFKC').toLowerCase().trim();
 const query=normalize(event.target.value);
 let count=0;
 for(const item of page.querySelectorAll('#roster-list li')){
  item.hidden=!!query&&![...item.querySelectorAll('bdi')].some(b=>normalize(b.textContent).includes(query));
  if(!item.hidden)count++;
 }
 document.getElementById('roster-found').textContent=!query?'':count?count+'人が一致しました。':'一致する参加者がいません。';
});
function show(data,account,admin=false){record(data,account,admin,false);}
function inspect(data){record(data,null,false,true);}
function record(data,account,admin,reading){
 let d;
 try{d=MePacket.valid(data);}catch{return reading?adminProblem('failed'):problem('failed','I20');}
 const name=d.name||(reading?'参加者の記録':'自分の冒険記録');
 const bar=reading?adminBar(name):'<div class="bar"><div class="bound"><span>'+icon('shield',18)+'自分の記録</span>'+
  '<div class="tools">'+button('refresh','更新','refresh','refresh')+leave()+'</div></div></div>';
 const summary=mast('SURVIVOR LOG','<bdi>'+esc(name)+'</bdi>',
   '<p class="level">'+(d.level?'Lv. '+d.level:'Lv. 確認待ち')+'</p><p class="oneline">今週のプレイ<br><strong>'+dur(sum(d.week))+'</strong></p>',d.avatar??null,d.frame);
 const sections=[
  ['week','clock','今週'],['missions','flag','目標'],['tower','tower','監視塔'],
  ['boss','sword','討伐'],['roles','medal','称号'],['book','book','図鑑']
 ];
 const jump='<nav class="jump" aria-label="記録の項目">'+sections.map(([key,symbol,label])=>
  '<button type="button" data-to="'+key+'">'+icon(symbol,19)+label+'</button>').join('')+'</nav>';
 const cards='<div class="cards">'+activity(d)+missions(d)+towers(d.tower)+boss(d)+honors(d)+community(d.book)+'</div>';
 const foot='<div class="bottom"><div class="explain">'+(reading?'':notice)+leave()+'</div></div>';
 render(reading?'profile admin':'profile',bar+adminEntry(admin)+summary+'<div class="bound">'+overview(d)+studio(d,reading)+jump+cards+
  (reading?'':identity(verified(account),true))+foot+'</div>',reading?'管理者として参加者の記録を表示しました。':'本人の冒険記録を表示しました。');
 if(!reading&&wallet(d)&&typeof d.sp.ticket==='string')frameOffer=d.sp;
}
page.addEventListener('click',event=>{
 if(event.target.closest('a.open-channel')){
  window.dispatchEvent(new Event('profile-register'));return;
 }
 const b=event.target.closest('button');
 if(!b||b.disabled)return;
 if(b.dataset.frameChoice){
  const key=b.dataset.frameChoice,s=frameOffer;
  if(!s||!Object.hasOwn(palettes,key))return;
  const charge=s.owned.includes(key)?0:s.prices[key];
  if(charge>s.balance)return;
  const label=palettes[key];
  if(charge&&!window.confirm('「'+label+'」を '+charge+' SP で交換して使用しますか？\n残高 '+s.balance+' SP → '+(s.balance-charge)+' SP'))return;
  frameOffer=null;
  window.dispatchEvent(new CustomEvent('profile-frame',{detail:{frame:key,charge,ticket:s.ticket}}));
  return;
 }
 if(b.dataset.copy==='id'){
  const details=b.closest('.member-id');
  const number=details.querySelector('code').textContent;
  const note=details.querySelector('[role="status"]');
  if(!details.open||!/^[1-9][0-9]{16,18}$/.test(number))return;
  const fallback=()=>{note.textContent='番号を長押ししてコピーできます。';};
  try{navigator.clipboard.writeText(number).then(()=>{note.textContent='IDをコピーしました。';},fallback);}catch{fallback();}
  return;
 }
 const id=b.dataset.to;
 if(id){
  const section=document.getElementById(id);if(!section)return;
  section.tabIndex=-1;
  section.focus({preventScroll:true});
  section.scrollIntoView({block:'start'});
  return;
 }
 const action=b.dataset.action;
 if(b.dataset.row!==undefined){
  const key=rosterKeys[Number(b.dataset.row)];
  if(key)window.dispatchEvent(new CustomEvent('profile-inspect',{detail:key}));
 }else if(action==='roster'||b.dataset.page!==undefined){
  const detail=action==='roster'?0:Number(b.dataset.page);
  if(Number.isSafeInteger(detail)&&detail>=0)window.dispatchEvent(new CustomEvent('profile-roster',{detail}));
 }else if(['login','refresh','logout','home'].includes(action)){
  window.dispatchEvent(new Event('profile-'+action));
 }
});
window.ProfileUI=Object.freeze({login,loading,problem,show,setup,roster,inspect,adminProblem,feedback});
login();
})();
