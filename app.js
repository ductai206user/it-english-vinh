const icons={
cloud:'M7 18H6a5 5 0 010-10 7 7 0 0113 2 4 4 0 01-1 8h-1M12 21V11m-4 4 4-4 4 4',
book:'M12 6C9 4 6 3 2 4v15q5-1 10 2 5-3 10-2V4q-6-1-10 2v15M6 9l2 .5M6 13l2 .5',
file:'M14 2H6q-2 0-2 2v16q0 2 2 2h12q2 0 2-2V8zM14 2v6h6M8 12h8m-8 4h6',
layers:'M12 3L2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
save:'M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z',
time:'M12 3a9 9 0 1 0 .1 0M12 7v5l3 2',
history:'M3 10a9 9 0 1 1 1 7M3 4v6h6M12 7v5l4 2',
school:'M2 9L12 3l10 6H2ZM4 19h16M2 22h20M6 12v4m6-4v4m6-4v4',
edit:'M14 5l5 5M4 20l1-5L17 3q1-1 2 0l2 2q1 1 0 2L9 19zM13 21h8',
shuffle:'M3 6h3q2 0 4 3l5 7q1 2 4 2h2m-3-3 3 3-3 3M3 18h3q2 0 4-4m4-5q2-3 4-3h3m-3-3 3 3-3 3',
target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 6-6m0 0V3l-2 2v3h3l2-2h-3',
translate:'M2 5h12M8 2v3M4 9q2 4 7 7M12 5Q10 14 3 17M12 21l5-12 5 12M14 17h6',
text:'M4 6V3h16v3m-8-3v18m-4 0h8',
chat:'M5 4h14q3 0 3 3v8q0 3-3 3H9l-6 4V7q0-3 2-3ZM8 9h9M8 13h6',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
flag:'M5 22V4q4-3 8 0t7 0v10q-3 3-7 0t-8 0',
help:'M12 2a10 10 0 1 0 .1 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.01',
check:'M4 12l5 5L20 6', chart:'M4 20V9m8 11V4m8 16v-7',close:'M5 5l14 14M19 5L5 19'}
const $=s=>document.querySelector(s),main=$('main'),modal=$('#modal'),icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>',esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'),b=(s,fn,cl='',i='',tip='')=>'<button class="'+cl+'" onclick="'+esc(fn)+'" '+(tip?'aria-label="'+esc(tip)+'" title="'+esc(tip)+'"':'')+'>'+(i?icon(i):'')+s+'</button>', keys=Object.keys(Q),parts=['Tự luận','Ngữ pháp','Dịch Anh → Việt','Dịch Việt → Anh'], ins=['Answer the questions below.','Complete each sentence with the correct word or form.','Translate into Vietnamese.','Translate into English.'], pi=['chat','text','book','translate'],roman=['I','II','III','IV'], weights=[2,2,2.5,2.5], pOf=k=>'ogev'.indexOf(k[0]),ids=j=>keys.filter(k=>pOf(k)==j),tile=(j,i=pi[j])=>'<div class="tile tc'+j+'">'+icon(i)+'</div>',shuf=a=>{let v=a.slice();for(let j=v.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[v[i],v[j]]=[v[j],v[i]]}return v},fmt=n=>Number(n.toFixed(2)).toLocaleString('vi-VN')
let state={saved:[],seen:{},draft:null,history:[],practice:{}},storage='it-english-vinh-v1',temp,tab=0,view='home',year='',category=0,group='',filter='',query='',limit=10,markedOnly=false,run=null,section=0,submitting=false,storeFail=false
try{Object.assign(state,JSON.parse(localStorage.getItem(storage)||'{}'))}catch{}
function persist(){cloud.record();try{if(storage==='it-english-vinh-v1')localStorage.setItem(storage,JSON.stringify(state))}catch{if(!storeFail){storeFail=true;notify('Trình duyệt không lưu được. Hãy giữ tab này mở.')}}}
function notify(t){clearTimeout(temp);$('#toast').textContent=t;temp=setTimeout(()=>$('#toast').textContent='',3000)}
function pop(title,content,actions=''){modal.classList.remove("sheet");modal.innerHTML='<div class="row" style="margin-top:0"><h2>'+title+'</h2>'+b('','modal.close()','','close','Đóng')+'</div>'+content+'<div class="controls">'+actions+'</div>';if(!modal.open)modal.showModal();modal.scrollTop=0}
function header(){ $('header').innerHTML='<div>'+b('<span class="mark">'+icon('book')+'</span>IT English','go(0)','logo')+'<nav>'+[0,1,4,2,3].map(j=>b(['Luyện đề','Ôn từng phần','Đã lưu','Lịch sử','Từ vựng'][j],'go('+j+')',j==tab?'active':'',['file','layers','save','history','book'][j])).join('')+'</nav><div class="head-tools">'+cloud.control()+gemini.control()+b('','help()','avatar','help','Hướng dẫn ôn tập')+'</div></div>'}
function help(){pop('Hướng dẫn ôn tập','<p>Đề gốc dài 90 phút. Web giữ 4 phần đầu, tối đa 9 điểm. Phần viết 100 từ được ôn riêng. Bạn có thể chọn thời lượng trước khi làm.</p><p>Ngữ pháp được đối chiếu với đáp án tham khảo. Tự luận và dịch được ước tính theo ý chính tại máy. Bật Gemini để chấm câu tự gõ theo nghĩa. Vào Ôn từng phần, chọn nhóm rồi bấm Thi thử phần này để tự gõ hoặc ghép từ. Đề các năm và đề trộn giữ cách làm gốc. Web có thể bỏ sót cách diễn đạt đúng hoặc hiểu sai ngữ cảnh. Hãy xem đáp án và điều chỉnh điểm khi cần. Không có đáp án chính thức của giảng viên.</p><p>Câu hỏi dựa trên ảnh đề, danh sách thảo luận và giáo trình <b>Tiếng Anh chuyên ngành Công nghệ Thông tin</b> của Thạch Bình Cường và Hồ Xuân Ngọc. Một số lỗi gõ đã được chuẩn hóa. Số trang là trang in, cộng 1 để tìm trong PDF.</p><p>Khi ôn, bấm <b>Gợi ý 1 chữ</b> để mở từng chữ cái hoặc <b>Thêm 1 từ</b> để mở hết từ tiếp theo. Nếu phần đầu đã khớp, gợi ý tiếp tục từ chỗ bạn vừa gõ. Chọn <b>Chữ đầu mỗi từ</b> để nhớ cấu trúc câu. Bấm <b>Ẩn gợi ý</b> để thử lại. Khi thi, gợi ý sẽ tắt.</p><p>Ôn từ vựng bằng thẻ hoặc trắc nghiệm. Thi thử sau ôn ưu tiên các câu liên quan đến nội dung đã học. Trong Ôn từng phần và Thi thử sau ôn, bạn có thể ẩn hoặc hiện tiếng Việt theo từng câu. Bấm Tra từ rồi chạm vào từ hoặc cụm từ trong câu hỏi để xem nghĩa và cách dùng. Chỉ Thi thử sau ôn có nút Kiểm tra vị trí khi ghép từ. Chế độ khách lưu trên trình duyệt. '+(firebaseSettings?'Đăng nhập để đồng bộ tiến độ, từ vựng, bài làm dở và lịch sử. ':'')+'Trang Lịch sử hiển thị 30 lần làm gần nhất.</p>',b('Đã hiểu','modal.close()','primary'))}
function go(j){modal.close();tab=j;run=null;view=['home','study','saved','history','words'][j];group=query=filter='';markedOnly=false;limit=10;header();[home,study,study,historyView,wordHome][j]();window.scrollTo(0,0)}
function choose(j){category=j;go(1)}
function resumeBlock(){let d=state.draft;return d?'<div class="panel savedline" style="padding:16px 20px;margin-bottom:20px"><div><h3>'+esc(d.title)+' · Đang làm</h3><div class="hint">'+answered(d)+'/'+d.ids.flat().length+' câu đã điền · '+(d.end?time(d):'Không giới hạn')+'</div></div>'+b('Tiếp tục','resume()','primary')+'</div>':''}
function home(){
 main.innerHTML=resumeBlock()+'<section class="hero"><div><div class="label">'+icon('school')+'Trường Đại học Vinh</div><h1>Tiếng Anh chuyên ngành CNTT</h1><div class="meta"><span>'+icon('layers')+'4 phần thi</span><span>'+icon('time')+'90 phút</span><span>'+icon('target')+'Thang điểm 9</span></div><div class="controls">'+mockBtn()+b('Ôn từng phần','go(1)','outline','book')+'</div></div><img src="desk.svg" alt=""></section><div class="columns"><section class="panel list"><div class="row"><h2>Đề thi các năm</h2><select aria-label="Lọc năm" onchange="year=this.value;paperList()">'+['','2026','2025','2024','2021','Khác'].map(s=>'<option value="'+s+'" '+(s==year?'selected':'')+'>'+(s||'Tất cả năm')+'</option>').join('')+'</select></div><div id="papers"></div><div class="shufflebar">'+b('Trộn đề ngẫu nhiên','setup(-1)','link','shuffle')+'</div></section><aside class="stack"><div class="panel"><div class="row"><h2 class="smalltitle">Tiến độ ôn tập</h2>'+icon('chart')+'</div><p class="hint" style="margin-top:5px">Đã ôn '+Object.keys(state.seen).length+' / '+keys.length+' mục</p><div class="sections">'+parts.map((t,j)=>{let ls=ids(j),n=ls.filter(k=>state.seen[k]).length;return b(tile(j)+'<div><div class="row">'+t+'<span class="hint">'+n+'/'+ls.length+'</span></div><div class="track"><i style="width:'+n/ls.length*100+'%"></i></div></div>','choose('+j+')','section')}).join('')+vocabProgress()+'</div>'+b('Ôn câu cần xem lại','mistakes()','outline wide','history')+'</div><div class="panel"><h3>Phân bổ điểm</h3>'+parts.map((p,j)=>'<div class="row hint" style="margin-top:13px"><span>'+roman[j]+'. '+p+'</span><b>'+fmt(weights[j])+' điểm</b></div>').join('')+'<div class="sep"></div><p class="hint">Bài viết 100 từ (1 điểm) ôn riêng.</p></div></aside></div>';paperList()}
