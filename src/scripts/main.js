const I=["/images/produk-00.jpg", "/images/produk-01.jpg", "/images/produk-02.jpg", "/images/produk-03.jpg", "/images/produk-04.jpg", "/images/produk-05.jpg", "/images/produk-06.jpg", "/images/produk-07.jpg", "/images/produk-08.jpg", "/images/produk-09.jpg", "/images/produk-10.jpg", "/images/produk-11.jpg", "/images/produk-12.jpg", "/images/produk-13.jpg", "/images/produk-14.jpg", "/images/produk-15.jpg", "", "/images/produk-17.jpg", "/images/produk-18.jpg", "/images/produk-19.jpg", "/images/produk-20.jpg"];
const F="/images/"; // folder foto produk baru
const WA="62816145650"+"8";
const C={all:"Semua",buket:"Buket bunga",meja:"Bunga meja",box:"Bunga box",standing:"Standing flower",hampers:"Hampers",resmi:"Pita peresmian",kendaraan:"Pita kendaraan",dekor:"Simbolis & dekorasi"};
const P=[
{n:"Standing Flower Gold Festive",c:"standing",p:590000,i:17,w:1},
{n:"Standing Flower Dekatimu",c:"standing",p:590000,i:18,w:1},
{n:"Standing Flower Nayara",c:"standing",p:750000,i:19,w:1},
{n:"Standing Flower Putih Hijau",c:"standing",p:590000,i:20,w:1,d:"Bunga fresh mix spon"},
{n:"Bunga Box Hortensia",c:"box",p:195000,i:0,w:1},
{n:"Bunga Box Villa",c:"box",p:250000,i:1,w:1},
{n:"Bunga Box Kiut",c:"box",p:250000,i:2,w:1},
{n:"Bunga Box Dua Balon",c:"box",p:250000,f:"bunga-box2balon-250",w:1,d:"Tinggi 50 cm"},
{n:"Bunga Meja Harmoni",c:"meja",p:150000,i:4,d:"Bunga segar"},
{n:"Bunga Meja Manis Manis",c:"meja",p:50000,i:3,w:1,d:"Bunga artificial, awet tanpa layu"},
{n:"Hampers Buah",c:"hampers",p:500000,i:5,d:"Buah segar premium"},
{n:"Pita Peresmian Hokiplus",c:"resmi",p:150000,u:"set",i:6},
{n:"Pita Peresmian Tapita",c:"resmi",p:35000,u:"pcs",i:8,d:"Diameter 15 cm"},
{n:"Pita Kain Peresmian",c:"resmi",p:300000,u:"meter",i:7,d:"Bisa cetak logo"},
{n:"Pita Mobil Dasi",c:"kendaraan",p:35000,i:10,d:"Pita mobil berbahan spons"},
{n:"Pita Mobil Rajawali",c:"kendaraan",p:99000,i:11},
{n:"Pita Motor Kilo",c:"kendaraan",p:60000,i:13},
{n:"Pita Sepeda Pedal",c:"kendaraan",p:40000,i:12},
{n:"Pita Dekorasi Okasi",c:"dekor",p:350000,i:9,d:"90 × 200 cm"},
{n:"Kunci Simbolis",c:"dekor",p:100000,u:"pcs",i:14,d:"Styrofoam mix carton art · A3 · tebal 3 cm"},
{n:"Simbolis Papan Cek",c:"dekor",p:50000,u:"pcs",i:15,d:"Ukuran A3"},
// produk baru
{n:"Pita Peresmian Satu Pompom",c:"resmi",p:50000,f:"pita-peresmian-50",w:1,fit:1,d:"Pita peresmian berbahan spon\n1 warna 50.000\n2 warna 60.000\n3 warna 70.000"},
{n:"Pita Peresmian Gemoi",c:"resmi",p:80000,f:"pita-peresmian-gemoi-80",d:"Berbahan pita satin · Diameter 15 cm · Free pita 2 m"},
{n:"Pita Peresmian Jepang",c:"resmi",p:100000,f:"pita-peresmian-jepang-100",w:1,d:"Berbahan pita Jepang · Diameter 20 cm"},
{n:"Pita Peresmian Donat",c:"resmi",p:125000,f:"pita-peresmian-donut-125",w:1},
{n:"Pita Peresmian Gliter",c:"resmi",p:130000,f:"pita-peresmian-gliter-130",d:"Berbahan pita gliter · Diameter 30 cm"},
{n:"Pita Peresmian Pita Tengah",c:"resmi",p:145000,f:"pita-peresmian-145",w:1},
{n:"Pita Peresmian Juntai",c:"resmi",p:210000,f:"pita-peresmian-210",w:1},
{n:"Paket Peresmian Lo Gue Hoki",c:"resmi",p:1000000,f:"paket-peresmian-1000",w:1,fit:1,d:"2 Standing Balon\n2 Pompom (bisa digeser)\n1 Gunting hias"},
{n:"Paket Peresmian Pasti Hoki",c:"resmi",p:1200000,f:"paket-peresmian-1200",d:"2 Standing Flower\n3 Pompom\n1 Gunting hias"},
{n:"Alat Pendukung Peresmian",c:"resmi",c2:"dekor",p:30000,ord:85000,f:"alat-peresmian",addon:1,tag:"Pelengkap Peresmian",pl:"Mulai Rp 30.000",items:[["Gunting Hias","Gunting + pita",30000],["Confetti Biasa","Panjang 30 cm",35000],["Nampan Hias","Beludru merah",80000]]},
{n:"Buket Wibi",c:"buket",p:100000,f:"buket-wibi",d:"Bunga fresh"},
{n:"Buket Aster",c:"buket",p:199000,f:"bunga-aster-199",w:1,d:"Bunga segar"},
{n:"Buket Wisuda Boneka",c:"buket",p:250000,f:"bunga-boneka-250",w:1},
{n:"Buket Bunga Piki",c:"buket",p:250000,f:"bunga-fresh-250",w:1,d:"Bunga segar"},
{n:"Buket Gerbera Mix",c:"buket",p:150000,f:"bunga-gerbera-mix-150",w:1,d:"Bunga fresh Gerbera 3 tangkai"},
{n:"Bundling 3 Buket Bunga",c:"buket",p:300000,f:"bundling-3-300",feat:1,tag:"Promo Bundling",d:"Pembelian 3 produk hanya 300rb"}];
const wa=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t||"(BLT) Halo, saya serius mau memesan produk dQueen Florist. Apakah bisa dibantu?");
const rp=n=>"Rp "+n.toLocaleString("id-ID");
const src=x=>x.f?F+x.f+".jpg":I[x.i];
document.querySelectorAll("a.wa").forEach(a=>{a.href=wa();a.target="_blank";a.rel="noopener"});
{const a=document.getElementById("promoWa");a.href=wa(" (BLT) Halo dQueen Florist, saya ingin klaim promo Kejutan Disc 10% untuk semua produk.");a.target="_blank";a.rel="noopener"}
document.querySelectorAll("img[data-i]").forEach(m=>m.src=I[m.dataset.i]);
document.getElementById("n").textContent=P.length;
document.getElementById("mn").textContent=rp(Math.min(...P.map(x=>x.p)));
const tabs=document.getElementById("tabs"),grid=document.getElementById("grid");
let cur="all",vis=[];
P.sort((a,b)=>(b.feat?1:0)-(a.feat?1:0)||(a.ord||a.p)-(b.ord||b.p)); // hook bundling paling atas, lalu termurah ke termahal
P.forEach((x,idx)=>{x._id=idx});

