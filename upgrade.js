state.vocab??={}
state.read??={}
const mockBtn=()=>b('Thi thử sau ôn','setup(-2)','primary','target')
const fullBtn=()=>b('Tất cả đáp án','answerSheet()','primary','book')
const learned=()=>words.filter(w=>state.vocab[w.id]===1).length
function vocabProgress(){
 let n=learned()
 return b(tile(2,'layers')+'<div><div class="row">Từ vựng<span class="hint">'+n+'/'+words.length+'</span></div><div class="track"><i style="width:'+n/words.length*100+'%"></i></div></div>','go(4)','section')
}
function mock(){
 // Prefer recently reviewed prompts, then missed and bookmarked questions.
 const interest=k=>(state.read[k]?Math.max(2,10-(Date.now()-state.read[k])/360000):0)+(state.seen[k]=='redo'?3:0)+(state.saved.includes(k)?1:0)+(state.seen[k]?1:0)
 const rank=a=>shuf(a).sort((x,y)=>interest(y)-interest(x))
 const pool=rank(ids(0).filter(k=>k!='o35')).slice(0,4)
 let plans=['A','B','P','X','W','C','E','F','I','R'].map(l=>rank(ids(1).filter(k=>(l=='A'?upExercise.includes(k):k[1]==l)&&!['gW4','gP7','gP15'].includes(k))).slice(0,8))
 let sum=a=>a.reduce((n,k)=>n+interest(k),0)
 let grammar=shuf(plans).sort((a,b)=>sum(b)-sum(a))[0]
 function select(j){
  let list=rank(ids(j).filter(k=>Q[k].group!='Unit 15')),picked=[]
  for(let i=0;i<3;i++)for(let k of list){
   if(picked.length==5)return picked
   if(picked.includes(k)||(['v7','v33'].includes(k)&&picked.some(t=>t=='v7'||t=='v33')))continue
   let same=picked.filter(t=>Q[t].group==Q[k].group).length
   if(i==0&&(!interest(k)||same>=2)||i==1&&same)continue
   picked.push(k)
  }
  return picked
 }
 let set=[pool,grammar,select(2),select(3)].map(shuf)
 let n=set.flat().filter(interest).length
 return {k:'mock',title:'Thi thử sau ôn',ids:set,code:n?'Đã ưu tiên '+n+'/22 câu từ nội dung đã ôn, đã lưu hoặc cần xem lại. Các câu còn lại lấy từ ngân hàng ôn thi.':'Đề 22 câu từ ngân hàng ôn thi. Khi bạn ôn bài hoặc học từ, đề sau sẽ ưu tiên các câu liên quan.'}
}
function answerSheet(){
 if(view!='review'||!run?.done)return
 let html='<p class="hint">'+esc(run.title)+' · Đáp án tham khảo cho cả câu đã làm và câu bỏ trống.</p><div class="chips">'+activeParts(run,(_,j)=>b(roman[j]+'. '+parts[j],"document.getElementById('ans"+j+"').scrollIntoView()"))+'</div>'
 html+=activeParts(run,(list,j)=>'<section id="ans'+j+'"><h2>'+roman[j]+'. '+parts[j]+'</h2>'+list.map((k,i)=>{
  let v=run.ans[k]||'',pt=run.points[k]
  return '<article><div class="row"><span class="label">Câu '+(i+1)+'</span><span class="tag '+(pt==1?'ok':'warm')+'">'+(pt==null?'Chờ tự chấm':fmt(pt*weights[j]/list.length)+' điểm')+'</span></div><b>'+esc(showQ(k))+'</b><p class="response"><small>Bài làm của bạn</small><br>'+(v.trim()?esc(v):'Bỏ trống')+'</p>'+reference(k)+(v.trim()&&(j!==1||joined(run,k))?explain(run,k):'')+b('Xem và chấm lại',"modal.close();jump("+j+",'"+k+"')",'link','edit')+'</article>'
 }).join('')+'</section>')
 pop('Tất cả đáp án',html,b('Về kết quả','summary()','primary'))
 modal.classList.add('sheet')
 modal.scrollTop=0
}

