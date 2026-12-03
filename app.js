document.addEventListener("DOMContentLoaded", () => {
    // Use the existing HTML intro
    const intro = document.getElementById("intro-screen");
    if (!intro) return;

    const particles = intro.querySelector(".intro-particles");
    if (!particles || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        intro.remove();
        return;
    }

    // Generate particles
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 80; i++) {
        const particle = document.createElement("span");
        particle.className = "particle";
        particle.style.setProperty("--x", `${(Math.random() - 0.5) * 100}vw`);
        particle.style.setProperty("--y", `${(Math.random() - 0.5) * 100}vh`);
        fragment.appendChild(particle);
    }
    particles.appendChild(fragment);

    // Release the particles
    setTimeout(() => {
        intro.classList.add("is-releasing");
    }, 2200);

    // Reveal the hero
    setTimeout(() => {
        intro.classList.add("is-hidden");
    }, 3000);

    // Remove the intro completely
    setTimeout(() => {
        intro.remove();
    }, 4100);
});
