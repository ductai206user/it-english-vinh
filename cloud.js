// Firebase is optional. Keep anonymous data and each signed-in learner separate.
const cloud=(()=>{
 const guest='it-english-vinh-v1', remembered=guest+':connected'
 const get=(name,otherwise)=>{try{return JSON.parse(localStorage.getItem(name))??otherwise}catch{return otherwise}}
 const questionIds=new Set(keys),wordIds=new Set(words.map(w=>w.id))

 const safeInt=n=>Number.isSafeInteger(n)&&n>0
 const strings=(dict,ids,check)=>Object.fromEntries(Object.entries(dict||{}).filter(([k,v])=>ids.has(k)&&check(v)))
 const string=x=>typeof x==='string'
 const safeList=list=>Array.isArray(list)?[...new Set(list.filter(k=>questionIds.has(k)))]:[]
 const parse=s=>{try{return JSON.parse(s)}catch{return null}}
 const attemptId=d=>d.start+'-'+d.done
 const byDate=(...lists)=>[...new Map(lists.flat().filter(Boolean).map(d=>[attemptId(d),d])).values()].sort((a,b)=>b.done-a.done).slice(0,30)
 function cleanAttempt(d,finished){
  if(!d||!safeInt(d.start)||finished&&!safeInt(d.done)||!string(d.title)||!string(d.k))return null
  if(!Array.isArray(d.ids)||d.ids.length!==4||!d.ids.every((list,j)=>Array.isArray(list)&&list.every(k=>questionIds.has(k)&&pOf(k)===j)))return null
  const ids=d.ids.map(safeList)
  if(d.part!=null&&(!Number.isInteger(d.part)||!ids[d.part]?.length))return null
  if(!ids.every((a,j)=>d.part==null?a.length>0:j===d.part?a.length>0:a.length===0))return null
  const allowed=new Set(ids.flat())
  const data={k:d.k,title:d.title.slice(0,180),ids,start:d.start,end:safeInt(d.end)?d.end:0,
   section:Number.isInteger(d.section)&&ids[d.section]?.length?d.section:d.part??0,
   ans:strings(d.ans,allowed,string),points:strings(d.points,allowed,v=>Number.isFinite(v)&&v>=0&&v<=1),
   flags:safeList(d.flags),mode:d.mode==='join'?'join':'type',
   manual:strings(d.manual,allowed,v=>v===true),ai:strings(d.ai,allowed,string)}
  if(d.part!=null)data.part=d.part
  if(finished){data.done=d.done;data.expired=!!d.expired}
  if(string(d.aiError))data.aiError=d.aiError
  if(d.boards&&isDrill(data)){
   data.boards={}
   for(const k of allowed){
    const t=d.boards[k]
    if(!t)continue
    const mode=t.mode==='join'?'join':'type'
    if(finished){data.boards[k]={mode};continue}
    const n=tiles(k).items.length
    const valid=a=>Array.isArray(a)&&a.every(i=>Number.isInteger(i)&&i>=0&&i<n)&&new Set(a).size===a.length
    if(valid(t.order)&&t.order.length===n&&valid(t.used))data.boards[k]={mode,order:t.order,used:t.used,typed:string(t.typed)?t.typed:''}
   }
  }
  return data
 }
 function cleanProgress(p){
  return {
   saved:Array.isArray(p.saved)?safeList(p.saved):safeList(Object.keys(p.saved||{}).filter(k=>p.saved[k]===true)),
   seen:strings(p.seen,questionIds,v=>['ok','redo','read'].includes(v)),read:strings(p.read,questionIds,safeInt),
   practice:strings(p.practice,questionIds,string),vocab:{...strings(p.vocab,wordIds,v=>v===1||v===-1),...mockHelp.cleanPins(p.vocab)},
   draft:cleanAttempt(string(p.draft)?parse(p.draft):p.draft,false),
   history:byDate((Array.isArray(p.history)?p.history:[]).map(h=>cleanAttempt(h,true)))
  }
 }
 const fields=['seen','practice','read','vocab','saved']
 function snapshot(s){
  return {seen:{...s.seen},practice:{...s.practice},read:{...s.read},vocab:{...s.vocab},
   saved:Object.fromEntries(s.saved.map(k=>[k,true])),draft:JSON.stringify(s.draft),history:Object.fromEntries(s.history.map(h=>[attemptId(h),JSON.stringify(h)]))}
 }
 // Submit only actual changes, never a stale copy of the entire account.
 function delta(before,after){
  const changes={}
  for(const f of fields){
   for(const [k,v] of Object.entries(after[f]))if(v!==before[f][k])(changes[f]??={})[k]=v
  }
  for(const k of Object.keys(before.saved))if(!after.saved[k])(changes.saved??={})[k]=false
  if(before.draft!==after.draft)changes.draft=after.draft
  for(const [id,v] of Object.entries(after.history))if(v!==before.history[id])(changes.history??={})[id]=v
  return changes
 }
 function combine(first,second){
  const result={...first,...second}
  for(const f of [...fields,'history'])if(first[f]||second[f])result[f]={...first[f],...second[f]}
  return result
 }
 let sdk,loading,session,problem='',opening=false
 async function init(){
  if(sdk)return sdk
  if(!firebaseSettings)throw Error('missing-config')
  if(!loading)loading=(async()=>{
   const base='https://www.gstatic.com/firebasejs/13.5.1/'
   const [appMod,a,f]=await Promise.all(['firebase-app','firebase-auth','firebase-firestore-lite'].map(name=>import(base+name+'.js')))
   const app=appMod.getApps().length?appMod.getApp():appMod.initializeApp(firebaseSettings)
   const auth=a.getAuth(app)
   await a.setPersistence(auth,a.browserSessionPersistence)
   await auth.authStateReady()
   sdk={a,f,auth,db:f.getFirestore(app)}
   return sdk
  })().finally(()=>{loading=null})
  return loading
 }
 function errorText(e){
  const code=e?.code||e?.message
  return ({'missing-config':'Chưa kết nối dự án Firebase. Dữ liệu vẫn lưu trên thiết bị.',
   'auth/unauthorized-domain':'Tên miền chưa được cho phép trong Firebase Authentication.',
   'auth/operation-not-allowed':'Dự án Firebase chưa bật đăng nhập Google.',
   'auth/popup-closed-by-user':'Bạn đã đóng cửa sổ đăng nhập.',
   'auth/popup-blocked':'Cho phép cửa sổ bật lên để đăng nhập Google.',
   'permission-denied':'Tài khoản chưa có quyền đọc hoặc ghi Firestore. Kiểm tra quy tắc bảo mật.',
   'resource-exhausted':'Đã hết hạn mức Firestore.',
   'failed-precondition':'Kiểm tra cơ sở dữ liệu Firestore của dự án.',
   'expired':'Phiên đã hết hạn. Hãy đăng nhập lại.',
   'aborted':'Dữ liệu vừa thay đổi. Hãy thử lại.'
  })[code]||'Không thể kết nối Firebase. Kiểm tra mạng và thử lại.'
 }
 const valid=s=>!!s&&session===s&&sdk.auth.currentUser?.uid===s.user.uid
 function doc(s,folder,id){
  if(!valid(s))throw Error('expired')
  return sdk.f.doc(sdk.db,'itEnglishUsers',s.user.uid,folder,id)
 }
 const dirty=s=>Object.keys(s.pending).length>0
 function queue(s){
  clearTimeout(s.timer)
  s.timer=setTimeout(()=>flush(s),1600)
 }
 function cache(s){
  try{localStorage.setItem(s.outbox,JSON.stringify(combine(s.sending||{},s.pending)))}
  catch{notify('Thiết bị không đủ chỗ lưu các thay đổi chưa đồng bộ.')}
 }
 function record(){
  const s=session
  if(!s||!s.ready)return
  const next=snapshot(state)
  const changes=delta(s.last,next)
  s.last=next
  if(!Object.keys(changes).length)return
  s.pending=combine(s.pending,changes)
  cache(s);queue(s);paint()
 }
 async function flush(s){
  if(!valid(s)||!s.ready)return false
  if(s.writing)return s.writing
  if(!dirty(s))return true
  const batch=s.pending
  s.pending={}
  s.sending=batch
  s.writing=(async()=>{
   try{
    const {history,...progress}=batch,f=sdk.f
    const write=f.writeBatch(sdk.db)
    if(Object.keys(progress).length)write.set(doc(s,'study','progress'),{...progress,updated:f.serverTimestamp()},{merge:true})
    for(const [id,body] of Object.entries(history||{})){
     const d=cleanAttempt(parse(body),true)
     if(d&&attemptId(d)===id)write.set(doc(s,'attempts',id),{body,done:d.done})
    }
    await write.commit()
    s.error='';s.time=Date.now()
    return true
   }catch(e){
    s.pending=combine(batch,s.pending);s.error=errorText(e)
    return false
   }
  })()
  paint()
  const success=await s.writing
  s.writing=null;s.sending=null
  cache(s);paint()
  if(success&&dirty(s))queue(s)
  return success
 }
 async function drain(s){
  clearTimeout(s.timer)
  while(valid(s)&&(s.writing||dirty(s)))if(!await flush(s))return false
  return valid(s)
 }
 function paint(){
  const el=$('#cloudButton')
  if(el)el.outerHTML=control()
  const line=$('#cloudStatus')
  if(line)line.textContent=status()
 }
 function status(){
  const s=session
  if(!s)return problem||'Chưa đăng nhập'
  if(s.error)return s.error+' Thay đổi chưa gửi vẫn ở trên máy.'
  if(!s.ready||s.pulling||s.writing)return 'Đang đồng bộ…'
  if(dirty(s))return 'Có thay đổi đang chờ gửi.'
  return 'Đã đồng bộ lúc '+new Date(s.time).toLocaleTimeString('vi-VN')
 }
 function control(){
  if(!firebaseSettings)return ''
  const s=session
  const cls=!s?'':s.error?' issue':dirty(s)||s.writing||!s.ready?' pending':' connected'
  return '<button id="cloudButton" class="cloud-button'+cls+'" aria-label="Tài khoản và đồng bộ" title="'+esc(status())+'" onclick="cloud.open()">'+icon('cloud')+'<span>'+(s?'Tài khoản':'Đăng nhập')+'</span></button>'
 }
 async function pull(s,first=false){
  if(!valid(s)||s.pulling||(!first&&(view==='test'||state.history.some(h=>grading.has(h)))))return
  s.pulling=true;paint()
  try{
   if(!first&&!await drain(s))return
   const revision=s.last
   const f=sdk.f
   const [progress,attempts]=await Promise.all([f.getDoc(doc(s,'study','progress')),
    f.getDocs(f.query(f.collection(sdk.db,'itEnglishUsers',s.user.uid,'attempts'),f.orderBy('done','desc'),f.limit(30)))])
   if(!valid(s))throw Error('expired')
   if((!first&&(view==='test'||s.last!==revision||dirty(s)||s.writing)))return
   const raw=progress.data()||{}
   raw.history=Object.fromEntries(attempts.docs.map(d=>[d.id,d.data().body]))
   const combined=combine(raw,s.pending)
   combined.history=Object.values(combined.history||{}).map(parse)
   const next=cleanProgress(combined)
   if(first){
    if(view==='test')throw Error('active')
    gemini.lock()
    storage=s.local
   }else if(view==='review'){
    const active=next.history.find(d=>attemptId(d)===attemptId(run))
    if(active)run=active
   }
   state=next
   s.last=snapshot(state);s.ready=true;s.time=Date.now();s.error=''
   persist()
   if(first){
    studyPool=[];retryList=[];deck=[];pending=null;wSaved=false;wFilter=wGroup=''
    go(0)
    if(state.draft?.end&&Date.now()>=state.draft.end)finish(true)
   }
   else if(view==='home')home()
   else if(view==='history')historyView()
   else if(view==='words')refreshWords()
   else if(view==='study'||view==='saved')listCards()
   if(dirty(s))queue(s)
  }catch(e){s.error=errorText(e);if(first)throw e}
  finally{s.pulling=false;paint()}
 }
 function account(){
  const s=session
  if(!s?.ready)return
  const local=cleanProgress(get(guest,{}))
  const hasGuest=local.history.length||local.saved.length||local.draft||['practice','read','seen','vocab'].some(k=>Object.keys(local[k]).length)
  pop('Tài khoản và đồng bộ','<p class="identity">'+esc(s.user.email||s.user.displayName||'Tài khoản Google')+'</p>'+
   '<div id="cloudStatus" role="status">'+esc(status())+'</div>'+
   '<p class="hint">Đồng bộ 30 bài gần nhất, điểm, câu đã lưu, bài làm dở, câu đang ôn và từ vựng. Nên lưu và thoát trước khi chuyển thiết bị.</p>'+
   '<div class="cloud-actions">'+b('Đồng bộ ngay','cloud.sync()','soft','cloud')+b('Khóa Gemini','gemini.settings()','outline','spark')+'</div>'+
   (hasGuest?'<div class="import-box"><strong>Dữ liệu khách trên thiết bị này</strong><p class="hint">'+local.history.length+' bài đã nộp · '+local.saved.length+' câu đã lưu · '+mockHelp.savedWords(local.vocab).length+' từ đã lưu. Chỉ nhập nếu đây là dữ liệu của bạn. Dữ liệu tài khoản được ưu tiên khi trùng.</p>'+b('Nhập dữ liệu khách','cloud.importLocal()','outline')+'</div>':''),
   b('Đăng xuất','cloud.logout()','link')+b('Đóng','modal.close()','primary'))
 }
 function loginForm(){
  pop('Đồng bộ với Firebase','<p>Đăng nhập Google để tiếp tục ôn trên thiết bị khác. Lịch sử và tiến độ được tách theo tài khoản.</p>'+
   '<p class="hint">Bài đã làm ở chế độ khách chỉ được nhập khi bạn chọn. Phiên đăng nhập kết thúc khi đóng tab.</p>'+
   '<div id="cloudStatus" role="status">'+esc(problem)+'</div>',
   b('Để sau','modal.close()','outline')+(sdk?b('Đăng nhập Google','cloud.login()','primary'):b('Thử lại','cloud.open()','primary')))
 }
 async function open(){
  if(session?.ready)return account()
  if(opening)return
  if(view==='test')return notify('Hãy lưu và thoát bài trước khi đăng nhập.')
  if(!sdk){
   pop('Đồng bộ với Firebase','<p id="cloudStatus" role="status">Đang kết nối…</p>')
   problem=''
   try{await init()}catch(e){problem=errorText(e)}
   if(!modal.open||!$('#cloudStatus'))return
  }
  loginForm()
 }
 async function login(restore=false){
  if(opening||session?.ready)return
  opening=true;problem=''
  try{
   if(!sdk)await init()
   const {auth,a}=sdk
   let user=auth.currentUser
   if(!user&&restore){sessionStorage.removeItem(remembered);return}
   if(!user){
    const provider=new a.GoogleAuthProvider()
    provider.setCustomParameters({prompt:'select_account'})
    user=(await a.signInWithPopup(auth,provider)).user
   }
   if(view==='test'){notify('Hãy lưu và thoát trước khi đăng nhập.');return}
   const local=guest+':'+firebaseSettings.projectId+':'+user.uid
   const outbox=local+':pending'
   const s=session={user,local,outbox,pending:get(outbox,{}),ready:false}
   pop('Đồng bộ với Firebase','<p id="cloudStatus">Đang lấy tiến độ…</p>')
   await pull(s,true)
   try{sessionStorage.setItem(remembered,'1')}catch{}
   if(!restore&&view==='home')account()
  }catch(e){
   if(!session?.ready){session=null;try{if(sdk?.auth.currentUser)await sdk.a.signOut(sdk.auth)}catch{}}
   problem=errorText(e)
   if(!restore)loginForm()
   else{if($('#cloudStatus'))modal.close();notify('Chưa đồng bộ. Bạn đang ở chế độ khách.')}
  }finally{opening=false;paint()}
 }
 async function sync(){
  const s=session
  if(state.history.some(h=>grading.has(h)))return notify('Chờ Gemini chấm xong để đồng bộ.')
  if(view==='test'){await drain(s);return}
  await pull(s)
  if(valid(s)&&$('#cloudStatus'))account()
 }
 function importLocal(){
  const s=session
  if(!valid(s)||view==='test')return notify('Lưu và thoát bài trước khi nhập dữ liệu.')
  const old=cleanProgress(get(guest,{}))
  state.history=byDate(old.history,state.history)
  for(const field of ['practice','read','vocab','seen'])state[field]={...old[field],...state[field]}
  state.saved=safeList([...state.saved,...old.saved])
  state.draft??=old.draft
  persist();go(0);account();flush(s)
 }
 async function logout(force=false){
  const s=session
  if(!s||opening||!s.ready)return
  if(view==='test')return notify('Hãy lưu và thoát bài trước khi đăng xuất.')
  if(!force&&!await drain(s)){
   pop('Còn thay đổi chưa gửi','<p>Máy này sẽ giữ các thay đổi để gửi lại khi bạn đăng nhập đúng tài khoản.</p>',
    b('Quay lại','cloud.open()','outline')+b('Đăng xuất','cloud.logout(true)','primary'))
   return
  }
  if(session!==s)return
  clearTimeout(s.timer)
  gemini.lock()
  try{await sdk.a.signOut(sdk.auth)}catch{
   notify('Chưa đăng xuất được. Hãy thử lại.');return
  }
  try{sessionStorage.removeItem(remembered);localStorage.removeItem(s.local)}catch{}
  session=null;problem='';storage=guest;state=cleanProgress(get(guest,{}))
  studyPool=[];retryList=[];deck=[];pending=null;wSaved=false;wFilter=wGroup=''
  go(0);notify('Đã trở về chế độ khách.')
 }
 const encode=bytes=>btoa(String.fromCharCode(...bytes))
 const decode=str=>Uint8Array.from(atob(str),c=>c.charCodeAt(0))
 const utf8=text=>new TextEncoder().encode(text)
 async function vaultKey(password,salt){
  const source=await crypto.subtle.importKey('raw',utf8(password),'PBKDF2',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},source,
   {name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 }
 function binding(s){return utf8('it-english-vinh:gemini:v1:'+firebaseSettings.projectId+':'+s.user.uid)}
 async function seal(s,value,pass){
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
  const secret=await vaultKey(pass,salt)
  const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:binding(s)},secret,utf8(JSON.stringify(value)))
  return {version:1,salt:encode(salt),iv:encode(iv),sealed:encode(new Uint8Array(bytes))}
 }
 async function unseal(s,box,pass){
  if(box.version!==1)throw Error('invalid')
  const secret=await vaultKey(pass,decode(box.salt))
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(box.iv),additionalData:binding(s)},secret,decode(box.sealed))
  return JSON.parse(new TextDecoder().decode(plain))
 }
 function vaultUI(){
  if(!firebaseSettings)return ''
  if(!session?.ready)return '<p class="hint">Để lưu khóa đã mã hóa lên Firebase, hãy đăng nhập trước khi nhập khóa.</p>'+b('Tài khoản và đồng bộ','cloud.open()','outline','cloud')
  return '<details class="vault"><summary>Lưu và mở khóa trên Firebase</summary>'+
   '<p class="hint">Đặt một mật khẩu riêng, tối thiểu 12 ký tự. Mật khẩu không được lưu. Nếu quên, bạn cần nhập lại khóa Gemini và đặt mật khẩu mới.</p>'+
   '<label class="key-entry">Mật khẩu mở khóa<input type="password" autocomplete="off" id="vaultPass" maxlength="256" placeholder="Không dùng mật khẩu Google"></label>'+
   '<div class="cloud-actions">'+b('Mở khóa đã lưu','cloud.vault("read")','soft')+b('Lưu khóa mã hóa','cloud.vault("save")','outline')+'</div>'+
   '<div id="vaultConfirm"></div>'+b('Xóa bản trên Firebase','cloud.vault("remove")','link')+
   '<div id="vaultStatus" role="status"></div></details>'
 }
 let vaultBusy=false
 async function vault(op){
  const s=session,line=$('#vaultStatus'),passEl=$('#vaultPass')
  if(!valid(s)||!line||!passEl||vaultBusy)return
  const confirm=$('#vaultConfirm')
  line.textContent=''
  if(op==='remove'){
   confirm.innerHTML='<p>Xóa khóa đã lưu khỏi Firebase và tắt Gemini trên trang này?</p>'+b('Xác nhận xóa','cloud.vault("delete")','outline')
   return
  }
  const pass=passEl.value
  if(op!=='delete'&&pass.length<12){line.textContent='Cần ít nhất 12 ký tự.';return}
  if(op==='save'){
   confirm.innerHTML='<label class="key-entry">Nhập lại mật khẩu<input id="vaultAgain" type="password" autocomplete="off" maxlength="256"></label><p class="hint">Bản lưu mới sẽ thay thế bản trước của tài khoản này.</p>'+b('Xác nhận lưu','cloud.vault("write")','primary')
   return
  }
  if(op==='write'&&$('#vaultAgain')?.value!==pass){line.textContent='Hai mật khẩu chưa khớp.';return}
  vaultBusy=true;line.textContent='Đang xử lý…'
  try{
   const ref=doc(s,'private','gemini'),f=sdk.f
   if(op==='delete'){
    await f.deleteDoc(ref)
    if(valid(s))gemini.off()
    notify('Đã xóa bản trên Firebase.')
    return
   }
   let next
   if(op==='read'){
    const result=await f.getDoc(ref)
    if(!result.exists()){line.textContent='Tài khoản chưa có khóa đã lưu.';return}
    try{next=await unseal(s,result.data(),pass)}
    catch{line.textContent='Mật khẩu chưa đúng hoặc bản lưu không hợp lệ.';return}
   }else{
    const encrypted=await gemini.encryptFor(data=>seal(s,data,pass))
    if(!encrypted){line.textContent='Hãy kiểm tra khóa Gemini và tên mô hình.';return}
    if(!valid(s)||!line.isConnected||!modal.open)return
    await f.setDoc(ref,encrypted)
   }
   if(!valid(s)||!line.isConnected||!modal.open)return
   if(next){$('#privateKey').value=next.key;$('#aiModel').value=next.model}
   gemini.save()
   if(!modal.open)notify(op==='read'?'Đã mở khóa Gemini.':'Đã lưu khóa mã hóa trên Firebase.')
  }catch(e){line.textContent=errorText(e)}
  finally{vaultBusy=false}
 }
 function resetSecrets(){
  for(const id of ['#vaultPass','#vaultAgain','#privateKey']){
   const el=$(id);if(el)el.value=''
  }
 }
 function restore(){
  try{if(firebaseSettings&&sessionStorage.getItem(remembered)==='1')login(true)}catch{}
 }
 modal.addEventListener('close',()=>{if(!modal.open)resetSecrets()})
 window.addEventListener('pagehide',()=>{resetSecrets();if(session?.ready)flush(session)})
 window.addEventListener('online',()=>{if(session?.ready)flush(session)})
 document.addEventListener('visibilitychange',()=>{
  const s=session
  if(!s?.ready)return
  if(document.hidden)flush(s)
  else if(!modal.open&&['home','history'].includes(view))pull(s)
 })
 return {control,open,login,sync,logout,importLocal,record,vaultUI,vault,restore}
})()