function paperList(){$('#papers').innerHTML=[5,4,3,2,1,0,6].filter(i=>!year||(year=='Khác'?!papers[i].date:papers[i].date.endsWith(year))).map((i,j)=>{let p=papers[i],h=state.history.find(d=>d.k==p.k);return '<div class="paper">'+tile(j%4,'file')+'<div class="grow"><h3>'+p.title+'</h3><div class="hint">'+p.code+(h?' · Đã làm':'')+'</div></div><div class="length"><span>'+icon('layers')+p.ids.flat().length+' câu</span><span>'+icon('time')+'90 phút</span></div>'+b(h?'Làm lại':'Vào thi','setup('+i+')','soft')+'</div>'}).join('')}
function mix(){
 let pool=shuf(ids(0).slice(0,42).filter(k=>k!='o35')).slice(0,4),g=shuf(['A','B','P','X','W','R'])[0],gs=g=='A'?upExercise:ids(1).filter(k=>k[1]==g)
 if(g=='W')gs=gs.filter(k=>k!='gW4');if(g=='P')gs=gs.filter(k=>!['gP7','gP15'].includes(k))
 const balanced=(list,count)=>shuf([...new Set(list.map(k=>Q[k].group))]).slice(0,count).map(a=>shuf(list.filter(k=>Q[k].group==a))[0])
 return {k:'mix',title:'Đề trộn ngẫu nhiên',ids:[pool,shuf(gs).slice(0,8),balanced(ids(2).filter(k=>Q[k].group!='Unit 15'),5),balanced(ids(3).slice(0,28),5)]}}
