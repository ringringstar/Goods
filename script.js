const state={search:"",category:"全部"};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);

function card(p){
 return `<article class="card"><div class="photo"><span class="badge">${esc(p.tag)}</span><span>${esc(p.icon)}</span></div>
 <div class="card-body"><div class="meta">${esc(p.category)}</div><h3>${esc(p.name)}</h3>
 <p class="desc">${esc(p.desc)}</p><div class="stars">${stars(p.rating)}</div>
 <a class="link" href="${esc(p.link)}" target="_blank" rel="noopener">看看這個好物 →</a></div></article>`;
}
function renderFeatured(){ $("#featuredGrid").innerHTML=PRODUCTS.filter(p=>p.featured).map(card).join(""); }
function renderCategories(){
 const icons={"居家生活":"🏠","旅行好物":"✈️","毛孩生活":"🐶","植物生活":"🌿","3C 好物":"💻","日常小物":"🛍️","送禮靈感":"🎁"};
 const counts={}; PRODUCTS.forEach(p=>counts[p.category]=(counts[p.category]||0)+1);
 $("#categoryGrid").innerHTML=Object.entries(counts).map(([c,n])=>
 `<button class="category" data-category="${esc(c)}"><div class="category-icon">${icons[c]||"♡"}</div><b>${esc(c)}</b><small>${n} 件選物 · 逛逛 →</small></button>`).join("");
 document.querySelectorAll(".category").forEach(b=>b.onclick=()=>{state.category=b.dataset.category;renderFilters();renderAll();location.hash="goods";});
}
function renderFilters(){
 const cats=["全部",...new Set(PRODUCTS.map(p=>p.category))];
 $("#categoryFilters").innerHTML=cats.map(c=>`<button class="chip ${state.category===c?"active":""}" data-filter="${esc(c)}">${c==="全部"?"全部好物":esc(c)}</button>`).join("");
 document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{state.category=b.dataset.filter;renderFilters();renderAll();});
}
function renderAll(){
 const q=state.search.trim().toLowerCase();
 const items=PRODUCTS.filter(p=>
  (state.category==="全部"||p.category===state.category)&&
  (!q||[p.name,p.desc,p.category,p.tag].join(" ").toLowerCase().includes(q))
 );
 $("#productGrid").innerHTML=items.map(card).join("");
 $("#empty").classList.toggle("hidden",items.length!==0);
 $("#resultCount").textContent=`找到 ${items.length} 件好物`;
}
$("#searchInput").addEventListener("input",e=>{state.search=e.target.value;renderAll();});
$("#footerYear").textContent=new Date().getFullYear();
renderFeatured();renderCategories();renderFilters();renderAll();