const picked=new Set();
function addonSummary(item){
 const sel=[...picked].sort((a,b)=>a-b).map(i=>item.items[i]);
 const tot=sel.reduce((s,x)=>s+x[2],0);
 return {sel,tot};
}
function syncAddon(){
 const box=grid.querySelector(".card.addon");
 if(!box)return;
 const item=P.find(x=>x.addon);
 if(!item)return;
 const {sel,tot}=addonSummary(item);
 const pr=box.querySelector(".price");
 const cta=box.querySelector(".btn");
 if(sel.length){
  pr.innerHTML=`<span>Total (${sel.length} item)</span>${rp(tot)}`;
  const detail=sel.map(x=>x[0]+" ("+rp(x[2])+")").join(", ");
  cta.href=wa("(BLT) Halo dQueen Florist, saya ingin memesan Alat Pendukung Peresmian: "+detail+" — Total "+rp(tot)+". Apakah tersedia?");
  cta.textContent="Pesan ("+sel.length+" item)";
 }else{
  pr.innerHTML=`<span>Mulai dari</span>${rp(item.p)}`;
  cta.href=wa("(BLT) Halo dQueen Florist, saya tertarik dengan Alat Pendukung Peresmian (Gunting Hias / Confetti / Nampan Hias). Apakah tersedia?");
  cta.textContent="Pesan sekarang";
 }
}