let pending
function setup(i){pending=i===-2?mock():i<0?mix():papers[i];let d=pending
 pop(d.title,'<div class="hint">'+(d.code||'Chọn câu từ ngân hàng đã đối chiếu, không gồm Unit 15.')+'</div>'+d.ids.map((ls,j)=>'<div class="row"><span>'+roman[j]+'. '+parts[j]+'</span><span class="hint">'+ls.length+' câu · '+fmt(weights[j])+' điểm</span></div>').join('')+'<div class="sep"></div><label class="row">Thời gian<select id="dur">'+[90,75,60,45,0].map(n=>'<option value="'+n+'">'+(n?n+' phút':'Không giới hạn')+'</option>').join('')+'</select></label><p class="hint">Đề gốc có thêm phần viết 1 điểm. Bài này chấm trên 9. Câu dịch được chấm theo ý. Bài tự nộp khi hết giờ. Đồng hồ vẫn chạy khi rời trang.</p>'+(isDrill(d)?modePicker():'')+gradingNotice()+(d.g=='D'?'<div class="bank">Một số câu in thiếu đáp án. Có thêm lựa chọn báo lỗi để bạn xử lý.</div>':'')+(state.draft?'<p class="tag warm">Bắt đầu sẽ thay bài đang làm.</p>':''),b('Hủy','modal.close()','outline')+b(state.draft?'Thay bài và bắt đầu':'Bắt đầu làm bài','begin()','primary'))}
