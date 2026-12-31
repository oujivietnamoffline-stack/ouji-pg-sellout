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
/* ---------- đổi VND / USD: chỉ đổi cách hiển thị, số lưu trong Sheet luôn là VND ---------- */
let CUR='VND',RATE=26000,curOn=null;try{CUR=localStorage.getItem('pg_cur')==='USD'?'USD':'VND';RATE=+localStorage.getItem('pg_rate')||26000}catch(e){}
const usd=()=>!!curOn&&CUR==='USD',cv=n=>usd()?n/RATE:n,loc_=()=>typeof LOC==='function'?LOC():typeof EN!=='undefined'&&EN?'en-US':'vi-VN',fx=(n,a,b)=>n.toLocaleString(loc_(),{minimumFractionDigits:a,maximumFractionDigits:b});
const ms=(n,k=0)=>usd()?fx(Math.round(n/RATE)||0,0,0):fx(n/1e6,k,1),m0=n=>fx(Math.round(cv(n))||0,0,0),mp=n=>usd()?fx(n/RATE,2,2):m0(n),md=n=>m0(n)+(usd()?' USD':' đ');
const setRate=j=>{if(j&&j.rate){RATE=j.rate;try{localStorage.setItem('pg_rate',RATE)}catch(e){}}curBar()};
function curBar(){const e=$('cur');if(!e)return;if(!e.firstChild){e.innerHTML='<div class="seg"><button type="button" data-cur="VND">VND</button><button type="button" data-cur="USD">USD</button></div><label id="crl"><span>1 USD =</span><input id="cr" inputmode="numeric" autocomplete="off" maxlength="9"><span>đ</span></label>';
    e.onclick=x=>{const c=x.target.dataset.cur;if(!c)return;CUR=c;try{localStorage.setItem('pg_cur',c)}catch(z){}curBar();curOn()};
    $('cr').oninput=()=>{const v=$('cr').value.replace(/\D/g,'');$('cr').value=v?fx(+v,0,0):''};
    $('cr').onchange=()=>{const v=+$('cr').value.replace(/\D/g,'');if(!(v>=1000&&v<=1e6)){curBar();return err('Tỷ giá không hợp lệ')}if(v===RATE)return;RATE=v;try{localStorage.setItem('pg_rate',v)}catch(z){}err('');curOn();api({action:'setrate',rate:v}).catch(z=>err(z.message))}}
  e.querySelectorAll('[data-cur]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cur===CUR));$('crl').hidden=CUR!=='USD';$('cr').value=fx(RATE,0,0)}
/** Từng ngày từ đầu tháng: số PG đi làm, số PG chưa có số, số lượng, doanh số, luỹ kế */
function dayCalc(D,st,ids,rev){if(!D.days||!D.dsum)return null;const n=+D.to.slice(8),L=[];for(let i=1;i<=n;i++)L.push({d:D.to.slice(0,8)+String(i).padStart(2,'0'),on:0,no:0,q:0,g:0,cum:0});
  D.days.forEach(x=>{if((st&&!x[2].some(s=>st.has(s)))||(ids&&!ids(x[1])))return;const o=L[+x[0].slice(8)-1];o.on++;if(!x[3])o.no++});
  (rev||D.dsum.filter(x=>!st||st.has(x[1]))).forEach(x=>{const o=L[+x[0].slice(8)-1];o.q+=x[2];o.g+=x[3]});let c=0;L.forEach(o=>{o.cum=c+=o.g;o.pp=o.on-o.no>0?o.g/(o.on-o.no):null});return L}
(function(){const m=document.querySelector('main'),b=document.createElement('div');b.innerHTML=`<div id="ld" class="ld" role="status" hidden><i></i>${W1('Đang tải dữ liệu…','Loading…')}</div><button type="button" id="rt" class="pri" style="margin-bottom:12px" hidden>${W1('Thử lại','Try again')}</button>
<form class="card" id="login" hidden><label>${W1('Mã admin','Admin code')}<input id="key" type="password" autocomplete="current-password" required></label><p style="margin:8px 0 12px;font-size:14px;color:var(--mute)">${W1('Chỉ cần nhập 1 lần trên máy này. Các trang khác tự vào.','Enter it once on this device. Other pages open directly.')}</p><button class="pri">${W1('Đăng nhập','Sign in')}</button></form>`;
  const e=$('err');while(b.firstChild)m.insertBefore(b.firstChild,e?e.nextSibling:m.firstChild);
  $('login').onsubmit=e=>{e.preventDefault();key=$('key').value.trim();go_()};$('rt').onclick=go_;
  const h=document.querySelector('header[data-nav]');if(!h)return;const L=[['admin.html','Tổng quan','Overview'],['baocao.html','Báo cáo ngày','Daily report'],['quanly.html','PG và cửa hàng','PGs and stores'],['gia.html','Giá','Prices'],['duyetgia.html','Duyệt giá','Price requests'],['lich.html','Lịch làm việc','Schedule'],['target.html','Target','Targets'],['kho.html','Kho và PO','Stock and PO'],['doisoat.html','Đối soát','Audit'],['foc.html','Hàng tặng FOC','Free gifts']],now=(location.pathname.split('/').pop()||'').replace(/^sku/,'quanly');
  const n=document.createElement('nav');n.className='nav';window.nav_=()=>{n.innerHTML=L.map(x=>`<a href="${x[0]}"${now.replace('.html','')===x[0].replace('.html','')?' aria-current="page"':''}>${typeof P==='function'&&LANG==='en'?x[2]:x[1]}</a>`).join('')+`<a href="#" id="out">${typeof P==='function'&&LANG==='en'?'Sign out':'Đăng xuất'}</a>`};nav_();h.after(n);
  const c=n.querySelector('[aria-current]');if(c)n.scrollLeft=Math.max(0,c.offsetLeft-60);
  n.addEventListener('click',e=>{if(e.target.id==='out'){e.preventDefault();KEY.del();location.href='admin.html'}});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-lang]'))nav_()})})();
