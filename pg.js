// Dùng chung cho 3 trang PG (nhập số, kiểm kho, kiểm chéo). Nạp sau lang.js
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},raw(k){try{return localStorage.getItem(k)||''}catch(e){return ''}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const fm=n=>Math.round(n).toLocaleString(LOC()),dm=d=>d.split('-').reverse().slice(0,2).join('/'),nd=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
/** Số đơn vị nhỏ, chỉ hiện 1 thứ tiếng cho gọn (nhãn ô, mã hàng) */
const Q1=(vi,en)=>LANG==='en'?en:vi,W2=(vi,en)=>P(vi,en,'\n');
/** 5 số cuối của mã vạch, không để rớt dòng giữa chừng */
const cod_=k=>`<span style="white-space:nowrap">${Q1('mã','code')} …${esc(String(k).slice(-5))}</span>`;
/** 25, 26, 27/12 và 02/01 */
const dys_=l=>{const m={},k=[];l.forEach(d=>{const x=d.slice(5,7);if(!m[x]){m[x]=[];k.push(x)}m[x].push(d.slice(8))});return k.map(x=>m[x].join(', ')+'/'+x).join(', ')};
const wd_=d=>(en_()?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['CN','T2','T3','T4','T5','T6','T7'])[new Date(d+'T12:00:00Z').getUTCDay()],wdl_=d=>(en_()?['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']:['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'])[new Date(d+'T12:00:00Z').getUTCDay()];
/** Nhiều người gửi cùng lúc thì máy chủ báo bận, trang tự chờ rồi gửi lại */
async function api(o){for(let n=0;;n++)try{return await api1(o)}catch(e){if(n>3||!/^Hệ thống đang bận/.test(e.message))throw e;await new Promise(r=>setTimeout(r,1000+Math.random()*3000))}}
async function api1(o){if(!window.API_URL)throw Error('Chưa cấu hình API_URL trong config.js');let r,j;
  try{r=await fetch(API_URL,{method:'POST',body:JSON.stringify(o)})}catch(e){throw Error(navigator.onLine?W2('Không nối được với máy chủ. Thử lại sau ít phút, nếu vẫn lỗi báo PG Lead.','Cannot reach the server. Try again in a few minutes, then tell the PG Lead.'):W2('Mất mạng. Số đã nhập vẫn được giữ trên máy, hãy gửi lại khi có mạng.','You are offline. Your numbers are kept on this phone. Send again when you are back online.'))}
  try{j=await r.json()}catch(e){throw Error(W2('Máy chủ không phản hồi đúng. Thử lại hoặc báo PG Lead.','Unexpected server response. Try again or tell the PG Lead.'))}
  if(!j.ok)throw Error(/^Yêu cầu không hợp lệ/.test(j.error)?W2('Máy chủ chưa cập nhật bản mới. Báo PG Lead.','The server is not updated yet. Tell the PG Lead.'):j.error);return j}
const isAuth=m=>/^Mã hoặc PIN|^Sai quá/.test(m);
/** Thanh lọc dính trên danh sách. Bấm kính lúp thì ô tìm hiện ngay tại chỗ, gõ tới đâu danh sách lọc tới đó.
 * o = {chips: () => [[khoá, chữ, có tắt không]], cur: () => khoá đang chọn, pick(khoá), find()} */
function fBar(el,o){let on=false,q='';
  const top=()=>{const y=el.getBoundingClientRect().top;if(y<=1&&el.nextElementSibling)scrollBy(0,el.nextElementSibling.getBoundingClientRect().top-el.offsetHeight)};
  const dr=()=>{const x=el.scrollLeft;el.classList.toggle('fd',on);el.innerHTML=on?`<input type="text" id="${el.id}q" inputmode="search" enterkeyhint="done" autocomplete="off" value="${esc(q)}" placeholder="${P('Tên, loại hoặc mã vạch','Name, type or barcode',', ')}" aria-label="${P('Tìm sản phẩm','Find a product')}"><button type="button" class="sx" data-fx aria-label="${P('Đóng ô tìm','Close search')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>`:
    `<button type="button" class="sx" data-fo aria-label="${P('Tìm sản phẩm','Find a product')}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></button>`+o.chips().map(c=>`<button type="button" data-fc="${esc(c[0])}" aria-pressed="${o.cur()===c[0]}"${c[2]?' disabled':''}>${c[1]}</button>`).join('');el.scrollLeft=x};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('fo' in b.dataset){on=true;dr();el.scrollIntoView({block:'start'});$(el.id+'q').focus({preventScroll:true})}else if('fx' in b.dataset){on=false;q='';dr();o.find();top()}else{o.pick(b.dataset.fc);dr();top();const p=el.querySelector('[aria-pressed=true]');if(p)el.scrollTo({left:p.offsetLeft-60,behavior:'smooth'})}});
  el.addEventListener('input',e=>{e.stopPropagation();q=e.target.value;o.find()});
  return{draw:dr,get on(){return on},get w(){return on?nd(q).split(/\s+/).filter(Boolean):[]},hit(t){const x=nd(t);return this.w.every(y=>x.includes(y))},close(){on=false;q='';dr()}}}
/** Khung trang: đăng nhập, tải lại. load(…) là hàm tải dữ liệu của từng trang */
function pgBoot(load,have){const go=async(...a)=>{$('ld').hidden=false;$('rt').hidden=true;try{await load(...a);return true}catch(x){err(x.message);if(!have()){if(isAuth(x.message)){if(/^Mã/.test(x.message))LS.del('pg_cred');$('login').hidden=false}else if($('login').hidden)$('rt').hidden=false}return false}finally{$('ld').hidden=true}};
  $('rt').onclick=()=>go();$('login').onsubmit=async e=>{e.preventDefault();cred={id:$('id').value.trim().toUpperCase(),pin:$('pin').value.trim()};const b=e.target.querySelector('button');b.disabled=true;await go();b.disabled=false};return go}
let cred=LS.get('pg_cred');
/* Bấm vào ô số thì chọn hết số cũ để gõ đè */
document.addEventListener('focusin',e=>{if(e.target.matches('main [inputmode=numeric]'))setTimeout(()=>{try{e.target.select()}catch(x){}})});
