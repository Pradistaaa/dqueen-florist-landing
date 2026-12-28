const I=["/images/produk-00.jpg", "/images/produk-01.jpg", "/images/produk-02.jpg", "/images/produk-03.jpg", "/images/produk-04.jpg", "/images/produk-05.jpg", "/images/produk-06.jpg", "/images/produk-07.jpg", "/images/produk-08.jpg", "/images/produk-09.jpg", "/images/produk-10.jpg", "/images/produk-11.jpg", "/images/produk-12.jpg", "/images/produk-13.jpg", "/images/produk-14.jpg", "/images/produk-15.jpg", "/images/produk-16.jpg", "/images/produk-17.jpg", "/images/produk-18.jpg", "/images/produk-19.jpg", "/images/produk-20.jpg"];
const F="/images/"; // folder foto produk baru
const WA="62816145650"+"8";
const C={all:"Semua",standing:"Standing flower",box:"Bunga box",buket:"Buket bunga",meja:"Bunga meja",hampers:"Hampers",resmi:"Pita peresmian",kendaraan:"Pita kendaraan",dekor:"Simbolis & dekorasi"};
const P=[
{n:"Standing Balon Universal",c:"standing",p:500000,i:16,d:"Tinggi 1,5 m"},
{n:"Standing Flower Gold Festive",c:"standing",p:590000,i:17,w:1},
{n:"Standing Flower Merah Putih",c:"standing",p:590000,i:18,w:1},
{n:"Standing Flower Pink Ungu",c:"standing",p:750000,i:19,w:1},
{n:"Standing Flower Putih Hijau",c:"standing",p:590000,i:20,w:1,d:"Bunga fresh mix spon"},
{n:"Bunga Box Hortensia",c:"box",p:195000,i:0,w:1},
{n:"Bunga Box Villa",c:"box",p:250000,i:1,w:1},
{n:"Bunga Box Kiut",c:"box",p:250000,i:2,w:1},
{n:"Bunga Meja Harmoni",c:"meja",p:150000,i:4,d:"Bunga segar"},
{n:"Bunga Meja Artificial",c:"meja",p:50000,i:3,w:1,d:"Awet, tanpa layu"},
{n:"Hampers Buah",c:"hampers",p:500000,i:5,d:"Buah segar premium"},
{n:"Pita Peresmian Hokiplus",c:"resmi",p:150000,u:"set",i:6},
{n:"Pita Peresmian Tapita",c:"resmi",p:35000,u:"pcs",i:8,d:"Diameter 15 cm"},
{n:"Pita Kain Peresmian",c:"resmi",p:300000,u:"meter",i:7,d:"Bisa cetak logo"},
{n:"Pita Mobil Big Fortune",c:"kendaraan",p:590000,i:10},
{n:"Pita Mobil Rajawali",c:"kendaraan",p:99000,i:11},
{n:"Pita Motor Kilo",c:"kendaraan",p:60000,i:13},
{n:"Pita Sepeda Pedal",c:"kendaraan",p:40000,i:12},
{n:"Pita Dekorasi Besar",c:"dekor",p:350000,i:9,d:"90 × 200 cm"},
{n:"Simbolis Kunci",c:"dekor",p:150000,u:"pcs",i:14},
{n:"Simbolis Papan Cek",c:"dekor",p:50000,u:"pcs",i:15,d:"Ukuran A3"},
// produk baru
{n:"Pita Peresmian Satu Pompom",c:"resmi",p:50000,f:"pita-peresmian-50",w:1,fit:1,d:"Pita peresmian berbahan spon\n1 warna 50.000\n2 warna 60.000\n3 warna 70.000"},
{n:"Pita Peresmian Donut",c:"resmi",p:125000,f:"pita-peresmian-donut-125",w:1},
{n:"Pita Peresmian 1 Warna",c:"resmi",p:145000,f:"pita-peresmian-145",w:1},
{n:"Pita Peresmian 2 Warna",c:"resmi",p:165000,f:"pita-peresmian-165",w:1},
{n:"Pita Peresmian 3 Warna",c:"resmi",p:185000,f:"pita-peresmian-185",w:1},
{n:"Pita Peresmian Juntai",c:"resmi",p:210000,f:"pita-peresmian-210",w:1},
{n:"Paket Peresmian Lo Gue Hoki",c:"resmi",p:1000000,f:"paket-peresmian-1000",w:1,fit:1,d:"2 Standing Balon\n2 Pompom (bisa digeser)\n1 Gunting hias"},
{n:"Paket Peresmian Pasti Hoki",c:"resmi",p:1200000,f:"paket-peresmian-1200",d:"2 Standing Flower\n3 Pompom\n1 Gunting hias"},
{n:"Pita Motor Spunbond",c:"kendaraan",p:180000,f:"pita-motor-spunbond-180",w:1,d:"35 × 45 cm"},
{n:"Buket Wibi",c:"buket",p:100000,f:"buket-wibi",d:"Bunga fresh"},
{n:"Buket Aster",c:"buket",p:199000,f:"bunga-aster-199",w:1,d:"Bunga segar"},
{n:"Buket Gerbera",c:"buket",p:199000,f:"bunga-gerbera-199",w:1,d:"10 tangkai"},
{n:"Buket Wisuda Boneka",c:"buket",p:250000,f:"bunga-boneka-250",w:1},
{n:"Buket Bunga Fresh",c:"buket",p:250000,f:"bunga-fresh-250",w:1},
{n:"Buket Gerbera Mix",c:"buket",p:150000,f:"bunga-gerbera-mix-150",w:1,d:"Bunga fresh Garbera 3 tangkai"},
{n:"Bundling 2 Buket Bunga",c:"buket",p:300000,f:"bundling-2-300",d:"Pembelian 2 produk hanya 300rb"},
{n:"Bundling 3 Buket Bunga",c:"buket",p:300000,f:"bundling-3-300",d:"Pembelian 3 produk hanya 300rb"}];
const wa=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t||"(BLT) Halo, saya serius mau memesan produk dQueen Florist. Apakah bisa dibantu?");
const rp=n=>"Rp "+n.toLocaleString("id-ID");
const src=x=>x.f?F+x.f+".jpg":I[x.i];
document.querySelectorAll("a.wa").forEach(a=>{a.href=wa();a.target="_blank";a.rel="noopener"});
{const a=document.getElementById("promoWa");a.href=wa(" (BLT) Halo dQueen Florist, saya ingin klaim promo Kejutan Disc 10% untuk semua produk.");a.target="_blank";a.rel="noopener"}
document.querySelectorAll("img[data-i]").forEach(m=>m.src=I[m.dataset.i]);
document.getElementById("n").textContent=P.length;
document.getElementById("mn").textContent=rp(Math.min(...P.map(x=>x.p)));
const tabs=document.getElementById("tabs"),grid=document.getElementById("grid");
let cur="all";
P.sort((a,b)=>a.p-b.p); // termurah ke termahal

function draw(){
 tabs.innerHTML=Object.keys(C).map(k=>`<button aria-pressed="${k===cur}" data-k="${k}">${C[k]}</button>`).join("");
 grid.innerHTML=(cur==="all"?P:P.filter(x=>x.c===cur)).map(x=>`<article class="card"><div class="im${x.w?" wb":""}${x.fit?" fit":""}"><img loading="lazy" src="${src(x)}" alt="${x.n}"></div><div class="bd"><h3>${x.n}</h3><small>${x.d||C[x.c]}</small><div class="price">${rp(x.p)}${x.u?" / "+x.u:""}</div><a class="btn" target="_blank" rel="noopener" href="${wa("(BLT) Halo dQueen Florist, saya tertarik dengan "+x.n+" ("+rp(x.p)+"). Apakah masih tersedia?")}">Pesan sekarang</a></div></article>`).join("");
}
tabs.addEventListener("click",e=>{const b=e.target.closest("button");if(b){cur=b.dataset.k;draw()}});
draw();
