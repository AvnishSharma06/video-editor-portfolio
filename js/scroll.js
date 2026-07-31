const navbar = document.querySelector(".navbar");

let lastScroll = 0;

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scroll Down -> Hide
        navbar.style.top = "-120px";
    } else {
        // Scroll Up -> Show
        navbar.style.top = "20px";
    }

    lastScroll = currentScroll;
});