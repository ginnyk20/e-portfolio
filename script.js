var RM=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-carousel]").forEach(function(c){
  var t=c.querySelector(".track"),s=t.children,d=c.querySelectorAll(".dots a"),k=c.querySelector(".count");
  function cur(){return Math.round(t.scrollLeft/t.clientWidth)}
  function go(i){i=Math.max(0,Math.min(s.length-1,i));t.scrollTo({left:i*t.clientWidth,behavior:RM?"auto":"smooth"})}
  c.querySelector(".prev").onclick=function(){go(cur()-1)};
  c.querySelector(".next").onclick=function(){go(cur()+1)};
  d.forEach(function(a,i){a.setAttribute("aria-label","Go to slide "+(i+1)+" of "+s.length);a.onclick=function(e){e.preventDefault();go(i)}});
  t.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){e.preventDefault();go(cur()+1)}if(e.key==="ArrowLeft"){e.preventDefault();go(cur()-1)}});
  t.addEventListener("scroll",function(){var i=cur();d.forEach(function(a,j){a.classList.toggle("on",i===j)});k.textContent=(i+1)+" / "+s.length});
  if(d[0])d[0].classList.add("on");
});