function begin(){let m=+$('#dur').value,mode=$('#inputMode')?.value||'type';modal.close();state.draft={...pending,mode,ans:{},flags:[],points:{},start:Date.now(),end:m?Date.now()+m*60000:0,section:pending.part??0};persist();resume()}
function resume(){run=state.draft;if(!run)return;view='test';section=run.section;tab=0;header();if(run.end&&Date.now()>=run.end)return finish(true);exam()}
function time(d){if(!d.end)return 'Tự do';let t=Math.max(0,Math.ceil((d.end-Date.now())/1000));return [Math.floor(t/60),t%60].map(s=>('0'+s).slice(-2)).join(':')}
function answered(d){return d.ids.flat().filter(k=>d.ans[k]?.trim()).length}
const norm=v=>String(v||'').trim().toLowerCase().replace(/[.!?]$/,'').replace(/\s*[,;/]\s*/g,'/').replace(/\s+/g,' ')
function auto(k,val){let q=Q[k];return [q.a.split(' · ')[0],...(q.alt||[])].map(norm).includes(norm(val))}
function update(k,val){if(view=='test'){if(run.end&&Date.now()>=run.end)return finish(true);run.ans[k]=val;$('#tot').textContent=answered(run);$('#n'+k).classList.toggle('done',!!val.trim())}else{state.practice[k]=val;let f=$('#f'+k);if(f){f.request=null;f.innerHTML=''}}persist()}
function field(k,v){
 let q=Q[k],grammar=pOf(k)==1
 if(q.opts?.length)return '<div class="opts">'+q.opts.map((x,i)=>'<label class="opt"><input type="radio" name="'+k+'" value="'+esc(x)+'" '+(x===v?'checked':'')+' onchange="update(\''+k+'\',this.value)">'+(q.opts.length>2?(i==4?'Báo lỗi · ':String.fromCharCode(65+i)+'. '):'')+esc(x)+'</label>').join('')+'</div>'
 let at=' aria-label="Câu trả lời '+k+'" spellcheck="false" autocomplete="off" oninput="update(\''+k+'\',this.value)" placeholder="'+(grammar?(q.q.match(/____/g)||[]).length>1?'Ngăn cách các đáp án bằng dấu /':'Nhập đáp án…':pOf(k)==2?'Nhập bản dịch tiếng Việt…':'Viết câu trả lời bằng tiếng Anh…')+'"'
 return grammar?'<input type="text" '+at+' value="'+esc(v)+'">':'<textarea rows="3" '+at+'>'+esc(v)+'</textarea>'}
