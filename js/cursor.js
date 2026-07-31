const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");
const spotlight = document.querySelector(".spotlight");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let outlineX = mouseX;
let outlineY = mouseY;

window.addEventListener("mousemove",(e)=>{

    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.transform =
    `translate(${mouseX}px,${mouseY}px) translate(-50%,-50%)`;

});

function animateCursor() {
    outlineX += (mouseX - outlineX) * 0.25;
    outlineY += (mouseY - outlineY) * 0.25;

    outline.style.transform =
        `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%)`;

    spotlight.style.transform =
        `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);
}

animateCursor();

/* Hover */

document.querySelectorAll("a,.btn").forEach(el=>{

    el.addEventListener("mouseenter",()=>{

        outline.style.width="70px";
        outline.style.height="70px";
        outline.style.borderColor="#ff2d2d";

    });

    el.addEventListener("mouseleave",()=>{

        outline.style.width="42px";
        outline.style.height="42px";
        outline.style.borderColor="rgba(255,255,255,.65)";

    });

});