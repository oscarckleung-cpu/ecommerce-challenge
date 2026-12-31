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
/* The second press of a double click in the strip must not undo the first, or land on the button that has just taken its place.
   A button that is meant to be pressed again and again carries data-repeat. */
(function(){
var at=-1e9,last=null;
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('.try button');if(!b||!e.detail)return;
if((e.timeStamp-at<300||e.detail>1)&&!(b===last&&b.hasAttribute('data-repeat'))){e.stopImmediatePropagation();e.preventDefault();return}
at=e.timeStamp;last=b},true);
})();
