
(() => {
  document.querySelectorAll("[data-reviews-widget]").forEach(widget => {
    const track = widget.querySelector("[data-reviews-track]");
    const prev = widget.querySelector(".reviews-prev");
    const next = widget.querySelector(".reviews-next");
    const counter = widget.querySelector("[data-reviews-counter]");
    const dots = widget.querySelector("[data-reviews-dots]");
    if (!track || !prev || !next || !counter || !dots) return;
    const reviews = Array.from(track.querySelectorAll(".review-card"));
    if (!reviews.length) return;
    let index = 0;
    let perView = 3;
    const getPerView = () => window.matchMedia("(max-width:600px)").matches ? 1 : window.matchMedia("(max-width:850px)").matches ? 2 : 3;
    const totalReviews = reviews.length;
    const maxIndex = () => Math.max(0,totalReviews-perView);
    const render = () => {
      perView = getPerView();
      index = Math.min(index,maxIndex());
      const card = track.querySelector(".review-card");
      if (!card) return;
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const step = card.getBoundingClientRect().width + gap;
      track.style.transform = "translateX(-" + (index*step) + "px)";
      prev.disabled = index === 0;
      next.disabled = index >= maxIndex();
      counter.textContent = (index+1) + "–" + Math.min(index+perView,totalReviews) + " de " + totalReviews + " testimonios disponibles";
      dots.replaceChildren();
      for(let i=0;i<=maxIndex();i++){
        const dot=document.createElement("button");
        dot.type="button";dot.className="reviews-dot";
        dot.setAttribute("aria-label","Mostrar opiniones desde la posición "+(i+1));
        dot.setAttribute("aria-current",i===index?"true":"false");
        dot.addEventListener("click",()=>{index=i;render()});
        dots.appendChild(dot);
      }
    };
    prev.addEventListener("click",()=>{index=Math.max(0,index-1);render()});
    next.addEventListener("click",()=>{index=Math.min(maxIndex(),index+1);render()});
    let resizeTimer;
    window.addEventListener("resize",()=>{window.clearTimeout(resizeTimer);resizeTimer=window.setTimeout(render,100)});
    render();
  });
})();