const cardHtml=x=>`<article class="card${x.feat?" feat":""}${x.addon?" addon":""}">${(x.feat||x.addon)&&x.tag?`<div class="ftag"><span>${x.tag}</span></div>`:""}<div class="im${x.w?" wb":""}${x.fit?" fit":""}" data-open="${x._id}"><img loading="lazy" src="${src(x)}" alt="${x.n}"></div><div class="bd"><h3>${x.n}</h3>${x.items?`<p class="ahint">Pilih item yang dibutuhkan:</p><div class="alist">${x.items.map(([nm,sub,pr],idx)=>`<button type="button" class="aitem" data-i="${idx}" aria-pressed="${picked.has(idx)}"><span class="achk" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span><span class="atxt"><b>${nm}</b>${sub?`<i>${sub}</i>`:""}</span><span class="aprc">${rp(pr)}</span></button>`).join("")}</div>`:`<small>${x.d||C[x.c]}</small>`}<div class="price">${x.pl||rp(x.p)+(x.u?" / "+x.u:"")}</div><a class="btn" target="_blank" rel="noopener" href="${wa("(BLT) Halo dQueen Florist, saya tertarik dengan "+x.n+" ("+(x.pl||rp(x.p))+"). Apakah masih tersedia?")}">Pesan sekarang</a></div></article>`;

tabs.innerHTML=Object.keys(C).map(k=>`<button type="button" aria-pressed="${k===cur}" data-k="${k}">${C[k]}</button>`).join("");

function draw(){
 tabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.k===cur)));
 vis=cur==="all"?P:P.filter(x=>x.c===cur||x.c2===cur);
 grid.innerHTML=vis.map(cardHtml).join("");
 syncAddon();
}

