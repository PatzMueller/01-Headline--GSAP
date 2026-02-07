/* =========================
   Headline Animation
========================= */
gsap.registerPlugin(ScrollTrigger);

function initHeadlineAnimations() {
  document.querySelectorAll(".headline_section").forEach(section => {
    const headlines = section.querySelectorAll(".headline");
    if (!headlines.length) return;

    gsap.set(headlines, { y: "100%" });

    gsap.to(headlines, {
      y: 0,
      duration: 1.2,
      ease: "power4.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: section,
        start: "top 40%",
        toggleActions: "play none none none"
      }
    });
  });
}

/* =========================
   Initialize Everything
========================= */
document.addEventListener('DOMContentLoaded', () => {
  initHeadlineAnimations();
});