function saveBtn(k){let yes=state.saved.includes(k);return b('',"bookmark('"+k+"',this)",yes?'saved':'','save',yes?'Bỏ lưu':'Lưu câu hỏi')}
function bookmark(k,el){let yes=state.saved.includes(k);if(yes)state.saved=state.saved.filter(t=>t!=k);else state.saved.push(k);persist();el.outerHTML=saveBtn(k);notify(yes?'Đã bỏ lưu':'Đã lưu câu hỏi');if(view=='saved')listCards()}
function toggleFlag(k,el){let yes=run.flags.includes(k);if(yes)run.flags=run.flags.filter(x=>x!=k);else run.flags.push(k);persist();el.classList.toggle('warm',!yes);$('#n'+k).classList.toggle('flag',!yes)}
function showQ(k){let q=Q[k];let specific={A:{o5:'How many sections are there in a standard computer system? What are they?'},B:{o10:'How many parts are there in a CPU? What are they?',o11:'What’s the function of Control Unit?'},C:{o16:'What memory section is also known as “firm ware”?'},D:{o6:'What’s the function of CPU?'},E:{o26:'What is the standard display system for many personal computer?'},F:{o9:'How many parts in peripherals? What are they?'}};if(specific[run.k]?.[k])return specific[run.k][k];if(run.k=='C'&&k=='o41')return 'What do the acronyms ‘CAD’, ‘CAE’, and ‘CAM’ stand for?';if(run.k=='D'&&k=='o32')return 'What are the advantages of hard disks over floppies?';if(['D','G'].includes(run.k)&&k=='o45')return 'What are the advantages of a computer mouse over the keyboard?';return q.q}
function jump(j,k){if(j!==section){section=j;if(view=='test'){run.section=j;persist()}exam()}if(!k)window.scrollTo(0,0);if(k)$('#c'+k)?.scrollIntoView({behavior:'smooth',block:'center'})}
function exam(){
 const review=view=='review',d=run,s=d.ids[section],upSet=section==1&&s.some(k=>k[1]=='U')&&s.every(k=>['A','U'].includes(k[1])),bank=upSet?Q.gU9.bank:Q[s[0]].bank,shared=upSet||bank&&s.every(k=>Q[k].bank==bank)
 main.innerHTML='<div class="row clockbar"><div><h2>'+esc(d.title)+'</h2><span class="hint">'+(review?'Đối chiếu bài làm':storage==='it-english-vinh-v1'?'Tự lưu trên trình duyệt':'Tự lưu theo tài khoản')+'</span></div><div class="actions">'+(review?'':'<span class="clock flex">'+icon('time')+'<span id="clock">'+time(d)+'</span></span>')+b(review?'Lịch sử':'Lưu & thoát',review?'go(3)':'go(0)','link')+'</div></div>'+(review?scoreBox(d):'')+'<div class="columns exam"><div class="stack"><div class="panel"><div class="row"><h2>'+roman[section]+'. '+parts[section]+'</h2><span class="tag">'+fmt(weights[section])+' điểm</span></div><p class="hint block">'+(section==1&&s.every(k=>Q[k].opts?.length)?'Choose the correct answer.':section==1&&d.k==='part'?'Điền hoặc chọn đáp án.'+(s.some(k=>Q[k].manual)?' Với bài tiền tố Unit 4, ghi các từ có tiền tố theo thứ tự.':'')+' Ngăn cách nhiều đáp án bằng dấu /.':ins[section])+'</p>'+(shared?'<div class="bank">'+bank+'</div>':'')+'</div>'+s.map((k,i)=>'<article class="card panel" id="c'+k+'"><div class="row"><b class="label">Câu '+(i+1)+'</b><div class="flex">'+(review?'':b('',"toggleFlag('"+k+"',this)",d.flags.includes(k)?'warm':'','flag','Đánh dấu xem lại'))+saveBtn(k)+'</div></div>'+(Q[k].bank&&!shared?'<div class="bank">'+Q[k].bank+'</div>':'')+mockHelp.prompt(k,showQ(k))+(review?'<div id="r'+k+'">'+result(k)+'</div>':testField(k))+'</article>').join('')+'<div class="row">'+(d.part==null&&section?b('Phần trước','jump('+(section-1)+')','outline'):'<span></span>')+(d.part==null&&section<3?b('Phần tiếp theo','jump('+(section+1)+')','primary'):review?b('Xem kết quả','summary()','primary'):b('Nộp bài','submitTest()','primary'))+'</div></div><aside class="panel sticky"><div class="row"><h3>'+(review?'Chấm bài':'<span id="tot">'+answered(d)+'</span>/'+d.ids.flat().length+' câu đã điền')+'</h3>'+b('Danh sách',"this.closest('aside').classList.toggle('show')",'mobile soft','grid')+'</div><div class="mapper">'+activeParts(d,(l,j)=>'<div class="line block"></div>'+b(roman[j]+'. '+parts[j],'jump('+j+')',section==j?'link':'')+'<div class="numgrid">'+l.map((k,i)=>b(i+1,"jump("+j+",'"+k+"')",(review?(d.points[k]===undefined?'':d.points[k]==1?'ok':'bad'):(d.ans[k]?.trim()?'done ':'')+(d.flags.includes(k)?' flag':'')))).join('')+'</div>')+'<div class="sub">'+(review?'Trắng · Chờ chấm &nbsp; Đỏ · Cần ôn':'Tím · Đã điền &nbsp; Vàng · Đánh dấu')+'</div></div><div class="controls">'+(review?b('Xem kết quả','summary()','primary wide'):b('Nộp bài','submitTest()','primary wide','check'))+'</div></aside></div>'
 const flatIds=d.ids.flat()
 main.querySelectorAll('.numgrid button').forEach((el,i)=>{el.id='n'+flatIds[i]})
 window.scrollTo(0,0)}

