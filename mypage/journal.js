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
const palettes={classic:'標準',ocean:'蒼海',forest:'翠林',dusk:'夕映え',rookie:'旅立ち',atlas:'万象の記録',gamma:'竜翼 γ',beta:'竜翼 β',alpha:'竜翼 α'};
const unlocks={rookie:'初めての冒険',atlas:'みんなの図鑑',gamma:'ドラソラック γ',beta:'ドラソラック β',alpha:'ドラソラック α'};
let medallionId=0;
function portrait(src,frame){
 const p=Object.hasOwn(palettes,frame)?frame:'classic';
 const match=typeof src==='string'&&src.length<=16384&&/^data:image\/(webp|png);base64,([a-zA-Z0-9+/]+={0,2})$/.exec(src);
 const valid=match&&match[2].length%4===0&&match[2].length>=24&&
   (match[1]==='png'?match[2].startsWith('iVBORw0KGgo'):match[2].startsWith('UklGR')&&match[2].slice(11,16)==='XRUJQ');
 const image=valid?'<img class="portrait-icon" alt="Discordアイコン" width="128" height="128" src="'+src+'">':'';
 const id='sigil'+(++medallionId);
 const fill='url(#'+id+'g)',tint='url(#'+id+'e)',edge='var(--rim)';
 const dragon=['gamma','beta','alpha'].includes(p);
 const leaves=['forest','rookie','atlas'].includes(p);
 const glint='<path d="M0 -5 1.2 -1.2 4.6 0 1.2 1.2 0 5 -1.2 1.2 -4.6 0 -1.2 -1.2Z"/>';
 const side=dragon?
  '<path d="M31 69Q20 43 2 33L12 61 3 57 14 81 7 79 25 110 32 105Z" fill="'+fill+'"/><path d="M28 70 9 44 23 76 11 65 23 91 15 86 26 103Z" fill="'+tint+'" stroke-width="1"/><path d="M27 86Q23 61 17 57M25 83 20 79" fill="none" stroke="var(--trim)" stroke-width="1.5"/>':
  leaves?
  '<path d="M49 151Q12 128 18 77" fill="none" stroke-width="4"/>'+[0,1,2,3,4].map(i=>'<g transform="rotate('+(-12*i)+' 90 90)"><path d="M19 95Q6 88 11 70 22 80 19 95Z" fill="'+fill+'" stroke-width="1.4"/><path d="M18 94Q16 86 14 81" stroke-width="1" fill="none"/></g>').join(''):
  p==='ocean'?
  '<path d="M40 143Q4 117 8 86Q11 67 22 74Q28 82 18 85 22 81 17 80Q8 84 25 109Q23 102 28 97Q26 118 40 143Z" fill="'+tint+'"/><path d="M14 101Q19 117 30 128" stroke-width="2.5" stroke="var(--trim)" fill="none"/>':
  '<path d="M37 139Q17 123 13 99L24 108 18 84Q38 95 37 139Z" fill="'+fill+'"/><path d="M34 132 22 93 24 109 18 106Z" stroke-width=".75" fill="'+tint+'"/>';
 const crest=p==='dusk'?'<g fill="'+fill+'">'+Array.from({length:11},(_,i)=>'<path transform="rotate('+(i*10-50)+' 90 90)" d="M87 21 90 '+(i%2?6:11)+' 93 21Z"/>').join('')+'</g>':
  dragon?'<path d="M60 25 62 6 80 19 90 2 100 19 118 6 120 25 106 31 90 24 74 31Z" fill="'+fill+'"/>':
  '<path d="M59 26 65 16 81 18 90 6 99 18 115 16 121 26Q90 21 59 26Z" fill="'+fill+'"/>';
 const seal='<path d="M90 5 103 20 90 33 77 20Z" fill="'+fill+'"/><path d="M90 10 98 20 90 28 82 20Z" fill="'+tint+'" stroke-width="1.2"/><path d="M90 12 90 21 83 20Z" fill="#fff" stroke="none" opacity=".7"/>';
 const outer='<path d="M55 139Q90 157 125 139L135 146Q115 152 107 162L90 174 73 162Q65 152 45 146Z" fill="'+fill+'"/>'+
 '<path d="M45 136 79 151 69 160 39 147 47 145Z M135 136 101 151 111 160 141 147 133 145Z" fill="'+tint+'"/>'+
 '<path d="M71 145Q90 152 109 145L104 163 90 172 76 163Z" fill="'+edge+'" stroke="'+fill+'" stroke-width="2.6"/>'+
 '<path d="M82 153H89 M91 153H98 M82 163H89 M91 163H98 M85.5 153V163M94.5 153V163" stroke="var(--trim)" stroke-width="2.3" stroke-linecap="square" fill="none"/>';
 const studs=[-75,-54,-32,32,54,75].map(a=>'<path transform="rotate('+a+' 90 90)" d="M90 17 92.3 21 90 25 87.7 21Z" fill="var(--trim)" stroke-width=".4"/>').join('');
 return '<div class="portrait" data-frame="'+p+'"><div class="portrait-face">'+icon('compass',56)+image+'</div>'+
  '<svg class="portrait-rim" viewBox="0 0 180 180" aria-hidden="true"><defs>'+
  '<linearGradient id="'+id+'g" x2=".3" y2="1"><stop stop-color="#fffbe7"/><stop offset=".22" stop-color="var(--trim)"/><stop offset=".47" stop-color="#bb793b"/><stop offset=".65" stop-color="#fff0bb"/><stop offset="1" stop-color="#b27739"/></linearGradient>'+
  '<linearGradient id="'+id+'e" x2=".25" y2="1"><stop stop-color="var(--shine)"/><stop offset=".68" stop-color="var(--jewel)"/><stop offset="1" stop-color="var(--rim)"/></linearGradient>'+
  '</defs><g stroke="'+edge+'" stroke-width="2.2" stroke-linejoin="round">'+crest+
  '<circle cx="90" cy="90" r="69" fill="none" stroke-width="16"/><circle cx="90" cy="90" r="69" fill="none" stroke="'+fill+'" stroke-width="12"/>'+
  '<circle cx="90" cy="90" r="69" fill="none" stroke="'+edge+'" stroke-width="8"/><circle cx="90" cy="90" r="69" fill="none" stroke="'+tint+'" stroke-width="5"/>'+
  studs+side+'<g transform="translate(180 0) scale(-1 1)">'+side+'</g>'+seal+outer+
  '<g stroke="none" fill="#fff9d5"><g transform="translate(42 40)">'+glint+'</g><g transform="translate(143 133) scale(.72)">'+glint+'</g></g></g></svg></div>';
}
function catalogue45(a){
 if(!a)return '';
 return '<section class="bound card studio try45"><details><summary>'+icon('compass')+'アイコン枠を試着する <small>全9種</small></summary>'+
 '<div class="frames">'+Object.entries(palettes).map(([k,label])=>'<button type="button" data-try="'+k+'" class="item" aria-pressed="'+(k==='classic')+'">'+portrait(a.avatar,k)+'<b>'+label+'</b></button>').join('')+'</div><small>タップすると上のアイコンに試着できます。保存にはゲーム連携と枠の獲得が必要です。</small></details></section>';
}
function mast(tag,heading,sub,avatar,frame){
 const member=avatar!==undefined;
 const art=member?portrait(avatar,frame):'<img src="/crew/scenes/guide.webp" width="1536" height="1024" alt="" fetchpriority="high">';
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
const whole=x=>Number.isSafeInteger(x)&&x>=0&&x<1e9;
function wallet(d){
 const s=d.sp;
 if(!s||!whole(s.balance)||!whole(s.earned)||!whole(s.cap)||s.earned>s.cap||!s.cap||
  !Number.isFinite(Date.parse(s.starts))||!Array.isArray(s.rows)||![5,6,7].includes(s.rows.length)||
  !s.rows.every(x=>x&&typeof x.label==='string'&&whole(x.sp)&&whole(x.goal)&&x.goal&&whole(x.current)&&(x.id==='towers'?x.unit==='基':['分','日'].includes(x.unit))&&typeof x.paid==='boolean')||
  !Array.isArray(s.owned)||!s.owned.includes('classic')||!s.owned.includes(d.frame)||
  !Object.keys(palettes).filter(k=>!unlocks[k]).every(k=>whole(s.prices?.[k]))||s.prices.classic!==0)return null;
 // A profile requested during rollout can still have the retired seventh row.
 const retired=s.rows.find(x=>x.id==='towers');
 if(retired){
  const rows=s.rows.filter(x=>x.id!=='towers');
  if(rows.length!==6||s.rows.length!==7||s.cap!==500||retired.sp!==40)return null;
  const earned=s.earned-(retired.paid?retired.sp:0),cap=s.cap-retired.sp;
  return whole(earned)&&earned<=cap?{...s,rows,earned,cap}:null;
 }
 return s.rows.length===7?null:s;
}
function missions(d){
 const sp=wallet(d),rows=sp?sp.rows:personalGoals(d).rows;
 const live=sp&&Date.parse(d.at)>=Date.parse(sp.starts),q=sp?.challenge;
 const done=rows.filter(x=>x.paid||x.current>=x.goal).length+(q?.assist?1:0);
 const cell=({id,label,goal,current,unit,sp:bonus,paid})=>{
  const left=goal-current;
  const value=v=>unit==='分'?dur(v):v+unit;
  const state=paid?'獲得済み':left<=0?(sp?'集計中':'達成'):'あと '+value(left);
  const sides=id==='both'&&Array.isArray(q?.worlds)&&q.worlds.length===2&&q.worlds.every(whole);
  const desc=sides?'Astraeos '+dur(q.worlds[0])+' ・ Dragontopia '+dur(q.worlds[1]):value(current)+' / '+value(goal);
  return '<div class="goal task"><div><b>'+esc(label)+'</b>'+(sp?pill('+'+bonus+' SP',paid?'green':''):'')+'</div>'+
   meter(Math.min(current,goal),goal)+'<div class="task-caption"><small>'+desc+'</small><small>'+state+'</small></div></div>';
 };
 const group=(symbol,name,part,extra='',open=false)=>{
  const count=part.filter(x=>x.paid||x.current>=x.goal).length+(extra&&q?.assist?1:0);
  return '<details class="category45"'+(open?' open':'')+'><summary>'+icon(symbol,21)+'<span>'+name+'</span><small>'+count+' / '+(part.length+Number(!!extra))+'</small></summary>'+
   '<div>'+part.map(cell).join('')+extra+'</div></details>';
 };
 const banner=pill(sp&&!live?short(sp.starts)+' 開始':done+' / '+(rows.length+Number(!!q))+' 達成','green');
 let extra='';
 if(q){
  const task=(label,bonus,desc,earned)=>'<div class="goal task"><div><b>'+label+'</b>'+pill(earned?'獲得済み':bonus,earned?'green':'')+'</div><small>'+desc+'</small></div>';
  const medals=['gamma','beta','alpha'].filter(k=>sp.owned.includes(k)).map(k=>palettes[k].slice(-1)).join('・');
  extra=task('新人と遠征','+30 SP','掲示板で新人と案内役が組んで洞窟を攻略。2人の報告を運営が確認すると、双方に週1回付与。',q.assist)+
   '<h4>記念のアイコン枠</h4>'+
   task('初めての冒険','旅立ち','初参加から14日以内に2日プレイ'+(whole(q.starterDays)?'　'+q.starterDays+' / 2日':''),sp.owned.includes('rookie'))+
   task('みんなの図鑑','万象の記録','図鑑が新しい達成率の節目を迎えた週に参加'+(Array.isArray(q.book)&&q.book.length?'　'+q.book.filter(whole).join('・')+'%':''),sp.owned.includes('atlas'))+
   task('ドラソラック初討伐','竜翼 γ・β・α','認定された難易度ごとに解放'+(medals?'　獲得 '+medals:''),['gamma','beta','alpha'].every(k=>sp.owned.includes(k)));
 }
 return '<section class="card" id="missions"><div class="head">'+title('flag','ミッション')+banner+'</div>'+
 group('clock','デイリーミッション',rows.slice(0,1),'',true)+
 group('flag','ウィークリーミッション',rows.slice(1,5))+
 (q?group('compass','チャレンジ',rows.slice(5),extra):'')+'</section>';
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
 const tiles=special=>Object.entries(palettes).filter(([k])=>special===Object.hasOwn(unlocks,k)).map(([key,label])=>{
  if(special&&!s.owned.includes(key))return '<div class="item locked">'+portrait(d.avatar,key)+'<b>'+label+'</b><small>'+unlocks[key]+'で解放</small></div>';
  const owned=s.owned.includes(key),using=d.frame===key;
  const cost=owned?0:s.prices[key],left=cost-s.balance;
  const action=using?'使用中':owned?'着せ替える':left>0?'あと '+left+' SP':'交換する';
  return '<div class="item'+(using?' wearing':'')+'">'+portrait(d.avatar,key)+'<b>'+label+'</b><small>'+
   (owned?(key==='classic'?'標準装備':special?'獲得済み':'交換済み'):n(cost)+' SP')+'</small>'+
   (can?'<button type="button" data-frame-choice="'+key+'"'+(using||left>0?' disabled':'')+'>'+action+'</button>':using?pill('使用中','green'):'')+'</div>';
 }).join('');
 return '<section class="card studio" id="studio">'+
  '<div class="wallet"><div><span>所持ポイント</span><strong>'+n(s.balance)+' <small>SP</small></strong></div>'+
  '<div><span>今週の獲得</span><b>'+s.earned+' / '+s.cap+' SP</b>'+meter(s.earned,s.cap)+'</div></div>'+
  (future?'<p class="opening">'+at(s.starts)+' からミッション達成でSPを獲得できます。</p>':'')+
  '<p id="style-feedback" role="status"></p>'+
  '<details id="shop"><summary>'+icon('compass',21)+' SPショップ <small>アイコン枠</small></summary>'+
  '<div class="frames">'+tiles(false)+'</div>'+
  (s.challenge?'<h3>冒険の記念枠</h3><div class="frames special">'+tiles(true)+'</div>':'')+
  '<small>所持済みの枠は無料で着せ替えられます。</small></details>'+game45(s,reading)+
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
 rosterKeys=[];frameOffer=null;board45State=null;quote45=null;setup45Ticket=null;clear45();
 document.body.className=mode;
 page.innerHTML=markup;
 document.getElementById('status').textContent=message;
 window.scrollTo(0,0);
}
function login(message=''){
 const msg=message?'<p class="notice" role="alert">'+esc(message)+'</p>':'';
 const form='<section class="card entry"><div class="head">'+title('person','マイページを開く')+pill('Discord連携','green')+'</div>'+msg+
  '<p>SINSEKAI IIに参加しているDiscordアカウントでログインしてください。</p>'+
  '<label class="device-return"><input id="device-return" type="checkbox" autocomplete="off"><span>この端末で次回から自動ログイン<small>ご本人専用のブラウザでのみ選んでください。マイページからログアウトすると解除されます。</small></span></label>'+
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
 render('login registering',adminEntry(admin,true)+main+(admin===true?boardEntry(true)+setupBox45():'')+catalogue45(a)+'<div class="bound gate first-link">'+steps+sideline+'</div>',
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
 render(reading?'profile admin':'profile',bar+adminEntry(admin)+summary+'<div class="bound">'+overview(d)+studio(d,reading)+(reading?'':boardEntry(admin)+(admin===true?setupBox45():''))+jump+cards+
  (reading?'':identity(verified(account),true))+foot+'</div>',reading?'管理者として参加者の記録を表示しました。':'本人の冒険記録を表示しました。');
 if(!reading&&wallet(d)&&typeof d.sp.ticket==='string')frameOffer=d.sp;
}
page.addEventListener('click',event=>{
 if(event.target.closest('a.open-channel')){
  window.dispatchEvent(new Event('profile-register'));return;
 }
 const b=event.target.closest('button');
 if(!b||b.disabled)return;
 if(b.dataset.board)return board45Click(b);
 if(b.dataset.game)return marketClick45(b);
 if(b.dataset.try&&Object.hasOwn(palettes,b.dataset.try)){
  const hero=page.querySelector('.survivor > .portrait');
  if(!hero)return;
  const thumb=b.querySelector('.portrait').cloneNode(true);
  hero.outerHTML=portrait(thumb.querySelector('img')?.src,b.dataset.try);
  for(const item of page.querySelectorAll('[data-try]'))item.setAttribute('aria-pressed',String(item===b));
  page.querySelector('.survivor').scrollIntoView({block:'center'});return;
 }
 if(b.dataset.frameChoice){
  const key=b.dataset.frameChoice,s=frameOffer;
  if(!s||!Object.hasOwn(palettes,key))return;
  if(Object.hasOwn(unlocks,key)&&!s.owned.includes(key))return;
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
// The server issues ephemeral choices. No roster, requests or selection keys go into URLs or storage.
let board45State=null;
const board45Topics={cave:'洞窟を攻略',boss:'ボスに挑戦',tame:'テイムを手伝って',build:'建築を手伝って',tower:'監視塔を巡る',trade:'物資の交換を相談',learn:'新人として洞窟の案内を依頼',guide:'新人を洞窟に案内'};
const board45Labels={join:'同行する',leave:'参加を辞退',cancel:'募集を取り消す',confirm:'攻略を報告',approve:'2人に各30 SP付与',decline:'見送る'};
const board45Result={make:'募集を掲載しました。',join:'参加しました。',leave:'参加を取り消しました。',cancel:'募集を取り消しました。',confirm:'攻略の報告を受け付けました。',approve:'2人に各30 SPを付与しました。',decline:'今回は付与を見送りました。'};
const board45Err={newbie:'新人は初回プレイから14日間、案内役は15日目以降です。週1回までの報酬と対象期間も確認してください。',ineligible:'週の支給済み記録または参加条件を確認してください。2人とも今回の付与はありません。',changed:'募集内容が変わりました。最新の一覧で確認してください。',link:'ゲーム連携とサバイバー名を確認してください。',limit:'同じ時刻に参加できるのは1件です。出発前の予定は3件までです。',time:'現在から7日以内の出発時刻を選んでください。'};
const board45Btn=(a,label,i='',klass='')=>'<button type="button" class="'+klass+'" data-board="'+a+'" data-index="'+i+'">'+label+'</button>';
const boardEntry=admin=>'<div class="bound board-entry">'+board45Btn('list',icon('flag',22)+'<span>遠征掲示板<small>仲間を募集・お手伝いを依頼'+(admin?'・達成を審査':'')+'</small></span>'+icon('right',18))+'</div>';
const board45When=x=>at(new Date(x*1000).toISOString());
function board(r){
 const top='<div class="bar"><div class="bound">'+button('home','マイページへ','person','refresh')+
  board45Btn('list',icon('refresh',18)+' 更新','','refresh')+leave()+'</div></div>';
 const token=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{43}$/.test(s);
 const number=x=>Number.isSafeInteger(x)&&x>0&&x<4102444800;
 const ok=r?.ok===true&&r.view==='board'&&token(r.ticket)&&number(r.now)&&number(r.page)&&number(r.pages)&&
  (r.me===null||typeof r.me==='string')&&Array.isArray(r.rows)&&r.rows.length<=12&&r.rows.every(x=>
  x&&token(x.key)&&typeof x.host==='string'&&(x.guest===null||typeof x.guest==='string')&&number(x.slot)&&
  Object.hasOwn(board45Topics,x.topic)&&['A','D'].includes(x.world)&&[0,1,2].includes(x.reports)&&
  Array.isArray(x.actions)&&x.actions.every(a=>typeof a==='string'&&Object.hasOwn(board45Labels,a)));
 if(!ok){
  const note=Object.hasOwn(board45Err,r?.error)?board45Err[r.error]:'処理結果を確認できませんでした。再操作の前に一覧を更新してください。';
  render('board',top+'<section class="bound card state"><h1>遠征掲示板</h1><p role="alert">'+esc(note)+'</p>'+board45Btn('list','一覧を確認','','primary')+'</section>',note);
  board45State=null;return;
 }
 const msg=Object.hasOwn(board45Result,r.action)?board45Result[r.action]:'';
 const row=(x,i)=>{
  const pair=!!x.guest, aid=['guide','learn'].includes(x.topic), started=x.slot<=r.now;
  const done=x.decision==='approve'?'支給済み':x.decision==='decline'?'見送り':'';
  const status=done||(!pair?'あと1人':!started?'募集終了':!aid?'出発済み':x.reports===2?'審査待ち':'報告 '+x.reports+' / 2');
  const buttons=x.actions.map(a=>board45Btn(a,board45Labels[a],i,['cancel','leave','decline'].includes(a)?'leave':'primary')).join('');
  const details=x.actions.includes('approve')?'<p>同じマップでの同時接続 '+(number(x.overlap)?x.overlap+'分':'記録なし')+'。洞窟攻略は別途確認してください。</p>':
   !pair&&aid&&!x.actions.includes('join')&&!x.mine&&r.me?'<p>今回の同行条件を満たしていません。</p>':'';
  return '<article class="card"><div class="head"><b>'+board45When(x.slot)+'　'+(x.world==='A'?'Astraeos':'Dragontopia')+'</b>'+
    pill(status,done||!pair?'green':'')+'</div><h3>'+esc(board45Topics[x.topic])+'</h3>'+
    '<p>募集　<bdi>'+esc(x.host)+'</bdi>'+(pair?'<br>同行　<bdi>'+esc(x.guest)+'</bdi>':'')+'</p>'+details+
    (buttons?'<div class="board-acts">'+buttons+'</div>':'')+'</article>';
 };
 const group=(heading,items,empty='')=>items.length||empty?'<section><h2>'+heading+'</h2><div class="board-grid">'+(items.join('')||'<p>'+empty+'</p>')+'</div></section>':'';
 const review=[],mine=[],available=[];
 r.rows.forEach((x,i)=>(x.mine?mine:x.guest?review:available).push(row(x,i)));
 const option=(key,label)=>'<option value="'+key+'">'+esc(label)+'</option>';
 const slots=Array.from({length:336},(_,i)=>(Math.floor(r.now/1800)+1+i)*1800);
 const select=(id,label,opts)=>'<label>'+label+'<select id="board-'+id+'">'+opts+'</select></label>';
 const create=r.me?'<details class="board-make card"><summary>募集・依頼を作る</summary><div>'+
   select('topic','目的',Object.entries(board45Topics).map(([k,v])=>option(k,v)).join(''))+
   select('world','マップ',option('A','Astraeos')+option('D','Dragontopia'))+
   select('day','出発日',[...new Set(slots.map(s=>board45When(s).slice(0,5)))].map((d,i)=>option(i,d)).join(''))+
   select('time','時刻',Array.from({length:48},(_,i)=>option(i,String(i>>1).padStart(2,'0')+':'+(i%2?'30':'00'))).join(''))+
   '</div><p>募集・同行時にサバイバー名を表示します。合流場所や詳細はゲーム内でご相談ください。</p>'+
   '<p id="board-note" role="alert"></p>'+board45Btn('make','内容を確認','','primary')+'</details>':'';
 const pageBar=r.pages>1?'<nav class="pager" aria-label="募集一覧">'+(r.page>1?board45Btn('prev','前へ'):'')+
  '<span>'+r.page+' / '+r.pages+'</span>'+(r.page<r.pages?board45Btn('next','次へ'):'')+'</nav>':'';
 const intro='<div class="bound board-body"><div class="eyebrow">EXPEDITIONS</div><h1>遠征掲示板</h1>'+
  '<p>2人で出発する仲間を探せます。'+(r.me?'':'管理者として審査できます。募集と同行にはゲーム連携が必要です。')+'</p>'+
  (msg?'<p class="board-result" role="status">'+msg+'</p>':'')+
  '<details class="board-help"><summary>新人と遠征　各30 SP・週1回</summary><p>初回プレイから14日以内の新人と15日目以降の案内役が「新人」の募集で洞窟を攻略。出発から72時間以内に2人がそれぞれ報告し、7日以内に運営が確認すると、出発した週の報酬が入ります。日付は出発日基準です。</p></details>';
 render('board',top+intro+create+group('運営の確認待ち',review)+group('自分の予定と結果',mine)+group('同行者を募集中',available,r.pages===1?'現在、募集中の遠征はありません。':'')+pageBar+'</div>',msg||'遠征掲示板を表示しました。');
 board45State={...r,slots};
 if(r.me){
  const dateField=document.getElementById('board-day'),timeField=document.getElementById('board-time');
  const refresh=()=>{
   const d=dateField.options[dateField.selectedIndex].textContent;
   timeField.innerHTML=slots.filter(s=>board45When(s).slice(0,5)===d).map(s=>option(s,board45When(s).slice(6))).join('');
  };
  dateField.addEventListener('change',refresh);
  refresh();
 }
}
function board45Click(b){
 const action=b.dataset.board,s=board45State;
 const send=detail=>window.dispatchEvent(new CustomEvent('profile-board',{detail}));
 if(action==='list')return send({action,page:1});
 if(!s)return;
 if(action==='prev'||action==='next')return send({action:'list',page:s.page+(action==='next'?1:-1)});
 const req={action,ticket:s.ticket};
 let message='';
 if(action==='make'){
  const value=k=>document.getElementById('board-'+k).value;
  Object.assign(req,{slot:Number(value('time')),topic:value('topic'),world:value('world'),share:true});
  if(!s.slots.includes(req.slot))return;
  message=board45Topics[req.topic]+'　'+(req.world==='A'?'Astraeos':'Dragontopia')+' '+board45When(req.slot)+'\n連携済みの参加者に「'+s.me+'」の名前を表示して募集しますか？';
 }else{
  const x=s.rows[Number(b.dataset.index)];
  if(!x||!x.actions.includes(action))return;
  req.key=x.key;
  if(action==='join')req.share=true;
  message=board45Topics[x.topic]+'　'+board45When(x.slot)+'\n'+({
   join:'募集主と運営に「'+s.me+'」の名前を表示して参加しますか？',
   cancel:'この募集を取り消しますか？',leave:'この遠征への参加を辞退しますか？',
   confirm:'2人で洞窟を攻略したことを運営に報告しますか？',
   approve:x.host+' と '+x.guest+' の洞窟攻略を確認し、各30 SPを付与しますか？',
   decline:'この2人の報酬を見送りますか？'
  })[action];
 }
 if(window.confirm(message))send(req);
}

const gameHost45='sinsekai-ii-market.prettycacao4.chatgpt.site';
let setup45Ticket=null, quote45=null, hideKey45=null;
const setupBox45=()=>'<div class="board-entry bound setup45"><button type="button" data-game="settings">'+icon('shield')+'<span>ショップ接続設定<small>管理者専用 ・ 9cの接続状況とゲーム用の鍵</small></span></button><div class="market-result" id="settings45" role="status"></div></div>';
const gameButton45=(action,text)=>'<button type="button" class="game45-btn" data-game="'+action+'">'+text+'</button>';
function game45(s,reading){
 if(reading||!s.ticket||!s.shop||!['read','live'].includes(s.shop.state))return '';
 return '<details id="coins45"><summary>'+icon('note',21)+'ゲーム内ショップ <small>Shop &amp; Auctions</small></summary>'+
 '<p>1日1回、10 SPを10コインに交換できます。ゲームからログアウトして5分以上たってからお試しください。</p>'+
 (s.shop.held?'<p class="warning45">10 SPを保留中です。残高を読み込むと取引結果を再確認します。</p>':'')+
 gameButton45('read','残高と取引履歴を見る')+'<div id="market45" class="market-result" role="status"></div></details>';
}
function clear45(){
 if(hideKey45!==null){clearTimeout(hideKey45);hideKey45=null;}
 const k=document.getElementById('secret45');
 if(k&&k.tagName==='INPUT'){k.value='';k.parentElement.replaceChildren('鍵を隠しました。');}
}
function result45(kind,r){
 const setup=kind==='settings'||kind==='reveal';
 const root=document.getElementById(setup?'settings45':'market45');
 if(!root)return;
 const msg={changed:'記録が変わったか、確認時間が過ぎました。ページを更新してください。',pending:'結果を照合中です。再交換せず、90秒以上たってから残高を確認してください。',funds:'10 SP以上が必要です。',missing:'ゲーム口座を確認できません。接続済みのマップで一度ゲームにログインしてください。',limit:'本日の交換は完了しています。',online:'ゲームを終了して5分以上たってから再確認してください。',off:'現在、交換を停止しています。',sync:'ゲームで口座を同期してから再確認してください。',orders:'ゲーム内で処理中の注文が完了してから再確認してください。'};
 if(!setup&&kind==='exchange'){
  const box=document.getElementById('coins45');
  if(box){box.open=true;box.scrollIntoView({block:'center'});}
 }
 if(!r?.ok){
  root.textContent=Object.hasOwn(msg,r?.error)?msg[r.error]:'通信結果を確認できません。時間をおいてもう一度確認してください。';return;
 }
 if(setup){
  if(r.view!=='settings'||r.host!==gameHost45||!whole(r.maps))return;
  if(kind==='settings'&&typeof r.ticket==='string'&&/^[a-zA-Z0-9_-]{43}$/.test(r.ticket)){
   setup45Ticket=r.ticket;
   root.innerHTML='<h3>接続先を確認しました</h3><p>9c ・ 通信版 8　過去24時間に記録したサーバー数 '+r.maps+'</p><p>両マップの管理画面で「Cluster market」に同じURLと鍵を入力してください。</p>'+
    '<div class="config45"><code>https://'+gameHost45+'</code>'+gameButton45('host','URLをコピー')+'</div>'+
    '<div id="key45">'+gameButton45('reveal','ゲーム用の鍵を表示')+'</div><small>鍵は60秒後、または別のタブに移ると隠れます。第三者には共有しないでください。</small>';
  }else if(kind==='reveal'&&typeof r.secret==='string'&&/^[a-f0-9]{48}$/.test(r.secret)){
   const box=document.getElementById('key45');if(!box)return;
   box.innerHTML='<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="ゲーム専用の鍵" id="secret45" readonly>'+gameButton45('copy','鍵をコピー')+gameButton45('hide','隠す');
   document.getElementById('secret45').value=r.secret;
   r.secret='';hideKey45=setTimeout(clear45,60000);
  }
  return;
 }
 if(r.view!=='shop'||typeof r.balance!=='string'||!/^\d+\.\d{2}$/.test(r.balance)||!whole(r.available)||!Array.isArray(r.moves)||!Array.isArray(r.trades))return;
 const role={received:'受取',sent:'送金',won:'当選',spin:'抽選',bought:'購入',sold:'売却'};
 const kinds={shop:'ショップ',auction:'競売',want:'依頼',admin:'運営店',buyback:'買取',lotto:'宝くじ',wheel:'ルーレット',wheel_pending:'ルーレット処理中',send:'送金'};
 const list=(a,t)=>'<ul class="transactions">'+(a.slice(0,5).map(x=>{
  const value=t?x.coins:x.delta;if(value!==null&&(typeof value!=='string'||!/^-?\d+\.\d{2}$/.test(value)))return '';
  if(!Number.isSafeInteger(x.at)||x.at<0||x.at>=4102444800)return '';
  const name=t?(Object.hasOwn(kinds,x.kind)?kinds[x.kind]:'取引')+' '+(Object.hasOwn(role,x.role)?role[x.role]:''):Number(value)<0?'出金':'入金';
  return '<li><small>'+at(x.at*1000)+'</small><span>'+name+'</span><b>'+(value===null?'現物':esc(value))+'</b></li>';
 }).join('')||'<li>まだ記録はありません。</li>')+'</ul>';
 const eligible=kind==='read'&&r.state==='live'&&r.can===true&&!r.held&&r.available>=10&&frameOffer;
 if(eligible)quote45={ticket:frameOffer.ticket,available:r.available};
 root.innerHTML=(r.paid===true?'<p class="success45">10 SPを10コインに交換しました。次のゲームログイン時にご確認ください。</p>':'')+
 '<div class="game-total"><b>'+esc(r.balance)+' コイン</b><small>利用可能 '+n(r.available)+' SP</small></div>'+
 (eligible?gameButton45('exchange','10 SPを10コインに交換'):Object.hasOwn(msg,r.reason)?'<p>'+msg[r.reason]+'</p>':'')+
 '<h3>最近の入出金</h3>'+list(r.moves,false)+'<h3>最近の取引</h3>'+list(r.trades,true);
}
async function marketClick45(b){
 const action=b.dataset.game;
 if(action==='hide')return clear45();
 if(action==='host'||action==='copy'){
  const value=action==='host'?'https://'+gameHost45:document.getElementById('secret45')?.value;
  if(!value)return;
  try{await navigator.clipboard.writeText(value);b.textContent='コピー済み';}
  catch{b.textContent='長押しでコピーできます';}return;
 }
 let v=null;
 if(action==='settings'){clear45();setup45Ticket=null;v={op:'settings',action:'status'};}
 else if(action==='reveal'&&setup45Ticket){
  v={op:'settings',action,ticket:setup45Ticket};setup45Ticket=null;
 }else if(action==='read'&&frameOffer){
  quote45=null;v={op:'shop',action,ticket:frameOffer.ticket};
 }else if(action==='exchange'&&quote45&&quote45.ticket===frameOffer?.ticket){
  if(!window.confirm('10 SPをゲーム内の10コインに交換しますか？\n残高 '+quote45.available+' SP → '+(quote45.available-10)+' SP\n1日1回限定です。交換は取り消せません。'))return;
  v={op:'shop',action,ticket:quote45.ticket,sp:10,coins:10};
  quote45=null;frameOffer=null;
 }
 if(v)window.dispatchEvent(new CustomEvent('profile-market',{detail:{kind:action,v}}));
}
function pending45(kind){
 if(kind==='reveal'){
  const k=document.getElementById('key45');if(k)k.textContent='管理者の権限を確認しています…';return;
 }
 const root=document.getElementById(kind==='settings'?'settings45':'market45');
 if(root)root.textContent='接続を確認しています…';
}
if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')clear45();});

window.ProfileUI=Object.freeze({board,result45,pending45,login,loading,problem,show,setup,roster,inspect,adminProblem,feedback});
login();
})();
