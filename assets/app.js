const $=s=>document.querySelector(s)
const categories=[["shield","Kekerasan","Kekerasan fisik, verbal, psikis, atau seksual.",["Ancaman atau tindakan yang membahayakan mahasiswa.","Kontak fisik atau tindakan seksual tanpa persetujuan."]],["people","Perundungan","Intimidasi, penghinaan, atau pelecehan.",["Ejekan berulang di grup kelas.","Intimidasi saat kegiatan kemahasiswaan."]],["balance","Diskriminasi","Perlakuan tidak adil di lingkungan fakultas.",["Pembatasan akses kegiatan karena latar belakang mahasiswa.","Perbedaan perlakuan dalam layanan karena identitas seseorang."]],["cap","Akademik","Nilai, jadwal kuliah, dosen, dan bimbingan.",["Nilai tidak sesuai dengan hasil penilaian yang disampaikan.","Jadwal dua mata kuliah wajib bertabrakan."]],["file","Administrasi","Persuratan dan prosedur layanan akademik.",["Status permohonan surat belum jelas.","Data pada surat keterangan keliru."]],["building","Fasilitas","Ruang kelas, laboratorium, toilet, dan fasilitas umum.",["Proyektor kelas tidak berfungsi.","Keran di laboratorium bocor."]],["chat","Etika Pelayanan","Perilaku petugas dan kualitas pelayanan.",["Petugas menggunakan bahasa yang merendahkan.","Petugas mengabaikan permintaan informasi layanan."]],["more","Lainnya","Masalah di luar tujuh kategori lainnya.",["Gangguan ketertiban di area kampus.","Kendala koordinasi kegiatan antarorganisasi mahasiswa."]]]
const info={aspirasi:['Sampaikan Aspirasi','Aspirasi dapat berupa usulan tanpa perlu mengajukan pengaduan. Formulir aspirasi belum aktif pada pratinjau ini.',['Usulan penambahan ruang belajar bersama.','Saran perbaikan layanan akademik.','Masukan untuk kegiatan atau kebijakan fakultas.']],guide:['Panduan Pelaporan','Agar laporan mudah dipahami, sertakan informasi berikut.',['Lokasi spesifik, misalnya nama gedung dan nomor ruang.','Tanggal, waktu, dan urutan kejadian.','Dampak yang Anda alami dan perbaikan yang diharapkan.','Foto atau dokumen pendukung tanpa data pribadi yang tidak relevan.']],start:['Siapkan laporan Anda','Formulir belum tersedia dalam pratinjau ini. Anda dapat menyiapkan catatan dengan mengikuti contoh berikut.',['Kategori — Fasilitas','Lokasi — Ruang kuliah A, lantai 2','Kejadian — Proyektor tidak menyala saat kelas dimulai pada Senin pukul 09.00.','Dampak — Materi presentasi tidak dapat ditampilkan.']]}
$('#kategori .grid').innerHTML=categories.map(([ic,name,desc,items],n)=>{info[n]=[name,'Contoh laporan dalam kategori ini',n<3?[...items,'Untuk laporan sensitif, siapkan cara komunikasi yang aman. Hindari membagikan identitas atau bukti di ruang publik.']:items];return '<button class="category" data-info="'+n+'"><i data-icon="'+ic+'"></i><b>'+name+'</b><p>'+desc+'</p></button>'}).join('')
const icons={chat:'M5 3H19Q22 3 22 6V15Q22 18 19 18H10L4 22V18Q2 18 2 15V6Q2 3 5 3ZM7 9H17M7 13H13',people:'M9 12a4 4 0 1 1 .01 0M2 21V19Q2 15 9 15T16 19V21M16 4Q22 8 16 12M18 15Q22 16 22 20',balance:'M12 3V21M7 21H17M3 7L21 5M5 7L1 15Q5 19 9 15ZM19 6L15 14Q19 18 23 14Z',more:'M12 22a10 10 0 1 1 .01 0M7 12H7.5M12 12H12.5M17 12H17.5',book:'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',menu:'M2 5H22M2 12H22M2 19H22',edit:'M12 4H5Q3 4 3 6V19Q3 21 5 21H18Q20 21 20 19V12M17 4L20 7M9 15L10 11L18 3Q19 2 20 3L21 4Q22 5 21 6L13 14Z',route:'M5 8a3 3 0 1 1 .1 0M19 22a3 3 0 1 1 .1 0M5 8V16Q5 19 8 19H12M12 5H16Q19 5 19 8V16',cap:'M1 9L12 3L23 9L12 15ZM5 11.5V17Q12 22 19 17V11.5M22 10V16',building:'M2 21H22M4 21V4Q4 2 6 2H14V21M14 9H20V21M8 6H10M8 10H10M8 14H10M8 21V18H10V21M17 13H17.5M17 17H17.5',file:'M14 2H6Q4 2 4 4V20Q4 22 6 22H18Q20 22 20 20V8L14 2V8H20M8 12H16M8 16H14',shield:'M12 2Q8 5 3.5 5V11Q3.5 18 12 22Q20.5 18 20.5 11V5Q16 5 12 2ZM8 12L11 15L16 9'}
document.querySelectorAll('[data-icon]').forEach(el=>{el.classList.add('icon');el.setAttribute('aria-hidden','true');el.style.setProperty('--i','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="none" stroke="black" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="'+icons[el.dataset.icon]+'"/></svg>')+'")')})
const nav=$('nav'),menu=$('.menu'),dialog=$('dialog')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
document.querySelectorAll('[data-info]').forEach(btn=>btn.onclick=()=>{dialog.classList.remove('wide');const [title,intro,list]=info[btn.dataset.info];$('#title').textContent=title;$('#content').innerHTML='<p>'+intro+'</p><ul>'+list.map(x=>'<li>'+x+'</li>').join('')+'</ul>';dialog.showModal()})
$('.close').onclick=$('#done').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&!e.target.matches(':hover'))dialog.close()}
const header=$('header')
function highlight(){const links=[...nav.children];let active=links.filter(a=>$(a.hash).getBoundingClientRect().top<150).pop();if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)active=links.at(-1);links.forEach(a=>a.classList.toggle('active',a===active));if(header)header.classList.toggle('scrolled',window.scrollY>30)}
addEventListener('scroll',highlight,{passive:true});highlight()
const photos=document.querySelectorAll('.photo'),dots=document.querySelectorAll('.hero-dots button'),prevBtn=$('.hero-prev'),nextBtn=$('.hero-next')
let activePhoto=0,photoTimer
function showPhoto(i){
activePhoto=(i+photos.length)%photos.length
photos.forEach((photo,j)=>{
photo.classList.toggle('show',activePhoto===j)
photo.setAttribute('aria-hidden',String(activePhoto!==j))
})
dots.forEach((dot,j)=>{
dot.classList.toggle('active',activePhoto===j)
dot.setAttribute('aria-pressed',String(activePhoto===j))
})
}
function startPhotoAuto(){
clearInterval(photoTimer)
if(photos.length>1)photoTimer=setInterval(()=>showPhoto(activePhoto+1),5000)
}
dots.forEach((dot,i)=>dot.onclick=()=>{showPhoto(i);startPhotoAuto()})
if(prevBtn)prevBtn.onclick=()=>{showPhoto(activePhoto-1);startPhotoAuto()}
if(nextBtn)nextBtn.onclick=()=>{showPhoto(activePhoto+1);startPhotoAuto()}
startPhotoAuto()
const trackForm=$('#track-form'),ticketInput=$('#ticket-input')
const trackStages=['Laporan diterima','Verifikasi awal','Penanganan','Tindak lanjut','Penyelesaian','Evaluasi']
const sampleTickets={
'SIMPUL-2026-0041':{kategori:'Fasilitas',judul:'Proyektor Ruang Kuliah A Lantai 2 tidak menyala',tanggal:'12 Desember 2026',unit:'Bagian Sarana & Prasarana FT UHO',step:3,status:'Dalam Tindak Lanjut',note:'Tim teknisi telah menjadwalkan pengecekan dan penggantian kabel proyektor di Ruang Kuliah A lantai 2.'},
'SIMPUL-2026-0087':{kategori:'Administrasi',judul:'Perbaikan data pada surat keterangan aktif kuliah',tanggal:'04 Desember 2026',unit:'Subbagian Akademik & Kemahasiswaan',step:5,status:'Selesai',note:'Surat keterangan aktif kuliah yang telah diperbaiki tersedia dan dapat diambil di loket layanan akademik atau diunduh melalui akun mahasiswa.'}
}
function renderTicket(code){
const key=code.trim().toUpperCase()
dialog.classList.add('wide')
if(!key){$('#title').textContent='Lacak Status Laporan';$('#content').innerHTML='<div class="track-empty">Silakan masukkan nomor tiket terlebih dahulu untuk melacak status laporan Anda.</div>';dialog.showModal();return}
const data=sampleTickets[key]
if(!data){$('#title').textContent='Tiket Tidak Ditemukan';$('#content').innerHTML='<div class="track-empty">Nomor tiket <strong>'+key.replace(/[<>&"]/g,'')+'</strong> tidak ditemukan. Pastikan kode tiket yang dimasukkan sudah benar.</div>';dialog.showModal();return}
const isDone=data.step>=4
const stepsHtml=trackStages.map((label,idx)=>{
const cls=idx<data.step?'done':idx===data.step?'current':''
return '<li class="'+cls+'"><strong>Tahap '+(idx+1)+'</strong>'+label+'</li>'
}).join('')
$('#title').textContent=data.judul
$('#content').innerHTML='<div class="track-head"><div class="track-id">'+key+'</div><span class="track-badge'+(isDone?' done':'')+'">'+data.status+'</span></div><div class="track-meta"><span><strong>Kategori:</strong> '+data.kategori+'</span><span><strong>Tanggal Lapor:</strong> '+data.tanggal+'</span><span><strong>Unit Penanganan:</strong> '+data.unit+'</span></div><ol class="track-steps">'+stepsHtml+'</ol><div class="track-note"><strong>Catatan Terbaru:</strong> '+data.note+'</div>'
dialog.showModal()
}
if(trackForm){
trackForm.onsubmit=e=>{e.preventDefault();renderTicket(ticketInput.value)}
document.querySelectorAll('a[href="#lacak"]').forEach(a=>a.onclick=()=>setTimeout(()=>ticketInput.focus(),300))
}