function submitTest(){let left=run.ids.flat().length-answered(run);pop('Nộp bài làm?', '<p>'+(left?'Còn '+left+' câu chưa điền. Câu bỏ trống được tính 0 điểm.':'Bạn đã trả lời tất cả các câu.')+'</p><p class="hint">Có '+run.flags.length+' câu đánh dấu. Bạn sẽ thấy đáp án đầy đủ khi nộp. Tự luận và dịch được chấm theo ý.</p>'+gradingNotice(),b('Làm tiếp','modal.close()','outline')+b('Xác nhận nộp','finish(false)','primary'))}
function finish(expired=false){
 const d=state.draft
 if(!d)return
 modal.close()
 d.done=expired?d.end:Date.now()
 d.expired=expired
 for(const k of d.ids.flat()){
  const v=d.ans[k]||''
  d.points[k]=!v.trim()?0:joined(d,k)?joinScore(k,v):localScore(k,v)
  state.seen[k]=d.points[k]===1?'ok':'redo'
 }
 // Do not retain discarded typed drafts or tile permutations in history.
 if(d.boards)for(const k in d.boards)d.boards[k]={mode:d.boards[k].mode}
 state.draft=null
 state.history.unshift(d)
 state.history=state.history.slice(0,30)
 persist()
 run=d;view='review';tab=3;header();section=d.part??0
 exam();summary()
 if(gemini.enabled())gradePaper(d)
}
setInterval(()=>{let d=state.draft;if(!d?.end)return;if(d.end<=Date.now())return finish(true);if(view=='test'&&$('#clock'))$('#clock').textContent=time(d)},1000)
function info(d){let ls=d.ids.map((ids,j)=>ids.reduce((v,k)=>v+(d.points[k]||0)*weights[j]/ids.length,0)),left=d.ids.flat().filter(k=>d.points[k]==null);return {ls,left,total:ls.reduce((x,y)=>x+y,0)}}
function scoreBox(d){
 const {ls,left,total}=info(d)
 const heading=left.length||grading.has(d)?'Tạm tính':'Điểm tham khảo'
 return '<section id="score" class="panel block"><div class="row bar" style="margin-top:0"><div><div class="hint">'+heading+'</div><h2>'+fmt(total)+' / '+fmt(maxPoints(d))+' điểm</h2></div>'+
 (left.length?b('Chấm '+left.length+' câu còn lại','nextPending()','soft'):b('Luyện lại câu sai','retry()','soft'))+
 '</div><div class="chips">'+fullBtn()+activeParts(d,(_,j)=>b(roman[j]+'. '+fmt(ls[j])+' / '+fmt(weights[j]),'jump('+j+')'))+
 '</div>'+gradingStatus(d)+'</section>'
}
function summary(){
 const d=run,{ls,left,total}=info(d)
 const title=(left.length||grading.has(d)?'Tạm tính ':'Kết quả ')+fmt(total)+' / '+fmt(maxPoints(d))
 pop(title,'<p id="reviewOverview">'+(d.expired?'Đã hết giờ. ':'')+esc(d.title)+'</p>'+
 activeParts(d,(_,j)=>'<div class="row">'+parts[j]+'<b>'+fmt(ls[j])+' / '+fmt(weights[j])+'</b></div>')+
 '<div class="hint">'+Math.floor((d.done-d.start)/60000)+' phút '+Math.floor((d.done-d.start)/1000%60)+' giây · Đã lưu trong Lịch sử</div>'+
 gradingStatus(d)+'<p class="hint">Chọn “Xem bài” để xem nhận xét hoặc tự điều chỉnh điểm.</p>',
 b('Xem bài','modal.close()','outline')+(left.length?b('Tự chấm ngay','nextPending()','soft'):'')+fullBtn())
}
function nextPending(){modal.close();let k=info(run).left[0];if(k)jump(pOf(k),k);else summary()}
function result(k){
 let v=run.points[k],r=run.ans[k]||'',j=pOf(k)
 return '<div class="hint">Bài làm của bạn</div><p class="response">'+(esc(r)||'Bỏ trống')+'</p>'+reference(k)+(r.trim()&&(j!==1||joined(run,k))?explain(run,k)+'<div class="sub">Chọn mức điểm nếu bạn muốn tự điều chỉnh.</div>':'')+'<div class="controls"><span class="tag '+(v==1?'ok':v==null?'warm':'bad')+'">'+(v==null?'Chưa chấm':fmt(v*weights[j]/run.ids[j].length)+' điểm')+'</span>'+(r.trim()?'<div class="chips">'+(j===1?[0,1]:j>=2?[0,.25,.5,.75,1]:[0,.5,1]).map(x=>b(j>=2?x*100+'%':x==1?'Đúng':x==0?'Sai':'Đúng một phần',"grade('"+k+"',"+x+")",v===x?'active':'')).join('')+'</div>':'')+'</div>'+(v!=null&&info(run).left.length?b('Câu chưa chấm tiếp theo','nextPending()','link'):'')}
