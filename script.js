const sections = document.querySelectorAll("section, header");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.style.color = "";
        if (link.getAttribute("href").includes(current)) {
            link.style.color = "#38bdf8";
        }
    });
});

// Certificate Modal Pop-up Logic
const modal = document.getElementById("certModal");
const certImg = document.getElementById("certImage");
const certPdf = document.getElementById("certPdf");
const closeBtn = document.querySelector(".close-modal");
const certCards = document.querySelectorAll(".cert-card");

certCards.forEach(card => {
    card.addEventListener("click", () => {
        const filePath = card.getAttribute("data-cert");
        if (!filePath) return;

        modal.style.display = "flex";

        if (filePath.toLowerCase().endsWith(".pdf")) {
            certImg.style.display = "none";
            certPdf.style.display = "block";
            certPdf.src = filePath + "#toolbar=0&navpanes=0&scrollbar=0";
        } else {
            certPdf.style.display = "none";
            certImg.style.display = "block";
            certImg.src = filePath;
        }
    });
});

// Close when clicking the 'X'
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    certImg.src = "";
    certPdf.src = "";
});

// Close when clicking outside the certificate
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        certImg.src = "";
        certPdf.src = "";
    }
});

// Close when pressing the Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.style.display === "flex") {
        modal.style.display = "none";
        certImg.src = "";
        certPdf.src = "";
    }
});