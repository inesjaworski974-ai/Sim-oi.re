(function(){var h=document.getElementById('hd'),p=document.getElementById('prog'),n=document.getElementById('nv'),b=document.querySelector('.mb');
function s(){var y=window.scrollY,m=document.documentElement.scrollHeight-innerHeight;h.classList.toggle('s',y>30);p.style.width=(m>0?y/m*100:0)+'%'}
addEventListener('scroll',s,{passive:true});s();
if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
var r=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('v');o.unobserve(x.target)}})},{threshold:.12});r.forEach(function(t){o.observe(t)})}else{r.forEach(function(t){t.classList.add('v')})}
var L=[].slice.call(document.querySelectorAll('nav a[href^="#"]:not(.btn)'));
if(L.length){var T=L.map(function(a){return document.querySelector(a.getAttribute('href'))});
function sp(){var k=0;T.forEach(function(e,i){if(e&&e.getBoundingClientRect().top<=150)k=i});L.forEach(function(a,i){a.classList.toggle('c',i===k)})}
addEventListener('scroll',sp,{passive:true});sp()}
if(n){n.addEventListener('click',function(e){if(e.target.tagName==='A')n.classList.remove('open')})}
})();
