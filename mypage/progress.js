'use strict';
function personalGoals(d){
 const date=new Date(Date.parse(d.at)+32400000);
 const idx=(date.getUTCDay()+6)%7;
 const elapsed=d.week.slice(0,idx+1);
 const days=elapsed.filter(m=>m>=30).length;
 const total=elapsed.reduce((a,b)=>a+b,0);
 const rows=[
  {label:'今日30分プレイ',goal:30,current:elapsed[idx],unit:'分'},
  {label:'週3日、各30分以上プレイ',goal:3,current:days,unit:'日'},
  {label:'週に合計5時間プレイ',goal:300,current:total,unit:'分'}
 ];
 return {rows,done:rows.filter(x=>x.current>=x.goal).length};
}
if(typeof module!=='undefined')module.exports=personalGoals;
