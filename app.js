let allScreenEls = document.querySelectorAll(".screen");



document.addEventListener("scroll", () => {
    setTimeout(() => {
    for (let i = 0; i < allScreenEls.length; i++) {
        let element = allScreenEls[i];
        if (window.scrollY >= element.getBoundingClientRect().y){
        element.style.opacity="100%";
        }
    }
}, 500);
});

document.querySelector(".screen").style.opacity="100%";

if (window.innerWidth < 1000){
document.querySelector("nav").style.height="250px";
document.querySelector("nav").style.flexDirection="column";
document.querySelector("nav").style.position="static";
document.body.style.overflowX="hidden";
}