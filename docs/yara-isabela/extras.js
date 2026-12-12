(() => {
const page=document.body.dataset.page;
if(!['recuerdos','canciones'].includes(page)||!sessionStorage.getItem('yara-isabela_who'))return;
const app=document.querySelector('#app'),inv=window.YARA_MEDIOS;
app.replaceChildren();const main=document.createElement('main');main.className='extra-page';app.append(main);
const heading=document.createElement('h1');heading.textContent=page==='recuerdos'?'Los recuerdos que guardo':'Canciones para esta historia';main.append(heading);
const intro=document.createElement('p');intro.className='extra-intro';intro.textContent=page==='recuerdos'?'Nuestras fotografías y los nueve videos completos, para mirar con calma. Los clips conservan su sonido original cuando lo tienen.':'Diez canciones que acompañan las películas y series. Cada fragmento empieza en un momento destacado y se puede escuchar cuando tú quieras.';main.append(intro);
if(page==='recuerdos'){
 const grid=document.createElement('div');grid.className='album-grid';main.append(grid);
 inv.fotos.filter((_,i)=>![18,21].includes(i)).forEach((row,i)=>{const a=document.createElement('a');a.href=row.archivo;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',`Abrir recuerdo ${i+1}`);const img=document.createElement('img');img.src=row.archivo;img.alt=`Recuerdo ${i+1}`;img.loading='lazy';a.append(img);grid.append(a)});
 const h=document.createElement('h2');h.textContent='Momentos en movimiento';main.append(h);const videos=document.createElement('div');videos.className='video-grid';main.append(videos);
 inv.videos.forEach((row,i)=>{const box=document.createElement('section'),p=document.createElement('p'),v=document.createElement('video');p.textContent=`Recuerdo en video ${i+1}`;v.src=row.archivo;v.poster=row.poster;v.controls=true;v.playsInline=true;v.preload='none';box.append(p,v);videos.append(box)});
}else{
 const grid=document.createElement('div');grid.className='songs-grid';main.append(grid);window.YARA_MUSICA.forEach((row,i)=>{const box=document.createElement('section');box.className='song-card';const n=document.createElement('p');n.textContent=`BANDA SONORA ${String(i+1).padStart(2,'0')}`;const h=document.createElement('h2');h.textContent=row.titulo;const a=document.createElement('audio');a.src=row.src;a.controls=true;a.preload='none';box.append(n,h,a);grid.append(box)});
}
const back=document.createElement('a');back.href='index.html';back.className='btn btn-gray';back.textContent='Volver al inicio';main.append(back);
document.addEventListener('play',e=>{if(e.target instanceof HTMLMediaElement)document.querySelectorAll('audio,video').forEach(m=>{if(m!==e.target)m.pause()})},true);
})();
