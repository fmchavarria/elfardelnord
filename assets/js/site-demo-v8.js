document.addEventListener('DOMContentLoaded',()=>{
 const trigger=document.querySelector('.mobile-toggle');
 const panel=document.querySelector('.mobile-nav');
 const hero=document.querySelector('.hero');
 const floatCTA=document.querySelector('.floating-book');
 const setMenu=(open)=>{
   if(!trigger||!panel)return;
   trigger.setAttribute('aria-expanded',String(open));
   trigger.setAttribute('aria-label',open?trigger.dataset.labelClose:trigger.dataset.labelOpen);
   panel.hidden=!open;
   document.documentElement.classList.toggle('menu-open',open);
   if(floatCTA)floatCTA.classList.toggle('menu-blocked',open);
 };
 if(trigger&&panel){
   trigger.addEventListener('click',()=>setMenu(trigger.getAttribute('aria-expanded')!=='true'));
   panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&trigger.getAttribute('aria-expanded')==='true'){setMenu(false);trigger.focus()}});
   document.addEventListener('pointerdown',e=>{
     if(trigger.getAttribute('aria-expanded')==='true'&&!trigger.contains(e.target)&&!panel.contains(e.target))setMenu(false);
   });
   window.addEventListener('resize',()=>{if(window.innerWidth>950)setMenu(false)},{passive:true});
 }
 if(hero&&floatCTA){
   const mobile=()=>window.matchMedia('(max-width:780px)').matches;
   const update=()=>{
     const r=hero.getBoundingClientRect();
     floatCTA.classList.toggle('is-visible',mobile()&&r.bottom<=window.innerHeight*.35);
   };
   if('IntersectionObserver'in window){
     const observer=new IntersectionObserver(update,{threshold:[0,.2,.8,1]});
     observer.observe(hero);
   }
   window.addEventListener('scroll',update,{passive:true});
   window.addEventListener('resize',update,{passive:true});
   update();
 }
});
/* Groups v4: localised validation; preview never transmits data. */
document.addEventListener('DOMContentLoaded',()=>{
 const group=document.querySelector('.group-form');
 if(!group)return;
 const phone=group.querySelector('[name="telefono"]');
 const message=group.querySelector('[name="comentarios"]');
 if(!phone||!message)return;
 const fields=[phone,message];
 const validate=(field,show=false)=>{
   field.setCustomValidity('');
   const wrong=field===phone
     ? field.value!=='' && (field.validity.patternMismatch || !field.value.trim())
     : !field.value.trim();
   if(wrong)field.setCustomValidity(field.dataset.error);
   const error=document.getElementById(field.getAttribute('aria-describedby'));
   if(show||field.hasAttribute('aria-invalid')){
     if(wrong){field.setAttribute('aria-invalid','true');error.textContent=field.dataset.error;error.hidden=false;}
     else{field.removeAttribute('aria-invalid');error.hidden=true;error.textContent='';}
   }
   return !wrong;
 };
 fields.forEach(field=>{
   validate(field);
   field.addEventListener('input',()=>validate(field));
   field.addEventListener('blur',()=>validate(field,true));
   field.addEventListener('invalid',()=>validate(field,true));
 });
 if(group.tagName==='FORM'){
   group.addEventListener('submit',event=>{
     fields.forEach(field=>validate(field,true));
     if(location.protocol==='file:'){event.preventDefault();const notice=group.querySelector('.group-local-error');if(notice){notice.hidden=false;notice.focus();}return;}
     if(!group.checkValidity()){event.preventDefault();group.reportValidity();}
   });
 }else{
   const button=group.querySelector('button');
   if(!button)return;
   button.disabled=false;
   const submitPreview=()=>{
     fields.forEach(field=>validate(field,true));
     const invalid=Array.from(group.querySelectorAll('input,select,textarea')).find(field=>!field.checkValidity());
     if(invalid){invalid.reportValidity();return;}
     if(group.dataset.demoSuccess)location.assign(group.dataset.demoSuccess);
   };
   button.addEventListener('click',submitPreview);
 }
});
