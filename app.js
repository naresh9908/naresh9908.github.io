const $=s=>document.querySelector(s);
const msgs=[['SYSTEM BOOT OK','RP2350 READY'],['C/C++ FIRMWARE','ZEPHYR FreeRTOS'],['4 BUGS PATCHED','NO SOURCE CODE'],['OPEN TO WORK','FIRMWARE ROLES']];
let on=false,i=0,timer;
function write(a,b){clearInterval(timer);let n=0;const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still){$('#l1').textContent=a;$('#l2').textContent=b;return}
  timer=setInterval(()=>{n++;$('#l1').textContent=a.slice(0,n);$('#l2').textContent=b.slice(0,n);if(n>=16)clearInterval(timer)},45)}
function power(v){on=v;$('#power').setAttribute('aria-checked',v);$('#power span').textContent=v?'Powered. Press BOOTSEL on the board.':'Flip the switch to power on';
  document.body.classList.toggle('on-power',v);if(v){i=0;write(...msgs[0])}else{clearInterval(timer);$('#l1').textContent=$('#l2').textContent=''}}
$('#power').onclick=()=>power(!on);
function next(){if(!on)return power(true);i=(i+1)%msgs.length;write(...msgs[i])}
$('#bootsel').onclick=next;$('#bootsel').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}};
document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#ms').textContent=b.dataset.ms+' ms';$('#bar').style.width=(b.dataset.ms/54.67*100)+'%'});
const out={help:'about, skills, projects, contact, clear',about:'Embedded firmware engineer in Fairfax, VA. M.S. Computer Engineering, GMU.',skills:'C, C++, Python, Zephyr, FreeRTOS, ARM Cortex-M, BLE, Wi-Fi, Ghidra, CUDA.',projects:'Pico 2 firmware reverse engineering, CUDA kernels, K3s cluster, PyTorch house prices.',contact:'nbashaboina19@gmail.com\nlinkedin.com/in/nareshbashaboina\ngithub.com/naresh9908'};
$('#cli').onsubmit=e=>{e.preventDefault();const c=$('#cmd').value.trim().toLowerCase();if(!c)return;const l=$('#log');
  if(c==='clear')l.textContent='';else l.textContent+=`> ${c}\n${Object.hasOwn(out,c)?out[c]:'unknown command. Type help.'}\n`;l.scrollTop=l.scrollHeight;$('#cmd').value=''};
const links=[...document.querySelectorAll('nav a:not(.logo)')],secs=[...document.querySelectorAll('main section')];
function spy(){let k=0;secs.forEach((s,n)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=n});if(innerHeight+scrollY>=document.body.scrollHeight-4)k=secs.length-1;links.forEach((a,n)=>a.classList.toggle('on',n===k))}
addEventListener('scroll',spy,{passive:true});spy();
