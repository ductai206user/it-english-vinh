// Keep hints local to each study card. The paper and answer form never use them.
icons.bulb='M9 17h6M10 21h4M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9'
function studyHint(key) {
 return '<div class="recall" data-key="'+key+'">'+
 '<div class="recall-bar"><button type="button" class="reveal-letter" onclick="advanceHint(this,1)">'+icon('bulb')+'Gợi ý 1 chữ</button>'+
 '<button type="button" onclick="advanceHint(this,2)">Thêm 1 từ</button>'+
 '<button type="button" aria-pressed="false" onclick="advanceHint(this,3)">Chữ đầu mỗi từ</button>'+
 '<button type="button" class="dismiss" hidden onclick="advanceHint(this,0)">Ẩn gợi ý</button></div>'+
 '<div class="hint-output" role="status" aria-live="polite" aria-atomic="true"></div></div>'
}
const isLetter=c=>/[\p{L}\p{N}]/u.test(c)
function letters(s){return [...s.normalize('NFC')].filter(isLetter)}
function sameStart(chars,input){
 let typed=letters(input),n=0
 while(n<chars.length&&n<typed.length&&chars[n].toLowerCase()===typed[n].toLowerCase())n++
 return n
}
function hintText(s,n,initials){
 let result='',word='',i=0,first=true
 const flush=()=>{if(word)result+='<span>'+word+'</span>';word=''}
 for(let c of s.normalize('NFC')){
  if(/\s/u.test(c)){flush();result+=' ';first=true;continue}
  if(!isLetter(c)){word+=esc(c);continue}
  word+=i<n?esc(c):initials&&first?'<em>'+esc(c)+'</em>':'<i>•</i>'
  i++;first=false
 }
 flush()
 return result
}
function nextEnd(s,n){
 let i=0
 for(let w of s.trim().split(/\s+/)){
  i+=letters(w).length
  if(i>n)return i
 }
 return i
}
function advanceHint(btn,how){
 if(!['study','saved','words'].includes(view))return
 const root=btn.closest('.recall'),key=root.dataset.key,card=key==='vocab'
 if(card&&(view!='words'||turned||pickedWord>=0||!deck[place]))return
 if(!card&&(view==='words'||!Q[key]))return
 const word=card?deck[place]:null
 const s=card?word[wReverse?'en':'vi']:Q[key].a
 const chars=letters(s),buttons=root.querySelectorAll('button'),out=root.querySelector('.hint-output')
 let n=Number(root.dataset.n||0),initials=buttons[2].getAttribute('aria-pressed')==='true'
 if(how===3)initials=!initials
 else if(how===0){n=0;initials=false}
 else{
  if(!card&&!Q[key].opts?.length)n=Math.max(n,sameStart(chars,state.practice[key]||''))
  if(initials){
   // Skip a word's first character when the initials are already visible.
   let start=0
   for(const token of s.trim().split(/\s+/)){
    let end=start+letters(token).length
    if(n===start&&end>start)n++
    if(n<end)break
    start=end
   }
  }
  n=how===1?Math.min(chars.length,n+1):nextEnd(s,n)
 }
 const open=n>0||initials,full=n===chars.length
 root.dataset.n=n
 buttons[2].setAttribute('aria-pressed',String(initials))
 buttons[3].hidden=!open
 buttons[0].disabled=buttons[1].disabled=full
 out.innerHTML=open?'<div class="letter-line" lang="'+(card?(wReverse?'en':'vi'):key[0]=='e'?'vi':'en')+'">'+hintText(s,n,initials)+'</div>':''
 if(!open||full){
  if(how===0)buttons[0].focus({preventScroll:true})
  if(full)buttons[3].focus({preventScroll:true})
 }
 if(open){
  const k=card?word.k:key
  state.read[k]=Date.now()
  persist()
  const box=out.getBoundingClientRect()
  if(box.bottom>window.innerHeight&&box.height<window.innerHeight*.55)out.scrollIntoView({block:'nearest'})
 }
}