let deck=[],place=0,wMode=0,wReverse=0,wFilter='',wGroup='',wMark=[],wChoices=[],pickedWord=-1,turned=false
const groupName=u=>u?'Unit '+u:'Đề rời'
let wSaved=false
function wordSource(saved){
 wSaved=saved;wGroup=wFilter=''
 startWords()
}
function wordPool(){
 const source=wSaved?mockHelp.savedWords():words
 return source.filter(w=>(wGroup===''||w.unit===Number(wGroup))&&(!wFilter||(wFilter=='new'?!state.vocab[w.id]:wFilter=='review'?state.vocab[w.id]==-1:state.vocab[w.id]==1)))
}
function wordHome(){
 if(!wordPool().length){wGroup='';wFilter=''}
 startWords()
}
function refreshWords(){
 if(wSaved&&deck.some(w=>state.vocab[w.pin]!==w.ref))return wordHome()
 renderWords()
}
function startWords(custom){
 const pool=custom||wordPool()
 deck=shuf(pool).sort((a,b)=>(state.vocab[a.id]||0)-(state.vocab[b.id]||0)).slice(0,10)
 place=0;wMark=[];prepWord()
}
function prepWord(){
 pickedWord=-1;turned=false
 const w=deck[place]
 if(w){
  // Keep the prompts personal even if there are fewer than four saved terms.
  const options=[w],used=new Set([w.en.toLowerCase(),w.vi.toLowerCase()])
  for(const o of [...(wSaved?shuf(mockHelp.savedWords()):[]),...shuf(words)]){
   const en=o.en.toLowerCase(),vi=o.vi.toLowerCase()
   if(used.has(en)||used.has(vi)||(!wSaved&&o.k===w.k))continue
   options.push(o);used.add(en);used.add(vi)
   if(options.length===4)break
  }
  wChoices=shuf(options)
 }
 renderWords()
}
function wordSelect(title,prop,val,choices){
 return '<select aria-label="'+title+'" onchange="'+prop+'=this.value;startWords()">'+choices.map(([v,l])=>'<option value="'+v+'" '+(v===val?'selected':'')+'>'+l+'</option>').join('')+'</select>'
}
function pinList(pins){
 if(!wSaved||!pins.length)return ''
 return '<details class="panel pin-list"><summary>Danh sách đã lưu ('+pins.length+')</summary><p class="hint">Chọn một từ để ôn riêng.</p>'+
  pins.map(w=>'<div class="row">'+b(esc(w.en),"reviewPin('"+w.ref+"')",'link')+
   '<span class="tag">'+({1:'Đã nhớ','-1':'Cần ôn'}[state.vocab[w.id]]||'Chưa học')+'</span>'+
   b('Bỏ lưu',"removePin('"+w.ref+"')",'','', 'Bỏ lưu '+w.en)+'</div>').join('')+'</details>'
}
function reviewPin(ref){
 const w=mockHelp.savedWords().find(x=>x.ref===ref)
 if(!w||!wSaved)return
 wFilter=''
 startWords([w])
 $('.wordbox').scrollIntoView({block:'nearest'})
}
function removePin(ref){
 const w=mockHelp.savedWords().find(x=>x.ref===ref)
 if(!w||!wSaved)return
 state.vocab[w.pin]=false
 persist()
 const index=deck.findIndex(x=>x.id===w.id)
 if(index>=0){
  deck.splice(index,1);wMark.splice(index,1)
  if(index<place)place--
 }
 if(!deck.length)startWords()
 else if(index===place&&place<deck.length&&!wMark.hasOwnProperty(place))prepWord()
 else renderWords()
 const list=$('.pin-list')
 if(list)list.open=true
 notify('Đã bỏ lưu “'+w.en+'”.')
}
function renderWords(){
 const w=deck[place],pins=mockHelp.savedWords(),source=wSaved?pins:words
 const n=source.filter(o=>state.vocab[o.id]===1).length,redo=source.filter(o=>state.vocab[o.id]===-1).length
 const tabs='<div class="chips word-source">'+b('Theo giáo trình','wordSource(false)',wSaved?'':'active','book')+
  b('Từ đã lưu ('+pins.length+')','wordSource(true)',wSaved?'active':'','save')+'</div>'
 const modes='<div class="row bar"><div class="chips">'+['Thẻ ghi nhớ','Kiểm tra nhanh'].map((t,i)=>b(t,'wMode='+i+';startWords()',wMode==i?'active':'',i?'check':'layers')).join('')+'</div><span class="hint">'+n+'/'+source.length+' đã nhớ · '+redo+' cần ôn</span></div>'
 const unit=wSaved?'':wordSelect('Chọn bài','wGroup',wGroup,[['','Tất cả bài'],...[...new Set(words.map(o=>o.unit))].sort((a,b)=>a-b).map(u=>[String(u),groupName(u)])])
 const controls='<div class="controls">'+unit+wordSelect('Tiến độ từ','wFilter',wFilter,[['','Tất cả từ'],['new','Chưa học'],['review','Cần ôn'],['known','Đã nhớ']])+b(wReverse?'Việt → Anh':'Anh → Việt','wReverse=1-wReverse;prepWord()','outline','translate')+b('Trộn lại','startWords()','link','shuffle')+'</div>'
 const empty='<div class="empty"><h2>Chưa có từ đã lưu</h2><p class="hint">Vào Ôn từng phần, bấm Tra từ, chọn một từ trong câu rồi bấm Lưu từ.</p>'+b('Ôn từng phần','go(1)','soft','book')+'</div>'
 main.innerHTML='<div class="row bar" style="margin-top:0"><h1 class="title">Ôn từ vựng</h1>'+mockBtn()+'</div><div class="studybody vocab"><div class="panel">'+tabs+
  (source.length?modes+controls:'')+'</div><section class="panel wordbox">'+(!source.length?empty:w?wordCard(w):wordFinish())+'</section>'+pinList(pins)+'</div>'
}
function wordCard(w){
 let show=turned||pickedWord>=0,q=Q[w.k],front=wReverse?'vi':'en',back=wReverse?'en':'vi'
 let example=w.k[0]=='g'?q.q.replace('____',q.a).replace('people prefers','people prefer'):w.k[0]=='v'?q.a:q.q
 let translation=w.k[0]=='g'?'':w.k[0]=='v'?q.q:q.a
 let more=w.pin?mockHelp.context(w):'<div class="examples"><b>Câu ví dụ</b><p>'+esc(example)+'</p>'+(translation?'<p class="hint">'+esc(translation)+'</p>':'')+'<div class="sub">'+esc(q.src)+'</div></div>'
 let head='<div class="row"><span class="tag">'+(w.pin?esc(parts[pOf(w.k)]):groupName(w.unit))+'</span><span class="hint">Từ '+(place+1)+' / '+deck.length+'</span></div><div class="track"><i style="width:'+100*(place+(pickedWord>=0?1:0))/deck.length+'%"></i></div>'
 let term='<small>'+(wReverse?'TIẾNG VIỆT':'ENGLISH')+'</small><h2>'+esc(w[front])+'</h2>'
 if(!wMode)return head+'<button class="flip" onclick="turned=!turned;renderWords()">'+term+(show?'<h3>'+esc(w[back])+'</h3>':'<span class="flex">'+icon('layers')+' Lật thẻ để xem nghĩa</span>')+'</button>'+(show?'<div class="controls center">'+b('Cần ôn lại','rateWord(false)','outline','history')+b('Đã nhớ','rateWord(true)','primary','check')+'</div>'+more:studyHint('vocab'))
 return head+'<div class="term">'+term+'</div>'+(show?'':studyHint('vocab'))+'<div class="wordopts">'+wChoices.map((o,i)=>'<button class="outline '+(show?(o==w?'ok':i==pickedWord?'bad':''):'')+'" '+(show?'disabled':'onclick="pickWord('+i+')"')+'>'+String.fromCharCode(65+i)+'. '+esc(o[back])+'</button>').join('')+'</div>'+(show?'<div class="row bar"><b>'+(wChoices[pickedWord]==w?'Chính xác!':'Đáp án đúng là '+esc(w[back]))+'</b>'+b(place+1==deck.length?'Xem kết quả':'Từ tiếp theo','place++;prepWord()','primary')+'</div>'+more:'')
}
function pickWord(i){
 if(pickedWord>=0)return
 pickedWord=i;rateWord(wChoices[i]===deck[place])
}
function rateWord(yes){
 let w=deck[place];if(!w)return
 state.vocab[w.id]=yes?1:-1;state.read[w.k]=Date.now();persist();wMark[place]=yes
 if(wMode)renderWords();else{place++;prepWord()}
}
function wordFinish(){
 if(!deck.length)return '<div class="empty"><h2>Chưa có từ trong nhóm này</h2><p class="hint">Thử đổi bài hoặc chọn tất cả từ.</p>'+b('Tất cả từ',"wFilter=wGroup='';startWords()",'soft')+'</div>'
 let miss=deck.filter((_,i)=>!wMark[i])
 return '<div class="term"><span class="tag ok">Hoàn thành lượt ôn</span><h2>'+wMark.filter(Boolean).length+' / '+deck.length+' '+(wMode?'câu đúng':'từ đã nhớ')+'</h2><div class="controls center">'+mockBtn()+(miss.length?b('Ôn lại '+miss.length+' từ','startWords(deck.filter((_,i)=>!wMark[i]))','outline','history'):'')+b('Lượt tiếp theo','wordHome()','soft')+'</div></div>'+deck.map((w,i)=>'<div class="row vocabitem"><div><b>'+esc(w.en)+'</b><p>'+esc(w.vi)+'</p></div><span class="tag '+(wMark[i]?'ok':'warm')+'">'+(wMark[i]?'Đã nhớ':'Cần ôn')+'</span></div>').join('')
}
go(0)
if(state.draft?.end&&Date.now()>=state.draft.end)finish(true)


cloud.restore()
