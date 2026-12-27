'use strict';
const MePacket=(()=>{
 function valid(d){
  const num=(n,max=1e9)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  const str=s=>typeof s==='string'&&s.length<=120;
  const stamp=s=>str(s)&&Number.isFinite(Date.parse(s));
  const nil=(v,test)=>v===null||test(v);
  const series=(arr,n,ok)=>Array.isArray(arr)&&arr.length===n&&arr.every(ok);
  const limits=[20,20,20,20,4];
  const checks=d&&d.v===1&&stamp(d.at)&&nil(d.name,str)&&nil(d.level,n=>num(n,10000))&&
   nil(d.xp,x=>typeof x==='string'&&/^\d{1,17}$/.test(x))&&nil(d.save,stamp)&&nil(d.first,stamp)&&nil(d.last,stamp)&&
   ['eos','admin','legacy','self'].includes(d.link)&&num(d.total)&&num(d.days)&&series(d.week,7,n=>num(n,1440))&&
   series(d.maps,2,n=>num(n,10080))&&nil(d.events,a=>series(a,3,n=>num(n)))&&
   Array.isArray(d.titles)&&d.titles.length<=100&&d.titles.every(str)&&
   nil(d.tower,t=>series(t.areas,5,(n,i)=>num(n,limits[i]))&&typeof t.verified==='boolean'&&(!t.verified||t.areas.every((n,i)=>n===limits[i])))&&
   nil(d.book,b=>num(b.total,5000)&&b.total>0&&num(b.count,b.total)&&num(b.heads)&&nil(b.at,stamp))&&
   series(d.boss,3,b=>b&&nil(b.runs,n=>num(n))&&nil(b.best,n=>num(n,864000))&&nil(b.support,n=>num(n))&&
    typeof b.cert==='boolean'&&typeof b.award==='boolean');
  if(!checks)throw Error('format');return d;
 }
 return Object.freeze({valid});
})();
if(typeof module!=='undefined')module.exports=MePacket;
