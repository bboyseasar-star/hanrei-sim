'use strict';
const game=(()=>{
 const tasks=[
 {name:'対角線と長方形',if:'対角線 AC と BD の長さが等しい',then:'四角形 ABCD は長方形',
 ask:'四角形 ABCD で、[[対角線]]の長さが等しいならば、[[四角形|長方形]]である。これはいつでも正しい？ [[反例]]を作ろう。',
 freeTitle:'対角線の長さが等しい四角形は、いつでも長方形？',
 reasons:['直角が４つあるから','直角でない角があるから','対角線の長さが違うから'],correct:1,
 tips:['長方形は、４つの角がすべて直角。','角 A の大きさを見て。','対角線の長さが等しいまま、直角がくずれる動かし方は？'],
 freeTips:['C を動かすと、D も左右対称に動くよ。対角線の長さはどうなっている？','４つの角を見てみよう。いつも直角かな？'],
 look:'４つの角',explain:'対角線が等しくても直角でない角があるね。反例は１つで十分。'},
 {name:'対角線とひし形',if:'対角線 AC と BD が垂直に交わる',then:'四角形 ABCD はひし形',
 ask:'四角形 ABCD で、[[対角線]]が垂直に交わるならば、[[四角形|ひし形]]である。これはいつでも正しい？ [[反例]]を作ろう。',
 freeTitle:'対角線が垂直に交わる四角形は、いつでもひし形？',
 reasons:['４辺の長さがそろっていないから','対角線が垂直でないから','４辺の長さがすべて等しいから'],correct:0,
 tips:['ひし形は、４つの辺がすべて等しい。','AB と BC の長さを比べよう。','対角線の交わり方は変えずに、C だけを動かすと？'],
 freeTips:['C を左右に動かしても、対角線は垂直のままだね。','４つの辺の長さを見くらべてみよう。いつも等しいかな？'],
 look:'４つの辺の長さ',explain:'垂直でも４辺が等しいとは限らないね。この１例で反証できるよ。'},
 {name:'対辺と平行四辺形',if:'AB と DC が平行',then:'四角形 ABCD は平行四辺形',
 ask:'四角形 ABCD で、AB と DC が[[平行]]ならば、[[四角形|平行四辺形]]である。これはいつでも正しい？ [[反例]]を作ろう。',
 freeTitle:'１組の向かい合う辺が平行な四角形は、いつでも平行四辺形？',
 reasons:['AD と BC が平行だから','AB と DC が平行でないから','AD と BC が平行でないから'],correct:2,
 tips:['平行四辺形は、２組の向かい合う辺がそれぞれ平行。','もう１組の辺 AD と BC はどうなっている？','１組だけ平行な四角形は作れるかな。'],
 freeTips:['C を左右に動かしても、AB と DC は平行のままだね。','もう１組の辺 AD と BC も、いつも平行かな？'],
 look:'辺 AD と BC',explain:'１組だけ平行な四角形が見つかったね。これで反例が１つできたよ。'},
 {name:'等積と合同',if:'△ABP と △ABQ の面積が等しい',then:'△ABP と △ABQ は合同',
 ask:'△ABP と △ABQ で、面積が等しい（[[等積]]）ならば、[[合同]]である。これはいつでも正しい？ [[反例]]を作ろう。',
 freeTitle:'面積が等しい２つの三角形は、いつでも合同？',
 reasons:['高さが違うから','３辺の長さの組が違うから','向きが違うだけだから'],correct:1,
 tips:['Q が ℓ の上にあれば、面積は等しい。','合同とは、裏返してもふくめて、ぴったり重なること。','３つの辺の長さが全部そろうのはどんなとき？'],
 freeTips:['Q を ℓ にそって動かしても、△ABQ の高さは変わらないね。','△ABP と △ABQ は、いつもぴったり重なるかな？ ３つの辺の長さを見くらべよう。'],
 look:'３つの辺の長さ',explain:'面積は同じでも、３辺の長さの組が違う例が１つ見つかったね。ℓ の上で合同になるのは、最初の位置（裏返すと △ABP に重なる）だけだよ。'}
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
 const [a,b,c,d]=p,[hyp]=values();
 let out=poly(originals[task],navy,true);
 if(task===3)out='<g opacity=".4">'+poly([a,b,originals[3][2]],navy,true)+'</g>'+poly([a,b,d],navy)+poly([a,b,c])+line([30,d[1]],[570,d[1]],teal,true)+arrowMark([30,d[1]],[570,d[1]],.93,teal)+arrowMark(a,b,.5)+nameAt([560,d[1]-12],'ℓ','lname');
 else out+=poly(p)+line(a,c,navy,true)+line(b,d,navy,true);
 if(task===0&&hyp)out+=tickMark(a,c,.25)+tickMark(b,d,.25);
 if(task===1&&hyp)out+='<path d="M300 195h15v15" stroke="#173b59" fill="none" stroke-width="2"/>';
 if(task===2&&hyp)out+=arrowMark(a,b,.5)+arrowMark(d,c,.5);
 return out+dot(a,'A',false,-16,task===1?-12:28)+dot(b,'B',false,12,28)+dot(d,task===3?'P':'D',false,-12,-16)+dot(c,task===3?'Q':'C',true,0,-27)
 }
 function rule(){
 const mover=task===3?'Q':'C';
 if(!fixed)return (task===3?'A・B・P':'A・B・D')+' は動かない。「仮定を固定」を外したので、'+mover+' は自由に動く（仮定がくずれることもある）。';
 if(task===0)return para?'A は動かない。「平行四辺形に限定」の間は、C を動かすと B と D もいっしょに動き、平行四辺形のまま形が変わる。':'A・B は動かない。C を動かすと D が左右対称に動き、[[対角線]] AC と BD の長さは等しいまま（同じ印）。';
 if(task===1)return 'A・B・D は動かない。[[対角線]] AC と BD は垂直に交わる（直角の印）。「仮定を固定」の間、C は左右だけに動く。';
 if(task===2)return 'A・B・D は動かない。AB と DC は[[平行]]（同じ矢印の印）。「仮定を固定」の間、C は DC が AB と平行なまま左右に動く。';
 return 'A・B・P は動かない。ℓ は P を通って AB に[[平行]]な直線。Q は ℓ の上を動く。Q が ℓ の上にあれば、△ABQ の高さは △ABP と同じなので、面積も等しい。';
 }
 function steps(){
 const [hyp,con]=values(),m=task===3?'Q':'C',t=tasks[task];
 const goal=hyp&&!con,moved=p[2][0]!==originals[task][2][0]||p[2][1]!==originals[task][2][1];
 if(challenge)return [[m+' を動かす',moved||goal||solved],['仮定（'+t.if+'）が ✓ のまま、結論（'+t.then.replace(/^四角形 ABCD は|^△ABP と △ABQ は/,'')+'）が × になる形を作る',goal||solved],['理由を選んで「確かめる」を押す',solved]];
 return [[m+' を動かして、仮定と結論のカードの ✓・× を見る',moved||goal],['仮定が ✓ のまま、結論が × になる形があるかさがす',goal],[task===0?'「平行四辺形に限定」を ON にすると、どうなるか見る':'「仮定を固定」を外して、仮定がくずれる形も見てみる',task===0?para:!fixed]];
 }
 function live(){
 const flags=values(),t=tasks[task];
 let out=['[[仮定]]','結論'].map((s,i)=>'<div class="card '+(flags[i]?'':'no')+'">'+s+'　'+(flags[i]?'✓ 成り立つ':'× 成り立たない')+'<b>'+(i?t.then:t.if)+'</b></div>').join('');
 if(!challenge&&task===0)out+='<p>「平行四辺形に限定」は、平行四辺形で対角線が等しいとどうなるかを観察する道具。観察だけでは証明にならないよ。</p>';
 if(!challenge&&task!==0)out+='<p>反例が１つあれば「いつでも成り立つ」とは言えないね。</p>';
 return out;
 }
 function act(id){
 let note='';
 if(id==='fixed'&&fixed){fixed=false;para=false}
 else if(id==='para'&&para){init();note='「平行四辺形に限定」を OFF にしたので、図を最初の形にもどしました。'}
 else{init();para=id==='para';note=(para?'「平行四辺形に限定」':'「仮定を固定」')+'を ON にしたので、図を最初の形にもどしました。'}
 show();if(note)feedback(note)
 }
 function test(){const [a,b]=values();return !a?'まず、お題の条件に戻そう。':b?'今の図は結論も成り立っているよ。':''}
 return {key:'hanrei-sim:v1',tasks,init,point:()=>p[2],draw,move,live,steps,rule,test,act,
 reasonLabel:'この図が反例になっている理由（結論のどこがくずれた？）',
 guide:()=> '点 '+(task===3?'Q':'C')+' を'+(fixed&&task?'左右に':'')+'ドラッグ、または図を選んで矢印キーで移動',
 tools:()=>button('fixed',(fixed?'✓ ':'')+'仮定を固定',fixed,'ON のあいだは、仮定がくずれないように点の動きが制限されます')+(task===0?button('para',(para?'✓ ':'')+'平行四辺形に限定',para,'平行四辺形で対角線が等しいとどうなるかを観察する道具。観察だけでは証明になりません'):'')+'<p class="note">「仮定を固定」：ON のあいだは、仮定がくずれないように点の動きが制限されます。ON にもどすと図は最初にもどります。</p>'}
})();
