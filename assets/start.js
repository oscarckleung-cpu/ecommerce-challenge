/* A link to something inside a folded section opens that section first. */
(function(){
function reveal(id){
var e=id&&document.getElementById(id),shut=false;
for(var p=e;p;p=p.parentElement)if(p.tagName==='DETAILS'&&!p.open){p.open=true;shut=true}
if(shut)e.scrollIntoView();
}
function here(){try{reveal(decodeURIComponent(location.hash.slice(1)))}catch(x){}}
addEventListener('hashchange',here);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(a)reveal(a.getAttribute('href').slice(1))});
here();
})();
