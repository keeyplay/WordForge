const particlesDIV = document.getElementById("particles");

function startParticles() {
    for(let i = 0; i <= 500; i++) {
        const p = document.createElement("div");
        p.classList.add("particle");

        p.style.left = Math.random() * 100 + "%";
        p.style.animationDuration = 3 + Math.random() * 8 + "s";
        p.style.animationDelay = Math.random() * 5 + "s";
        if(localStorage.getItem("language") === "dark") {
            p.style.background = "white";
        } else {
            p.style.background = "black";
        }
        particles.appendChild(p);
    }
}

function startSnow() {
    const isDark = localStorage.getItem("language") === "dark";
    
    for (let i = 0; i < 120; i++) {
        const p = document.createElement("div");
        p.classList.add("snowflake");

        const size = 3 + Math.random() * 5 + "px";
        p.style.width = size;
        p.style.height = size;

        p.style.left = Math.random() * 100 + "%";

        p.style.animationDuration = 4 + Math.random() * 8 + "s";
        p.style.animationDelay = Math.random() * 5 + "s";

        p.style.opacity = 0.4 + Math.random() * 0.6;

        if (isDark) {
            p.style.background = "white";
        } else {
            p.style.background = "#a8d0e6"; 
        }

        particles.appendChild(p);
    }
}

function stopParticles() {
    particlesDIV.innerHTML = "";
}

const month = new Date().getMonth();
if(month === 11 || month === 12 || month === 1) {
    if(localStorage.getItem("particles") === "true") startSnow();
} else {
    if(localStorage.getItem("particles") === "true") startParticles();
}