'use strict';
const game=(()=>{
 const tasks=[
 {name:'対角線と長方形',if:'対角線 AC と BD の長さが等しい',then:'四角形 ABCD は長方形',
 freeTitle:'対角線の長さが等しい四角形は、いつでも長方形？',
 goal:'長方形',question:'この四角形は長方形？',stem:'対角線の長さが等しい四角形でも、',
 reasons:['４つの角がいつも90°になる','４つの角が90°にならないときがある','対角線の長さが等しくならないときがある'],correct:1,
 tips:['長方形は、４つの角がすべて直角。','４つの角の大きさを見て。直角でない角はあるかな？','対角線の長さが等しいまま、直角がくずれる動かし方は？'],
 freeTips:['C を動かしながら、対角線の長さと４つの角を見よう。変わらないものはどれ？','４つの角を見てみよう。いつも直角かな？'],
 look:'４つの角',explain:'対角線の長さが等しくても、長方形ではない図があったね。このように、仮定は成り立つのに結論が成り立たない例を「反例」という。反例が１つでもあれば、「いつでも長方形」とは言えない。'},
 {name:'対角線とひし形',if:'対角線 AC と BD が垂直に交わる',then:'四角形 ABCD はひし形',
 freeTitle:'対角線が垂直に交わる四角形は、いつでもひし形？',
 goal:'ひし形',question:'この四角形はひし形？',stem:'対角線が垂直に交わる四角形でも、',
 reasons:['４つの辺の長さが等しくならないときがある','対角線が垂直に交わらないときがある','４つの辺の長さがいつも等しくなる'],correct:0,
 tips:['ひし形は、４つの辺がすべて等しい。','AB と BC の長さを比べよう。','対角線の交わり方は変えずに、C だけを動かすと？'],
 freeTips:['C を左右に動かしても、対角線は垂直のままだね。','４つの辺の長さを見くらべてみよう。いつも等しいかな？'],
 look:'４つの辺の長さ',explain:'対角線が垂直に交わっていても、ひし形ではない図があったね。このように、仮定は成り立つのに結論が成り立たない例を「反例」という。反例が１つでもあれば、「いつでもひし形」とは言えない。'},
 {name:'対辺と平行四辺形',if:'AB と DC が平行',then:'四角形 ABCD は平行四辺形',
 freeTitle:'１組の向かい合う辺が平行な四角形は、いつでも平行四辺形？',
 goal:'平行四辺形',question:'この四角形は平行四辺形？',stem:'１組の向かい合う辺が平行な四角形でも、',
 reasons:['もう１組の向かい合う辺がいつも平行になる','AB と DC が平行にならないときがある','もう１組の向かい合う辺が平行にならないときがある'],correct:2,
 tips:['平行四辺形は、２組の向かい合う辺がそれぞれ平行。','もう１組の辺 AD と BC はどうなっている？','１組だけ平行な四角形は作れるかな。'],
 freeTips:['C を左右に動かしても、AB と DC は平行のままだね。','もう１組の辺 AD と BC も、いつも平行かな？'],
 look:'辺 AD と BC',explain:'１組の向かい合う辺が平行でも、平行四辺形ではない図があったね。このように、仮定は成り立つのに結論が成り立たない例を「反例」という。反例が１つでもあれば、「いつでも平行四辺形」とは言えない。'},
 {name:'等積と合同',if:'△ABP と △ABQ の面積が等しい',then:'△ABP と △ABQ は合同',
 freeTitle:'面積が等しい２つの三角形は、いつでも合同？',
 goal:'合同',question:'この２つの三角形は合同？',stem:'面積が等しい２つの三角形でも、',
 reasons:['２つの三角形の面積が等しくならないときがある','３つの辺の長さがそれぞれ等しくならないときがある','裏返さないと重ならないときがある'],correct:1,wrong:{2:'裏返してぴったり重なるときも、合同だよ。'},
 tips:['Q が ℓ の上にあれば、面積は等しい。','合同とは、ぴったり重なること。裏返して重なるときも合同だよ。','面積は等しいまま、３つの辺の長さがそろわない形は作れるかな？'],
 freeTips:['Q を ℓ にそって動かしても、△ABQ の高さは変わらないね。','△ABP と △ABQ は、いつもぴったり重なるかな？ ３つの辺の長さを見くらべよう。'],
 look:'３つの辺の長さ',explain:'面積が等しくても、合同ではない２つの三角形があったね。このように、仮定は成り立つのに結論が成り立たない例を「反例」という。反例が１つでもあれば、「いつでも合同」とは言えない。ℓ の上で合同になるのは、最初の位置（裏返すと △ABP に重なる）と、Q が P に重なるときだけだよ。'}
 ];
 let p,fixed,para,ticks=[],guess=null; // guess：今の図を見て生徒が選んだ答え（true なら結論が成り立つ）
 const NEAR=12, zero=n=>Math.abs(n)<1e-6; // NEAR：最初の形と見分けられない近さ
 const originals=[[[130,325],[470,325],[470,95],[130,95]],[[105,210],[300,355],[495,210],[300,65]],[[115,325],[405,325],[485,95],[195,95]],[[140,330],[460,330],[380,90],[220,90]]];
 function init(all){if(all===true)ticks=[];forget();p=originals[task].slice();fixed=true;para=false}
 function forget(){guess=null}
 function values(){
 const [a,b,c,d]=p,edges=p.map((v,i)=>sub(p[(i+1)%4],v)),ac=sub(c,a),bd=sub(d,b),lengths=edges.map(norm);
 const perp=([x,y],[s,t])=>zero(x*s+y*t);
 const sides=t=>[norm(sub(a,b)),norm(sub(a,t)),norm(sub(b,t))].sort((x,y)=>x-y).join(',');
 return [[zero(norm(ac)-norm(bd)),edges.every((e,i)=>perp(e,edges[(i+1)%4]))],
 [perp(ac,bd),lengths.every(n=>n===lengths[0])],
 [!cross(edges[0],edges[2]),!cross(edges[0],edges[2])&&!cross(edges[1],edges[3])],
 [Math.abs(cross(edges[0],ac))===Math.abs(cross(edges[0],sub(d,a))),sides(c)===sides(d)]][task]
 }
 // 最初の値のすぐ近くは最初の値にそろえる。キー操作で離れるときは、見分けられる所まで進める
 function near(v,o,prev,key){
 if(v===o||Math.abs(v-o)>=NEAR)return v;
 return key&&prev===o?o+NEAR*Math.sign(v-o):o;
 }
 function move(x,y,key=false){
 x=Math.max(45,Math.min(555,x));y=Math.max(48,Math.min(370,y));
 const next=p.slice(),[ox,oy]=originals[task][2];
 if(fixed){if(!para)x=near(x,ox,p[2][0],key)}
 else if(task){y=near(y,oy,p[2][1],key);if(y===oy)x=near(x,ox,p[2][0],key)}
 else{
 // 対角線の長さが等しくなる所（A を中心に、最初の C を通る円）にそろえる
 if(key&&p[2][0]===ox&&p[2][1]===oy){const m=Math.hypot(x-ox,y-oy)||1;if(m<NEAR){x=ox+(x-ox)*NEAR/m;y=oy+(y-oy)*NEAR/m}}
 const [a]=p,r=Math.sqrt(norm(sub(originals[0][2],a))),d=sub([x,y],a),l=Math.hypot(...d);
 if(Math.hypot(x-ox,y-oy)<NEAR&&!(key&&p[2][0]===ox&&p[2][1]===oy)){x=ox;y=oy}
 else if(Math.abs(l-r)<(key?4:8)){x=a[0]+d[0]*r/l;y=a[1]+d[1]*r/l;if(Math.hypot(x-ox,y-oy)<NEAR-1e-6){x=ox;y=oy}}
 }
 if(fixed){
 if(!task){if(para)next[1]=[x,325];next[3]=[para?130:600-x,y]}
 else y=p[2][1];
 }
 // P には重ねられないので、左右のキー操作では反対側へ進める
 if(task===3&&key&&y===p[2][1]&&norm(sub([x,y],p[3]))<900)x=p[3][0]+30*Math.sign(x-p[2][0]);
 next[2]=[x,y];
 if(task===3){if(y>295||norm(sub(next[2],next[3]))<900)return false}
 else if(next.some((a,i)=>{const b=next[(i+1)%4],c=next[(i+2)%4];return norm(sub(b,a))<1600||cross(sub(b,a),sub(c,b))>=-500}))return false;
 if(x===p[2][0]&&y===p[2][1])return false;
 p=next;forget();return true
 }
 function draw(){
 const [a,b,c,d]=p,[hyp]=values();
 let out=poly(originals[task],navy,true);
 if(task===3)out='<g opacity=".4">'+poly([a,b,originals[3][2]],navy,true)+'</g>'+poly([a,b,d],navy)+poly([a,b,c])+line([30,d[1]],[570,d[1]],teal,true)+arrowMark([30,d[1]],[570,d[1]],.93,teal)+arrowMark(a,b,.5)+nameAt([560,d[1]-12],'ℓ','lname');
 else out+=poly(p)+line(a,c)+line(b,d);
 if(task===0&&hyp)out+=tickMark(a,c,.25)+tickMark(b,d,.25);
 if(task===1&&hyp)out+='<path d="M300 195h15v15" stroke="#173b59" fill="none" stroke-width="2"/>';
 if(task===2&&hyp)out+=arrowMark(a,b,.5)+arrowMark(d,c,.5);
 return out+dot(a,'A',false,-16,task===1?-12:28)+dot(b,'B',false,12,28)+dot(d,task===3?'P':'D',false,-12,-16)+dot(c,task===3?'Q':'C',true,0,-27)
 }
 function rule(){
 const mover=task===3?'Q':'C';
 if(!fixed)return (task===3?'A・B・P':'A・B・D')+' は動かない。「仮定を固定」を外したので、'+mover+' は自由に動く（仮定がくずれることもある）。'+(task===3?'ℓ は P を通って AB に平行な直線。うすい点線は最初の △ABQ。':'点線は最初の形。');
 if(task===0)return para?'A は動かない。C を動かすと B と D もいっしょに動く。[[対角線]]の長さが等しい平行四辺形のまま、大きさが変わる。４つの角を見てみよう。':'A・B は動かない。C を動かすと D が左右対称に動き、[[対角線]] AC と BD の長さは等しいまま（同じ印）。点線は最初の形。';
 if(task===1)return 'A・B・D は動かない。[[対角線]] AC と BD は垂直に交わる（直角の印）。C は左右だけに動く。点線は最初の形。';
 if(task===2)return 'A・B・D は動かない。AB と DC は[[平行]]（同じ矢印の印）。C は左右だけに動く。点線は最初の形。';
 return 'A・B・P は動かない。ℓ は P を通って AB に[[平行]]な直線。Q は ℓ の上を動くので、△ABQ の高さは △ABP と同じで、面積も等しい（P には重ねられない）。うすい点線は最初の △ABQ。';
 }
 // 生徒が、今の図を「仮定は ✓、結論は ×」と正しく見分けた（反例を見つけた）
 function found(){const [hyp,con]=values();return hyp&&!con&&guess===false}
 function steps(){
 const m=task===3?'Q':'C',t=tasks[task];
 const list=[[m+' を動かして、いろいろな形を作る',p[2][0]!==originals[task][2][0]||p[2][1]!==originals[task][2][1]],['図を見て、'+t.goal+'かどうかを選ぶ（結論が × の図はあるかな？）',found()],['最後に、理由を選んで「確かめる」を押す',solved]];
 // 一度できた ✓ は「初期位置に戻す」かテーマ変更まで残す
 return list.map(([text,ok],i)=>[text,ticks[i]=ticks[i]||ok]);
 }
 // 結論の ✓・× は、生徒が図を見て正しく選んだ後に出す（達成後の「もっと調べる」では自動で出す）
 function live(){
 const [hyp,con]=values(),t=tasks[task];
 const then=t.then.replace(/(長方形|ひし形|平行四辺形)$/,'[[四角形|$1]]').replace(/合同$/,'[[合同]]');
 const card=(name,ok,text)=>'<div class="card '+(ok?'':'no')+'">'+name+'　'+(ok?'✓ 成り立つ':'× 成り立たない')+'<b>'+text+'</b></div>';
 let out=card('[[仮定]]',hyp,t.if+(fixed?'<small>固定中：動かしてもくずれない</small>':''));
 if(explore||guess===con)out+=card('結論',con,then);
 else{
 const pick=(v,label)=>'<button type="button" class="judge'+(guess===v?' retry':'')+'" data-judge="'+(v?1:0)+'" aria-pressed="'+(guess===v)+'">'+label+'</button>';
 out+='<div class="card ask">結論　図を見て選ぼう<b>'+t.question.replace(/(長方形|ひし形|平行四辺形)/,'[[四角形|$1]]').replace(/合同/,'[[合同]]')+'</b><div class="judges">'+pick(true,t.goal+'である')+pick(false,t.goal+'ではない')+'</div></div>';
 }
 return out+(solved?'':'<p>'+comment(hyp,con,t)+'</p>');
 }
 function comment(hyp,con,t){
 const m=task===3?'Q':'C';
 if(explore)return !hyp?'仮定が × の図は、反例にはならないよ。':!con?'仮定は ✓、結論は ×。この図も反例だね。':para?'いろいろ動かしてみよう。結論の ✓ は変わるかな？':'仮定も結論も ✓。この図は反例ではないね。';
 if(guess===null)return hyp?'':'仮定が × になったね。前提がくずれた図では、問いを調べられないよ。仮定が ✓ になる形をさがそう。';
 if(guess!==con)return 'もう一度考えよう。図の「'+t.look+'」を見て。わかりにくいときは、もっと大きく動かしてみよう。';
 if(!hyp)return 'そのとおり。でも、仮定が × だから、この図では問いを調べられないよ。仮定が ✓ になる形をさがそう。';
 return con?'そのとおり。この図は'+t.goal+'だね。ほかの形ではどうかな？ '+m+' を動かしてみよう。':'そのとおり。'+t.goal+'ではないから、結論は ×。こんな図が１つでもあれば、「いつでも'+t.goal+'」とは言えないね。';
 }
 function judge(v){guess=v}
 function act(id){
 let note='';
 if(id==='fixed'&&fixed){
 if(para){init();note='「平行四辺形に限定」も OFF にしたので、図を最初の形にもどしました。'}
 fixed=false;para=false;forget()
 }
 else if(id==='para'&&para){init();note='「平行四辺形に限定」を OFF にしたので、図を最初の形にもどしました。'}
 else{init();para=id==='para';note=(para?'「平行四辺形に限定」':'「仮定を固定」')+'を ON にしたので、図を最初の形にもどしました。'}
 show();if(note)feedback(note)
 }
 return {key:'hanrei-sim:v1',tasks,init,point:()=>p[2],draw,move,live,steps,rule,found,act,judge,
 guide:()=> '点 '+(task===3?'Q':'C')+' を'+(fixed&&task?'左右に':'')+'ドラッグ、または図を選んで矢印キーで移動',
 tools:()=>(more?'<b class="more">もっと調べる</b>':'')+button('fixed','仮定を固定：'+(fixed?'ON':'OFF'),fixed,'ON のあいだは、仮定がくずれないように点の動きが制限されます')+(more&&task===0?button('para','平行四辺形に限定：'+(para?'ON':'OFF'),para,'平行四辺形で対角線が等しいとどうなるかを観察する道具。観察だけでは証明になりません'):'')+'<p class="note">「仮定を固定」：ON のあいだは、どう動かしても仮定はくずれません。OFF にすると自由に動かせて、仮定がくずれることもあります。ON にもどすと図は最初にもどります。</p>'}
})();
