
// Custom cursor
const cur = document.getElementById("cur");
const curR = document.getElementById("curR");
let mx=0, my=0, rx=0, ry=0;
document.addEventListener("mousemove", e => { mx=e.clientX; my=e.clientY; });
(function loop() {
  rx += (mx-rx)*0.18; ry += (my-ry)*0.18;
  cur.style.transform = `translate(${mx-5}px,${my-5}px)`;
  curR.style.transform = `translate(${rx-18}px,${ry-18}px)`;
  requestAnimationFrame(loop);
})();
document.querySelectorAll("a,button,.sk-card,.proj-card,.edu-box,.c-link").forEach(el => {
  el.addEventListener("mouseenter", () => { cur.style.transform += " scale(2.5)"; curR.style.width="60px"; curR.style.height="60px"; curR.style.marginLeft="-12px"; curR.style.marginTop="-12px"; });
  el.addEventListener("mouseleave", () => { curR.style.width="36px"; curR.style.height="36px"; curR.style.marginLeft="0"; curR.style.marginTop="0"; });
});

// Nav scroll
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 60));

// Scroll reveal
const obs = new IntersectionObserver(entries => {
  entries.forEach((e,i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add("vis"), i*90);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

// Smooth anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(a.getAttribute("href"))?.scrollIntoView({ behavior:"smooth" });
  });
});