/* Lightbox Quick-View */
const lb=document.getElementById("lb"),lbImWrap=document.getElementById("lbImWrap"),lbImg=document.getElementById("lbImg"),lbCat=document.getElementById("lbCat"),lbTitle=document.getElementById("lbTitle"),lbDesc=document.getElementById("lbDesc"),lbPrice=document.getElementById("lbPrice"),lbWa=document.getElementById("lbWa"),lbPrev=document.getElementById("lbPrev"),lbNext=document.getElementById("lbNext"),lbClose=document.getElementById("lbClose");
let lbPos=0;
function renderLb(pos){
 if(!vis.length||!lb)return;
 lbPos=(pos+vis.length)%vis.length;
 const x=vis[lbPos];
 lbImg.src=src(x);
 lbImg.alt=x.n;
 lbImWrap.classList.toggle("wb",!!(x.w||x.addon));
 lbCat.textContent=x.tag||C[x.c];
 lbTitle.textContent=x.n;
 if(x.items){
  lbDesc.textContent=x.items.map(([nm,sub,pr])=>`• ${nm}${sub?" ("+sub+")":""} — ${rp(pr)}`).join("\n");
  const {sel,tot}=addonSummary(x);
  if(sel.length){
   lbPrice.textContent=`Total (${sel.length} item): ${rp(tot)}`;
   const detail=sel.map(it=>it[0]+" ("+rp(it[2])+")").join(", ");
   lbWa.href=wa("(BLT) Halo dQueen Florist, saya ingin memesan Alat Pendukung Peresmian: "+detail+" — Total "+rp(tot)+". Apakah tersedia?");
  }else{
   lbPrice.textContent=x.pl||rp(x.p);
   lbWa.href=wa("(BLT) Halo dQueen Florist, saya tertarik dengan Alat Pendukung Peresmian (Gunting Hias / Confetti / Nampan Hias). Apakah tersedia?");
  }
 }else{
  lbDesc.textContent=x.d||`Kategori ${C[x.c]}. Bisa custom warna & kartu ucapan sesuai permintaan.`;
  lbPrice.textContent=x.pl||rp(x.p)+(x.u?" / "+x.u:"");
  lbWa.href=wa("(BLT) Halo dQueen Florist, saya tertarik dengan "+x.n+" ("+(x.pl||rp(x.p))+"). Apakah masih tersedia?");
 }
 const multi=vis.length>1;
 lbPrev.hidden=!multi;lbNext.hidden=!multi;
}
function openLb(id){
 const pos=vis.findIndex(x=>x._id===id);
 if(pos<0||!lb)return;
 renderLb(pos);
 if(!lb.open)lb.showModal();
}
if(lb){
 lbClose.addEventListener("click",()=>lb.close());
 lbPrev.addEventListener("click",()=>renderLb(lbPos-1));
 lbNext.addEventListener("click",()=>renderLb(lbPos+1));
 lb.addEventListener("click",e=>{if(e.target===lb)lb.close()});
 lb.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"){e.preventDefault();renderLb(lbPos-1)}else if(e.key==="ArrowRight"){e.preventDefault();renderLb(lbPos+1)}});
}

/* Event handlers */
grid.addEventListener("click",e=>{
 const b=e.target.closest(".aitem");
 if(b){const idx=+b.dataset.i;if(picked.has(idx)){picked.delete(idx);b.setAttribute("aria-pressed","false")}else{picked.add(idx);b.setAttribute("aria-pressed","true")}syncAddon();return}
 const z=e.target.closest("[data-open]");
 if(z){openLb(+z.dataset.open)}
});
tabs.addEventListener("click",e=>{
 const b=e.target.closest("button");
 if(!b)return;
 cur=b.dataset.k;
 draw();
 b.scrollIntoView({inline:"nearest",block:"nearest",behavior:"smooth"});
});

/* Theme toggle */
const themeBtn=document.getElementById("themeBtn");
if(themeBtn){
 themeBtn.addEventListener("click",()=>{
  const root=document.documentElement;
  const isDark=root.dataset.theme==="dark"||(!root.dataset.theme&&window.matchMedia("(prefers-color-scheme:dark)").matches);
  const next=isDark?"light":"dark";
  root.dataset.theme=next;
  try{localStorage.setItem("dq-theme",next)}catch(e){}
 });
}

/* Back to top */
const btt=document.getElementById("btt");
const onScroll=()=>{
 if(btt)btt.classList.toggle("show",window.scrollY>520);
};
window.addEventListener("scroll",onScroll,{passive:true});
if(btt)btt.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

/* Scroll reveal */
if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion:reduce)").matches){
 document.documentElement.classList.add("js-rv");
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});
 document.querySelectorAll(".rv").forEach(el=>io.observe(el));
}

draw();
onScroll();
