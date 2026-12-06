'use strict';
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu(){ menuToggle.setAttribute('aria-expanded','false'); menuToggle.setAttribute('aria-label','Abrir menú'); mobileNav.hidden=true; }
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')==='true';menuToggle.setAttribute('aria-expanded',String(!open));menuToggle.setAttribute('aria-label',open?'Abrir menú':'Cerrar menú');mobileNav.hidden=open;});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();},{passive:true});
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js-ready');
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
  const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('.desktop-nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));}),{rootMargin:'-20% 0px -60% 0px'});
  document.querySelectorAll('main section[id]').forEach(e=>navObserver.observe(e));
}
const progress=document.querySelector('.reading-progress');
let scheduled=false;
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=(total>0?scrollY/total*100:0)+'%';scheduled=false;});}},{passive:true});
const projects={
 esencia:{name:'Esencia',category:'PERFUMERÍA & BIENESTAR · DIRECCIÓN CREATIVA',image:'./images/esencia-direction.webp',alt:'Exploración visual de Esencia: fragancia y empaque verde oliva',lead:'La belleza de lo que permanece.',idea:'Traducir lo invisible de una fragancia en una presencia tangible. Un lenguaje que habla de calma, naturaleza y una elegancia que no necesita elevar la voz.',universe:'Una paleta de verdes orgánicos, tipografía editorial y materiales de textura natural. La luz y las sombras construyen un mundo íntimo, reconocible y sensorial.'},
 sugar:{name:'Sugar Bomb!',category:'PASTELERÍA & LIFESTYLE · DIRECCIÓN CREATIVA',image:'./images/sugar-bomb-direction.webp',alt:'Exploración visual de Sugar Bomb: pastel y empaque rosa y cereza',lead:'Una identidad imposible de ignorar.',idea:'Celebrar el lado espontáneo de lo dulce. Un concepto que convierte el antojo en una experiencia visual llena de personalidad, energía y un punto de irreverencia.',universe:'Rosa y rojo cereza, formas generosas y tipografía expresiva. Un sistema visual pensado para llevar la misma energía al empaque, el contenido y cada encuentro con la marca.'}
};
const projectDialog=document.querySelector('#project-dialog');
const privacyDialog=document.querySelector('#privacy-dialog');
function openDialog(dialog){dialog.showModal();document.body.classList.add('dialog-open');}
function closeDialog(dialog){dialog.close();}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const p=projects[button.dataset.project];document.querySelector('#dialog-title').textContent=p.name;document.querySelector('#dialog-category').textContent=p.category;document.querySelector('#dialog-lead').textContent=p.lead;document.querySelector('#dialog-idea').textContent=p.idea;document.querySelector('#dialog-universe').textContent=p.universe;const img=document.querySelector('#dialog-image');img.src=p.image;img.alt=p.alt;openDialog(projectDialog);}));
document.querySelectorAll('[data-open-privacy]').forEach(button=>button.addEventListener('click',()=>openDialog(privacyDialog)));
[projectDialog,privacyDialog].forEach(dialog=>{dialog.querySelector('.dialog-close').addEventListener('click',()=>closeDialog(dialog));dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeDialog(dialog);}});});
document.querySelector('#dialog-cta').addEventListener('click',()=>closeDialog(projectDialog));
document.querySelectorAll('.service').forEach(service=>service.addEventListener('toggle',()=>{if(service.open)document.querySelectorAll('.service').forEach(other=>{if(other!==service)other.open=false;});}));
document.querySelector('#project-form').addEventListener('submit',event=>{
 event.preventDefault(); const form=event.currentTarget; if(!form.reportValidity())return;
 const data=new FormData(form); const text=['Hola Wake Up Agency. Quiero hablar sobre mi proyecto.','',`Nombre: ${data.get('nombre').trim()}`,`Marca: ${data.get('marca').trim()||'Por definir'}`,`Correo: ${data.get('correo').trim()}`,`Me interesa: ${data.get('servicio')}`,'',data.get('mensaje').trim()].join('\n');
 const url='https://wa.me/529911001213?text='+encodeURIComponent(text);const retry=document.querySelector('#whatsapp-retry');retry.href=url;document.querySelector('#form-status').hidden=false;window.open(url,'_blank','noopener,noreferrer');
});
document.querySelector('#year').textContent=new Date().getFullYear();
