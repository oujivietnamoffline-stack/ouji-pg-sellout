// Dùng chung cho mọi trang PG Lead: đăng nhập 1 lần, thanh chuyển trang, gọi máy chủ
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/\u00a0/g,' ').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const W2=(vi,en)=>typeof P==='function'?P(vi,en,'\n'):vi,W1=(vi,en)=>typeof T==='function'&&typeof P==='function'?T(vi,en):vi;
const KEY={get(){for(const s of ['localStorage','sessionStorage'])try{const v=window[s].getItem('pg_admin');if(v)return v}catch(e){}return ''},set(v){for(const s of ['localStorage','sessionStorage'])try{window[s].setItem('pg_admin',v)}catch(e){}},del(){for(const s of ['localStorage','sessionStorage'])try{window[s].removeItem('pg_admin')}catch(e){}}};
let key=KEY.get(),boot=null;
const isAuth=m=>/^Mã hoặc PIN không đúng|^Sai quá nhiều lần/.test(m);
const err=m=>{$('err').hidden=!m;$('err').textContent=m?(typeof E==='function'?E(m):m):'';if(m)$('err').scrollIntoView({block:'center'})};
function wait(on){$('ld').hidden=!on}
async function api(o){if(!window.API_URL)throw Error('Chưa cấu hình API_URL trong config.js');let r,j;
  try{r=await fetch(API_URL,{method:'POST',body:JSON.stringify({key,...o})})}catch(e){throw Error(W2('Không nối được với máy chủ. Kiểm tra mạng rồi thử lại.','Cannot reach the server. Check the network and try again.'))}
  try{j=await r.json()}catch(e){throw Error(W2('Máy chủ không phản hồi đúng. Thử lại sau ít phút.','Unexpected server response. Try again in a few minutes.'))}
  if(!j.ok){if(isAuth(j.error)){if(/^Mã hoặc/.test(j.error)){KEY.del();key=''}askKey()}throw Error(/^Yêu cầu không hợp lệ/.test(j.error)?W2('Apps Script đang chạy code cũ. Vào Triển khai > Quản lý các bản triển khai > bút chì > Phiên bản mới > Triển khai.','Apps Script is running old code. Go to Deploy > Manage deployments > pencil > New version > Deploy.'):j.error)}
  return j}
const busy=async(f,btn)=>{err('');if(btn)btn.disabled=true;wait(true);try{await f()}catch(e){err(e.message)}wait(false);if(btn)btn.disabled=false};
function askKey(){$('login').hidden=false;document.querySelectorAll('[data-app]').forEach(e=>e.hidden=true);$('key').focus()}
/** Đã đăng nhập thì vào thẳng, không hiện ô mã. Mất mạng thì báo lỗi kèm nút thử lại chứ không bắt nhập lại mã */
async function go_(){err('');$('rt').hidden=true;$('login').hidden=true;wait(true);try{await boot();KEY.set(key);document.querySelectorAll('[data-app]').forEach(e=>e.hidden=false);if(window.shown)window.shown()}catch(e){err(e.message);if(!key)askKey();else if($('login').hidden)$('rt').hidden=false}wait(false)}
function start(f){boot=f;if(key)go_();else askKey()}
(function(){const m=document.querySelector('main'),b=document.createElement('div');b.innerHTML=`<div id="ld" class="ld" role="status" hidden><i></i>${W1('Đang tải dữ liệu…','Loading…')}</div><button type="button" id="rt" class="pri" style="margin-bottom:12px" hidden>${W1('Thử lại','Try again')}</button>
<form class="card" id="login" hidden><label>${W1('Mã admin','Admin code')}<input id="key" type="password" autocomplete="current-password" required></label><p style="margin:8px 0 12px;font-size:14px;color:var(--mute)">${W1('Chỉ cần nhập 1 lần trên máy này. Các trang khác tự vào.','Enter it once on this device. Other pages open directly.')}</p><button class="pri">${W1('Đăng nhập','Sign in')}</button></form>`;
  const e=$('err');while(b.firstChild)m.insertBefore(b.firstChild,e?e.nextSibling:m.firstChild);
  $('login').onsubmit=e=>{e.preventDefault();key=$('key').value.trim();go_()};$('rt').onclick=go_;
  const h=document.querySelector('header[data-nav]');if(!h)return;const L=[['admin.html','Tổng quan','Overview'],['baocao.html','Báo cáo ngày','Daily report'],['quanly.html','PG và cửa hàng','PGs and stores'],['gia.html','Giá','Prices'],['lich.html','Lịch làm việc','Schedule'],['target.html','Target','Targets'],['kho.html','Kho và PO','Stock and PO']],now=location.pathname.split('/').pop()||'';
  const n=document.createElement('nav');n.className='nav';window.nav_=()=>{n.innerHTML=L.map(x=>`<a href="${x[0]}"${now.replace('.html','')===x[0].replace('.html','')?' aria-current="page"':''}>${typeof P==='function'&&LANG==='en'?x[2]:x[1]}</a>`).join('')+`<a href="#" id="out">${typeof P==='function'&&LANG==='en'?'Sign out':'Đăng xuất'}</a>`};nav_();h.after(n);
  const c=n.querySelector('[aria-current]');if(c)n.scrollLeft=Math.max(0,c.offsetLeft-60);
  n.addEventListener('click',e=>{if(e.target.id==='out'){e.preventDefault();KEY.del();location.href='admin.html'}});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-lang]'))nav_()})})();