function reference(k){let q=Q[k];return '<div class="feedback"><strong>Đáp án tham khảo</strong>'+esc(q.a)+(q.n?'<p class="hint">'+esc(q.n)+'</p>':'')+'</div><div class="sub">'+esc(q.src)+(q.refs?' · '+q.refs.join(' • '):'')+'</div>'+(q.long?'<details><summary>Đoạn đầy đủ theo giới hạn ôn</summary><p>'+esc(q.long[0])+'</p><p>'+esc(q.long[1])+'</p></details>':'')}
function grade(k,v){(run.manual??={})[k]=true;let before=info(run).left.length;run.points[k]=v;state.seen[k]=v==1?'ok':'redo';persist();let pos=$('#c'+k).getBoundingClientRect().top;$('#r'+k).innerHTML=result(k);$('#score').outerHTML=scoreBox(run);$('#n'+k).className=v==1?'ok':'bad';window.scrollBy(0,$('#c'+k).getBoundingClientRect().top-pos);if(before&&!info(run).left.length)summary()}
function historyView(){main.innerHTML=resumeBlock()+'<h1 class="title">Lịch sử làm bài</h1><div class="studybody">'+(state.history.length?state.history.map((d,i)=>{let a=info(d);return '<div class="panel savedline"><div><h3>'+esc(d.title)+'</h3><div class="hint">'+new Date(d.done).toLocaleString('vi-VN')+' · '+answered(d)+'/'+d.ids.flat().length+' câu đã điền</div></div><b>'+fmt(a.total)+' / '+fmt(maxPoints(d))+(a.left.length?' (tạm tính)':'')+'</b>'+b(a.left.length?'Chấm tiếp':'Xem bài','openHistory('+i+')','soft')+'</div>'}).join(''):empty('Chưa có bài đã nộp','Kết quả sẽ xuất hiện ở đây khi bạn nộp bài.'))+'</div>'}
function openHistory(i){run=state.history[i];view='review';section=run.part??0;exam();if(info(run).left.length)nextPending()}
function empty(t,p){return '<div class="panel empty"><h3>'+t+'</h3><p class="hint">'+p+'</p>'+b('Về kho đề','go(0)','soft')+'</div>'}
let retryList=[]
function retry(){let v=run.ids.flat().filter(k=>run.points[k]<1);if(!v.length)return notify('Bạn đã đạt trọn điểm bài này.');go(1);retryList=v;markedOnly=2;study()}
function mistakes(){go(1);markedOnly=true;study()}
function study(){
 const saved=view=='saved',all=saved||markedOnly,base=all?keys:ids(category)
 main.innerHTML='<div class="row bar" style="margin-top:0"><h1 class="title">'+(saved?'Câu đã lưu':markedOnly?'Câu cần xem lại':'Ôn từng phần')+'</h1>'+'<div class="actions">'+b('Lý thuyết ngữ pháp','theory()','outline','book')+b('Thi thử 4 phần','setup(-2)','outline','target')+'</div>'+'</div>'+(all?b('Ôn theo từng phần','go(1)','link'):'<div class="studygrid">'+parts.map((t,j)=>b(tile(j)+'<div>'+t+'<br><small>'+ids(j).length+' mục</small></div>','choose('+j+')',j===category?'active':'')).join('')+'</div>')+'<div class="studybody"><div class="panel"><div class="chips">'+(all?['Tất cả',...parts]:['Tất cả',...new Set(base.map(k=>Q[k].group))]).map((t,j)=>b(t,'setGroup(this,'+j+')',!group&&!j||group==t?'active':'')).join('')+'</div><div class="filters"><input type="search" placeholder="Tìm trong câu hỏi…" aria-label="Tìm câu hỏi" value="'+esc(query)+'" oninput="query=this.value;limit=10;listCards()"><select aria-label="Lọc câu" onchange="filter=this.value;limit=10;listCards()">'+['Tất cả câu','Từng ra thi','Chưa ôn','Cần xem lại','Chưa thấy trong đề'].map((s,j)=>'<option value="'+(j||'')+'" '+(filter==j?'selected':'')+'>'+s+'</option>').join('')+'</select></div></div><div id="cards"></div><div class="controls studyend">'+b('Ôn từ vựng','go(4)','outline','book')+'<span id="partBottom"></span>'+'</div></div>';listCards();window.scrollTo(0,0)}
