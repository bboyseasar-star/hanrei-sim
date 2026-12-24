'use strict';
const game=(()=>{
 const tasks=[
 {name:'対角線と長方形',if:'対角線 AC と BD の長さが等しい',then:'四角形 ABCD は長方形',
 ask:'四角形 ABCD で、[[対角線]]の長さが等しいならば、[[四角形|長方形]]である。このことは、いつでも正しいとは言えません。[[反例]]を１つ作って、それを示そう。',
 freeTitle:'対角線の長さが等しい四角形は、いつでも長方形？',
 reasons:['直角が４つあるから','直角でない角があるから','対角線の長さが違うから'],correct:1,
 tips:['長方形は、４つの角がすべて直角。','４つの角の大きさを見て。直角でない角はあるかな？','対角線の長さが等しいまま、直角がくずれる動かし方は？'],
 freeTips:['C を動かしながら、対角線の長さと４つの角を見よう。変わらないものはどれ？','４つの角を見てみよう。いつも直角かな？'],
 look:'４つの角',explain:'対角線の長さが等しくても、直角でない角があるね。反例が１つあるから、「いつでも長方形」とは言えないね。'},
 {name:'対角線とひし形',if:'対角線 AC と BD が垂直に交わる',then:'四角形 ABCD はひし形',
 ask:'四角形 ABCD で、[[対角線]]が垂直に交わるならば、[[四角形|ひし形]]である。このことは、いつでも正しいとは言えません。[[反例]]を１つ作って、それを示そう。',
 freeTitle:'対角線が垂直に交わる四角形は、いつでもひし形？',
 reasons:['４辺の長さがそろっていないから','対角線が垂直でないから','４辺の長さがすべて等しいから'],correct:0,
 tips:['ひし形は、４つの辺がすべて等しい。','AB と BC の長さを比べよう。','対角線の交わり方は変えずに、C だけを動かすと？'],
 freeTips:['C を左右に動かしても、対角線は垂直のままだね。','４つの辺の長さを見くらべてみよう。いつも等しいかな？'],
 look:'４つの辺の長さ',explain:'対角線が垂直に交わっていても、４辺の長さがそろっていないね。反例が１つあるから、「いつでもひし形」とは言えないね。'},
 {name:'対辺と平行四辺形',if:'AB と DC が平行',then:'四角形 ABCD は平行四辺形',
 ask:'四角形 ABCD で、AB と DC が[[平行]]ならば、[[四角形|平行四辺形]]である。このことは、いつでも正しいとは言えません。[[反例]]を１つ作って、それを示そう。',
 freeTitle:'１組の向かい合う辺が平行な四角形は、いつでも平行四辺形？',
 reasons:['AD と BC が平行だから','AB と DC が平行でないから','AD と BC が平行でないから'],correct:2,
 tips:['平行四辺形は、２組の向かい合う辺がそれぞれ平行。','もう１組の辺 AD と BC はどうなっている？','１組だけ平行な四角形は作れるかな。'],
 freeTips:['C を左右に動かしても、AB と DC は平行のままだね。','もう１組の辺 AD と BC も、いつも平行かな？'],
 look:'辺 AD と BC',explain:'AB と DC は平行でも、AD と BC は平行でないね。反例が１つあるから、「いつでも平行四辺形」とは言えないね。'},
 {name:'等積と合同',if:'△ABP と △ABQ の面積が等しい',then:'△ABP と △ABQ は合同',
 ask:'△ABP と △ABQ で、面積が等しい（[[等積]]）ならば、[[合同]]である。このことは、いつでも正しいとは言えません。[[反例]]を１つ作って、それを示そう。',
 freeTitle:'面積が等しい２つの三角形は、いつでも合同？',
 reasons:['高さが違うから','２つの三角形で、３つの辺の長さがそろわないから','向きが違うだけだから'],correct:1,
 tips:['Q が ℓ の上にあれば、面積は等しい。','合同とは、ぴったり重なること。裏返して重なるときも合同だよ。','面積は等しいまま、３つの辺の長さがそろわない形は作れるかな？'],
 freeTips:['Q を ℓ にそって動かしても、△ABQ の高さは変わらないね。','△ABP と △ABQ は、いつもぴったり重なるかな？ ３つの辺の長さを見くらべよう。'],
 look:'３つの辺の長さ',explain:'面積は等しくても、３つの辺の長さがそろわないね。反例が１つあるから、「いつでも合同」とは言えないね。ℓ の上で合同になるのは、最初の位置（裏返すと △ABP に重なる）と、Q が P に重なるときだけだよ。'}
 ];
 let p,fixed,para,ticks=[],guess=null,checked=false,judged=false; // guess：自由操作で生徒が選んだ結論、checked：今の図を「確かめる」で調べたか
 const NEAR=12, zero=n=>Math.abs(n)<1e-6; // NEAR：最初の形と見分けられない近さ
 const originals=[[[130,325],[470,325],[470,95],[130,95]],[[105,210],[300,355],[495,210],[300,65]],[[115,325],[405,325],[485,95],[195,95]],[[140,330],[460,330],[380,90],[220,90]]];
 function init(all){if(all===true)ticks=[];forget();p=originals[task].slice();fixed=true;para=false}
 function forget(){guess=null;checked=false;judged=false}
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
 function steps(){
 const [hyp,con]=values(),m=task===3?'Q':'C',t=tasks[task];
 const goal=hyp&&!con,moved=p[2][0]!==originals[task][2][0]||p[2][1]!==originals[task][2][1];
 if(challenge)return [[m+' を動かす',moved||goal||solved],['仮定（'+t.if+'）が ✓ のまま、結論（'+t.then.replace(/^四角形 ABCD は|^△ABP と △ABQ は/,'')+'）が × になる形（反例）を作る',(goal&&checked)||solved],['理由を選んで「確かめる」を押す',solved]];
 const list=[[m+' を動かして、図の変わり方と、仮定の ✓・× を見る',moved],['いろいろな形で、結論が成り立つか自分で選ぶ',judged],[task===0?'「平行四辺形に限定」を ON にすると、どうなるか見る':'「仮定を固定」を外して、仮定がくずれる形も見てみる',task===0?para:!hyp]];
 // 自由操作では、一度できた ✓ を「初期位置に戻す」かテーマ変更まで残す
 return list.map(([text,ok],i)=>[text,ticks[i]=ticks[i]||ok]);
 }
 // 結論の ✓・× は、自由操作では生徒が選び、チャレンジでは「確かめる」を押すまで出さない
 function live(){
 const flags=values(),t=tasks[task];
 const then=t.then.replace(/(長方形|ひし形|平行四辺形)$/,'[[四角形|$1]]').replace(/合同$/,'[[合同]]');
 const card=(name,ok,text)=>'<div class="card '+(ok?'':'no')+'">'+name+'　'+(ok?'✓ 成り立つ':'× 成り立たない')+'<b>'+text+'</b></div>';
 const out=card('[[仮定]]',flags[0],t.if);
 if(challenge)return out+(checked?card('結論',flags[1],then):'<div class="card ask">結論　？「確かめる」でわかる<b>'+then+'</b></div>');
 const pick=(v,label)=>'<button type="button" class="judge'+(guess===v&&v!==flags[1]?' retry':'')+'" data-judge="'+(v?1:0)+'" aria-pressed="'+(guess===v)+'">'+label+'</button>';
 return out+'<div class="card ask">結論　図を見て選ぼう<b>'+then+'</b><div class="judges">'+pick(true,'成り立つ')+pick(false,'成り立たない')+'</div></div><p>'+comment(flags,t)+'</p>';
 }
 // 自由操作の一言。選ぶ前は、結論が成り立つかどうかをほのめかさない
 function comment([hyp,con],t){
 if(guess===null)return hyp?'この図で、結論は成り立っているかな？':'仮定が × になったね。この図で、上の問いを調べられるかな？';
 if(guess!==con)return '図の「'+t.look+'」を、もう一度見てみよう。';
 if(!hyp)return 'そうだね。でも、仮定は ×。この図で、上の問いを調べられるかな？';
 return con?'そうだね。ほかの形でも、同じ結果になるかな？':'そうだね。この図から、上の問いにどう答える？';
 }
 function judge(v){
 guess=v;const [hyp,con]=values(),o=originals[task][2];
 if(v===con&&(para||p[2][0]!==o[0]||p[2][1]!==o[1]))judged=true;
 }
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
 function test(){checked=true;const [a,b]=values();return !a?'仮定が × になっているよ。「↺ 初期位置に戻す」でやり直そう。':b?'まだ反例ではないよ。結論も ✓ だね。結論が × になるまで '+(task===3?'Q':'C')+' を動かそう。':''}
 return {key:'hanrei-sim:v1',tasks,init,point:()=>p[2],draw,move,live,steps,rule,test,act,judge,
 reasonLabel:'反例ができたら選ぼう。結論が成り立たないのは、なぜ？',
 guide:()=> '点 '+(task===3?'Q':'C')+' を'+(fixed&&task?'左右に':'')+'ドラッグ、または図を選んで矢印キーで移動',
 tools:()=>challenge?'':button('fixed',(fixed?'✓ ':'')+'仮定を固定',fixed,'ON のあいだは、仮定がくずれないように点の動きが制限されます')+(task===0?button('para',(para?'✓ ':'')+'平行四辺形に限定',para,'平行四辺形で対角線が等しいとどうなるかを観察する道具。観察だけでは証明になりません'):'')+'<p class="note">「仮定を固定」：ON のあいだは、仮定がくずれないように点の動きが制限されます。ON にもどすと図は最初にもどります。</p>'}
})();
