const enterButton = document.querySelector(".enter-btn");
const introSection = document.querySelector(".intro");
const celestial = document.querySelector(".celestial-map");


// ENTER THE AETHER BUTTON
enterButton.addEventListener("click", () => {
    introSection.scrollIntoView({
        behavior: "smooth"
    });
});


// PARALLAX EFFECT
window.addEventListener("scroll", () => {

    const scrollY = window.scrollY;

    if (celestial) {
        celestial.style.transform =
            `translate(-50%, calc(-50% + ${scrollY * 0.15}px)) rotateX(62deg)`;
    }

});
const revealElements = document.querySelectorAll(
    ".intro .section-label, .intro h2, .intro p, .ancient-symbol"
);

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }

        });

    },
    {
        threshold: 0.2
    }
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});