function setGroup(el,j){group=j?el.textContent:'';el.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x==el));limit=10;listCards()}
function listCards(){
 const all=view=='saved'||markedOnly
 let pool=view=='saved'?state.saved:markedOnly===2?retryList:markedOnly?keys.filter(k=>state.seen[k]=='redo'):ids(category)
 let ls=pool.filter(k=>{let q=Q[k];return (!group||group==(all?parts[pOf(k)]:q.group))&&norm(q.q).includes(norm(query))&&(!filter||[true,!!q.refs,!state.seen[k],state.seen[k]=='redo',!q.refs][filter])})
 $('#partBottom').innerHTML=ls.length&&ls.every(k=>pOf(k)===pOf(ls[0]))?b('Thi thử phần này','setupPart()','primary','target'):''
 const studyingUp=group===Q.gA1.group
 if(studyingUp)ls.sort((a,b)=>upExercise.indexOf(a)-upExercise.indexOf(b))
 const count=studyingUp?Math.max(limit,upExercise.length):limit
 $('#cards').innerHTML=sectionAction(ls)+'<div class="row boxhead"><span class="hint">'+ls.length+' mục</span>'+b('Xóa bộ lọc','resetFilters()','link')+'</div>'+(ls.length?'<div class="stack">'+ls.slice(0,count).map((k,i)=>{let q=Q[k];return '<article class="panel card" id="c'+k+'"><div class="row"><div class="actions"><span class="label">'+(i+1)+'. '+esc(q.group)+'</span>'+(q.refs?'<span class="tag">Đã thi</span>':'')+'<span id="status'+k+'">'+statusTag(k)+'</span></div>'+saveBtn(k)+'</div><div class="hint">'+parts[pOf(k)]+'</div>'+(q.bank?'<div class="bank">'+(studyingUp?Q.gU9.bank:q.bank)+'</div>':'')+mockHelp.prompt(k,q.q)+field(k,state.practice[k])+studyHint(k)+'<footer>'+b('Xem đáp án',"reveal('"+k+"',false)",'link')+(!q.manual?b(pOf(k)!==1?'Chấm theo ý':'Kiểm tra',"reveal('"+k+"',true)",'soft'):'')+'</footer><div id="f'+k+'"></div></article>'}).join('')+'</div>'+(ls.length>count?b('Xem thêm','more()','outline more'):''):empty(!pool.length&&view=='saved'?'Chưa lưu câu nào':markedOnly&&!pool.length?'Chưa có câu cần ôn lại':'Không có câu phù hợp',view=='saved'?'Bấm biểu tượng đánh dấu trang ở cạnh câu hỏi để lưu.':'Bạn có thể chọn phần khác hoặc xóa bộ lọc.'))}
function resetFilters(){filter=query=group='';limit=10;study()}
function more(){let y=scrollY;limit+=10;listCards();window.scrollTo(0,y)}
function statusTag(k){return state.seen[k]=='read'?'<span class="tag">Đã xem</span>':state.seen[k]?'<span class="tag '+(state.seen[k]=='ok'?'ok':'warm')+'">'+(state.seen[k]=='ok'?'Đã nhớ':'Cần ôn')+'</span>':''}
function seen(k,ok){state.read??={};state.read[k]=Date.now();state.seen[k]=ok?'ok':'redo';persist();$('#status'+k).innerHTML=statusTag(k);notify(ok?'Đã ghi nhận':'Đã thêm vào câu cần xem lại')}
async function reveal(k,check){
 const el=$('#f'+k)
 if(!check&&el.innerHTML){el.request=null;el.innerHTML='';return}
 const v=state.practice[k]||'',written=pOf(k)!==1
 if(check&&!v.trim())return notify('Hãy điền câu trả lời trước.')
 let score=check?localScore(k,v):0,extra=''
 const ticket=Symbol()
 el.request=ticket
 if(check&&written){
  extra='<p class="hint">Ước tính tại máy</p>'+(pOf(k)>=2?breakdown(k,v):'')
  if(norm(v)===norm(Q[k].a))extra='<p class="hint">Khớp đáp án mẫu.</p>'
  else if(gemini.enabled()){
   el.innerHTML='<p role="status" class="hint">Gemini đang chấm theo nghĩa…</p>'
   try{
    const [hit]=await gemini.assess([aiRow(k,v)])
    score=hit.score
    extra='<div class="assessment"><b>Gemini</b><p>'+esc(hit.reason)+'</p></div>'
   }catch(e){extra='<p class="caution">'+esc(e.message)+'</p>'+extra}
   if(!el.isConnected||ticket!==el.request||state.practice[k]!==v)return
  }
 }
 if(check)seen(k,score===1)
 else if(!state.seen[k]){state.seen[k]='read';$('#status'+k).innerHTML=statusTag(k)}
 state.read[k]=Date.now();persist()
 const label=written?'Mức độ đúng ý · '+fmt(score*100)+'%':score?'Chính xác':'Chưa khớp đáp án'
 el.innerHTML=(check?'<b class="tag '+(score===1?'ok':'warm')+'">'+label+'</b>'+extra:'')+reference(k)+
 '<div class="controls">'+b('Cần ôn lại',"seen('"+k+"',false)",'outline')+b('Đã nhớ',"seen('"+k+"',true)",'primary','check')+b('Ẩn đáp án',"reveal('"+k+"',false)",'link')+'</div>'
}
function theory(){pop('Ngữ pháp',notes.map(page=>'<details><summary>'+page[0].split('|')[0]+'</summary><div class="hint">'+page[0].split('|')[1]+'</div>'+page.slice(1).filter(l=>!['s','t'].includes(l[0])).map(l=>'<p class="'+(l[0]=='h'?'label':'')+'">'+esc(l.slice(1).split('|').join(' · '))+'</p>').join('')+'</details>').join(''))}
