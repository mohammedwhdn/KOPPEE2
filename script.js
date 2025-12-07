                             /*1*/
const scrollBtn = document.createElement("button");
scrollBtn.innerText = "↑";
scrollBtn.id = "scrollTopBtn";
document.body.appendChild(scrollBtn);

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.padding = "10px 15px";
scrollBtn.style.fontSize = "20px";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.border = "none";
scrollBtn.style.background = "#d19a66";
scrollBtn.style.color = "white";
scrollBtn.style.borderRadius = "8px";
scrollBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


                                      /*2*/
const modeBtn = document.createElement("button");
modeBtn.id = "modeBtn";
modeBtn.innerText = "Dark Mode";
modeBtn.style.position = "fixed";
modeBtn.style.left = "20px";
modeBtn.style.bottom = "20px";
modeBtn.style.zIndex = "999";
modeBtn.style.padding = "8px 12px";
modeBtn.style.background = "#3e2723";
modeBtn.style.color = "white";
modeBtn.style.border = "none";
modeBtn.style.borderRadius = "6px";
modeBtn.style.cursor = "pointer";
document.body.appendChild(modeBtn);

modeBtn.onclick = () => {
    document.body.classList.toggle("dark-mode");
    modeBtn.innerText = document.body.classList.contains("dark-mode")
        ? "Light Mode"
        : "Dark Mode";
};


                                    /*3*/
const navLinks = document.querySelectorAll('nav a[href^="#"]');
navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

                                                /*4*/

const testimonialContainer = document.querySelector(".testimonial-container");
let scrollAmount = 0;

setInterval(() => {
    if (testimonialContainer) {
        scrollAmount += 350;
        if (scrollAmount > testimonialContainer.scrollWidth) {
            scrollAmount = 0;
        }
        testimonialContainer.scrollTo({
            left: scrollAmount,
            behavior: "smooth"
        });
    }
}, 3000);




