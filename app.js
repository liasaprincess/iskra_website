document.addEventListener("DOMContentLoaded", () => {
    const intro = document.getElementById("intro-screen");
    const particles = intro?.querySelector(".intro-particles");
    if (!intro) return;
    if (!particles || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        intro.remove();
        return;
    }
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 80; i++) {
        const particle = document.createElement("span");
        particle.className = "particle";
        particle.style.setProperty("--x", `${(Math.random() - 0.5) * 100}vw`);
        particle.style.setProperty("--y", `${(Math.random() - 0.5) * 100}vh`);
        fragment.appendChild(particle);
    }
    particles.appendChild(fragment);
    intro.classList.add("is-active");
    setTimeout(() => intro.classList.add("is-releasing"), 1800);
    setTimeout(() => intro.classList.add("is-hidden"), 3000);
    setTimeout(() => intro.remove(), 4100);
});
