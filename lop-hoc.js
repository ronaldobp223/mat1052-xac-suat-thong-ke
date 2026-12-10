const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const href = (url, label) => '<a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(label)+'</a>';
const hub = "https://mat1052-study-hub.vercel.app";
let saved={};
try {saved=JSON.parse(localStorage.getItem("uet-mat1052-v1"))||{}} catch {}
function save(){try{localStorage.setItem("uet-mat1052-v1",JSON.stringify(saved))}catch{}}
const options=lessons.map((l,i)=>'<option value="'+(i+1)+'">'+(i+1)+'</option>').join('');
$("week").innerHTML=lessons.map(([title],i)=>'<option value="'+(i+1)+'">'+(i+1)+' · '+esc(title)+'</option>').join('');
$("week").value=lessons[saved.week-1]?saved.week:1;
$("filterWeek").innerHTML='<option value="0">Tất cả</option>'+options;
const sessions=[
["Thứ hai · 90 phút","20 phút nhớ lại tuần trước, 45 phút đọc slide, 25 phút viết lại khái niệm bằng ví dụ của bạn."],
["Thứ tư · 120 phút","20 phút tự kiểm tra, 70 phút giải tay bài trong PDF, 30 phút đối chiếu và ghi bước sai."],
["Thứ sáu · 120 phút","30 phút vẽ hoặc mô phỏng ví dụ, 60 phút giải câu Study Hub, 30 phút giải thích kết quả bằng lời."],
["Chủ nhật · 90 phút","45 phút làm xen kẽ bài mới và bài tuần trước, 30 phút làm lại câu sai, 15 phút lên kế hoạch tuần tới."]];
function renderLesson(){
 const w=Number($("week").value),[title,idea,example,q,opts,key,why]=lessons[w-1], tag=String(w).padStart(2,'0');
 saved.week=w;save();
 const docs=resources.filter(p=>p.includes('week'+tag)||p.includes('set_'+tag));
 $("lesson").innerHTML='<small>TUẦN '+tag+'</small><h3>'+esc(title)+'</h3><p>'+esc(idea)+'</p><p class="example"><b>Ví dụ.</b> '+esc(example)+'</p><h4>Tự kiểm tra</h4><p>'+esc(q)+'</p><div class="answers"></div><p id="feedback" role="status"></p><div class="links">'+docs.map(p=>href(p,p.includes("Problem")?"Bài tập PDF":p.includes("plotnine")?"Slide plotnine":"Slide bài giảng")).join('')+(hubBank.some(row=>row.week===w)?href(hub+'/?week='+w,'Câu hỏi Study Hub'):'')+'</div>';
 const course='Hoc_lieu_MAT1052_UET.html#lesson/'+w+'/';
 const more=document.createElement('div');more.className='links lesson-more';
 more.innerHTML=[['learn','Bài giảng và mô phỏng'],['practice','Bài tự luyện có gợi ý'],['quiz','Quiz 10 câu'],['source','Đọc sâu STAT20']].map(([route,label])=>href(course+route,label)).join('');
 if(localBank.some(row=>row[0]===w)){
  const jump=document.createElement('a');jump.href='#kho';jump.textContent='Lọc ngân hàng bài tuần '+w;
  jump.onclick=()=>{$("source").value='pdf';$("filterWeek").value=w;$("query").value='';pageIndex=0;renderBank()};more.prepend(jump);
 }
 $("lesson").append(more);
 opts.split('|').forEach((o,i)=>{const b=document.createElement('button');b.textContent=o;b.onclick=()=>{document.querySelectorAll('.answers button').forEach(a=>a.setAttribute('aria-pressed',a===b));$("feedback").textContent=i===key?'Đúng. '+why:'Chưa đúng. '+why;};document.querySelector('.answers').append(b)});
 $("schedule").innerHTML='<h3>Tuần '+w+' · '+esc(title)+'</h3>'+sessions.map(([t,d],i)=>'<label class="slot"><input type="checkbox" '+(saved['s'+w+'-'+i]?'checked':'')+'> <b>'+t+'</b><span>'+(i===2 && w>7 ? d.replace('câu Study Hub','bài tự luyện theo tuần') : d)+'</span></label>').join('');
 $("schedule").querySelectorAll('input').forEach((c,i)=>c.onchange=()=>{saved['s'+w+'-'+i]=c.checked;save()});
}
$("week").onchange=renderLesson;renderLesson();
const rows={pdf:localBank.map(([week,num,title,page,file])=>({week,title:'Bài '+num+' · '+title,detail:'Bộ bài tập UET · Trang '+page,url:file+'#page='+page})),hub:hubBank.map(({week,id,type,level})=>({week,title:id,detail:[type,level,'Study Hub'].filter(Boolean).join(' · '),url:hub+'/cau-hoi/'+id}))};
let pageIndex=0;
function fold(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase()}
function renderBank(){
 const hubMode=$("source").value==='hub';
 $("query").placeholder=hubMode?'Mã câu, dạng bài, mức độ':'Từ khóa trong tên bài';
 for(const opt of $("filterWeek").options){opt.disabled=opt.value!=='0'&&!rows[$("source").value].some(r=>r.week===Number(opt.value))}
 if($("filterWeek").selectedOptions[0]?.disabled)$("filterWeek").value='0';
 const w=Number($("filterWeek").value),term=fold($("query").value.trim());
 const list=rows[$("source").value].filter(r=>(!w||w===r.week)&&fold(r.title+' '+r.detail).includes(term));
 const pages=Math.max(1,Math.ceil(list.length/8));
 pageIndex=Math.min(pageIndex,pages-1);
 $("count").textContent=list.length+' bài phù hợp';
 $("results").innerHTML=list.slice(pageIndex*8,pageIndex*8+8).map(r=>'<a class="row" href="'+esc(r.url)+'" target="_blank" rel="noopener"><span>Tuần '+r.week+' · '+esc(r.detail)+'</span>'+esc(r.title)+' ↗</a>').join('')||'Hãy thử tuần hoặc từ khóa khác.';
 $("page").textContent=(pageIndex+1)+' / '+pages;$("prev").disabled=!pageIndex;$("next").disabled=pageIndex+1>=pages;
}
for(const id of ['source','filterWeek','query'])$(id).addEventListener('input',()=>{pageIndex=0;renderBank()});
$("prev").onclick=()=>{pageIndex--;renderBank()};$("next").onclick=()=>{pageIndex++;renderBank()};renderBank();
for(const [label,paths] of [['Đề cương và học liệu HTML',resources.filter(p=>!p.includes('/'))],['Slide bài giảng',resources.filter(p=>p.includes('/week'))],['Bộ bài tập',resources.filter(p=>p.includes('Problem/'))]]){
 $("library").insertAdjacentHTML('beforeend','<details><summary>'+label+' ('+paths.length+')</summary><ul>'+paths.map(p=>'<li>'+href(p,p.split('/').pop())+'</li>').join('')+'</ul></details>');
}
function draw(){
 const p=Number($("bias").value)/100,coeff=[1,8,28,56,70,56,28,8,1];$("prob").textContent=Math.round(100*p)+'%';
 const probs=coeff.map((c,k)=>c*p**k*(1-p)**(8-k)),max=Math.max(...probs);
 $("bars").innerHTML=probs.map((v,k)=>'<div class="col"><span>'+Math.round(100*v)+'%</span><div class="bar" style="height:'+Math.round(80*v/max)+'px"></div>'+k+'</div>').join('');
 $("expect").textContent='Số mặt ngửa kỳ vọng = 8 × '+p.toLocaleString('vi-VN')+' = '+(8*p).toLocaleString('vi-VN')+'. Mỗi cột cho biết xác suất có đúng số mặt ngửa ghi dưới cột.';
}
$("bias").oninput=draw;draw();
