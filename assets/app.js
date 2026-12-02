
const input=document.querySelector('#site-search');
if(input){input.addEventListener('input',()=>{const q=input.value.toLowerCase().trim();document.querySelectorAll('[data-search]').forEach(el=>{el.style.display=!q||el.dataset.search.toLowerCase().includes(q)?'block':'none'})})}
