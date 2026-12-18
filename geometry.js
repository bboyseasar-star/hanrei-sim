'use strict';
const game=(()=>{
 const tasks=[
 {name:'対角線と長方形',if:'対角線の長さが等しい',then:'長方形である',ask:'対角線の長さが等しくても、長方形にならない図を作ろう。',reasons:['直角が４つあるから','直角でない角があるから','対角線の長さが違うから'],correct:1,tips:['点 C を左へ動かそう。','角 A はまだ直角かな？'],explain:'対角線が等しくても直角でない角があるね。反例は１つで十分。'},
 {name:'対角線とひし形',if:'対角線が垂直に交わる',then:'ひし形である',ask:'対角線が垂直に交わっても、ひし形にならない図を作ろう。',reasons:['４辺の長さがそろっていないから','対角線が垂直でないから','４辺の長さがすべて等しいから'],correct:0,tips:['点 C を少し右へ動かそう。','辺 AB と BC を比べよう。'],explain:'垂直でも４辺が等しいとは限らないね。この１例で反証できるよ。'},
 {name:'対辺と平行四辺形',if:'AB と DC が平行',then:'平行四辺形である',ask:'AB と DC が平行でも、平行四辺形にならない図を作ろう。',reasons:['AD と BC が平行だから','AB と DC が平行でないから','AD と BC が平行でないから'],correct:2,tips:['点 C を左へ動かそう。','もう１組の対辺はどうかな？'],explain:'１組だけ平行な四角形が見つかったね。これで反例が１つできたよ。'},
 {name:'等積と合同',if:'２つの三角形の面積が等しい',then:'２つの三角形が合同',ask:'△ABP と面積が同じで、合同ではない △ABQ を作ろう。',reasons:['高さが違うから','３辺の長さの組が違うから','向きが違うだけだから'],correct:1,tips:['Q を中央に近づけよう。','裏返すと重なる場合は合同だよ。'],explain:'面積は同じでも、３辺の長さの組が違う例が１つ見つかったね。'}
 ];
 let p,fixed,para;
 const originals=[[[130,325],[470,325],[470,95],[130,95]],[[105,210],[300,355],[495,210],[300,65]],[[115,325],[405,325],[485,95],[195,95]],[[140,330],[460,330],[380,90],[220,90]]];
 function init(){p=originals[task].slice();fixed=true;para=false}
 function values(){
 const [a,b,c,d]=p,edges=p.map((v,i)=>sub(p[(i+1)%4],v)),ac=sub(c,a),bd=sub(d,b),lengths=edges.map(norm);
 const perp=([x,y],[s,t])=>x*s+y*t===0;
 const sides=t=>[norm(sub(a,b)),norm(sub(a,t)),norm(sub(b,t))].sort((x,y)=>x-y).join(',');
 return [[norm(ac)===norm(bd),edges.every((e,i)=>perp(e,edges[(i+1)%4]))],
 [perp(ac,bd),lengths.every(n=>n===lengths[0])],
 [!cross(edges[0],edges[2]),!cross(edges[0],edges[2])&&!cross(edges[1],edges[3])],
 [Math.abs(cross(edges[0],ac))===Math.abs(cross(edges[0],sub(d,a))),sides(c)===sides(d)]][task]
 }
 function move(x,y){
 x=Math.max(45,Math.min(555,x));y=Math.max(48,Math.min(370,y));
 const next=p.slice();
 if(fixed){
 if(!task){if(para)next[1]=[x,325];next[3]=[para?130:600-x,y]}
 else y=p[2][1];
 }
 next[2]=[x,y];
 if(task===3){if(y>295||norm(sub(next[2],next[3]))<900)return false}
 else if(next.some((a,i)=>{const b=next[(i+1)%4],c=next[(i+2)%4];return norm(sub(b,a))<1600||cross(sub(b,a),sub(c,b))>=-500}))return false;
 if(x===p[2][0]&&y===p[2][1])return false;
 p=next;return true
 }
 function draw(){
 const [a,b,c,d]=p;
 let out=poly(originals[task],navy,true);
 if(task===3)out=poly([a,b,originals[3][2]],navy,true)+poly([a,b,d],navy)+poly([a,b,c])+line([30,d[1]],[570,d[1]],teal,true);
 else out+=poly(p)+line(a,c,navy,true)+line(b,d,navy,true);
 if(task===1&&values()[0])out+='<path d="M300 195h15v15" stroke="#173b59" fill="none" stroke-width="2"/>';
 return out+dot(a,'A',false,-16,task===1?-12:28)+dot(b,'B',false,12,28)+dot(d,task===3?'P':'D',false,-12,-16)+dot(c,task===3?'Q':'C',true,0,-27)
 }
 function free(){
 let flags=values(),t=tasks[task];
 return '<h2>'+t.if+'なら？</h2>'+['仮定','結論'].map((s,i)=>'<div class="card '+(flags[i]?'':'no')+'">'+s+'　'+(flags[i]?'✓ 成り立つ':'× 成り立たない')+'<b>'+(i?t.then:t.if)+'</b></div>').join('')+'<p>仮定を守ったまま、結論が成り立たない図ができるかな？</p><p>'+(para?'平行四辺形に限るとどうなる？ 観察だけで証明にはならないよ。':'反例が１つあれば「必ずそうなる」とは言えないね。')+'</p>'
 }
 function act(id){if(id==='fixed'&&fixed){fixed=false;para=false}else if(id==='para'&&para){para=false}else{init();para=id==='para'}show()}
 function test(){const [a,b]=values();return !a?'まず、お題の条件に戻そう。':b?'今の図は結論も成り立っているよ。':''}
 return {key:'hanrei-sim:v1',tasks,init,point:()=>p[2],draw,move,free,test,act,
 guide:()=> '点 '+(task===3?'Q':'C')+' を'+(fixed&&task?'左右に':'')+'ドラッグ、または図を選んで矢印キーで移動',
 tools:()=>button('fixed',(fixed?'✓ ':'')+'仮定を固定',fixed)+(task===0?button('para',(para?'✓ ':'')+'平行四辺形に限定',para):'')}
})();
