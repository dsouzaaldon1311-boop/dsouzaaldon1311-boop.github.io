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
        if (current && link.getAttribute("href").includes(current)) {
            link.style.color = "#10b981";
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

function closeCertModal() {
    modal.style.display = "none";
    certImg.src = "";
    certPdf.src = "";
}

closeBtn.addEventListener("click", closeCertModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCertModal();
});

// ==========================================
// EASTER EGG 1: Live Mumbai Wrist-Check Clock
// ==========================================
function updateISTClock() {
    const clockEl = document.getElementById("istTime");
    if (!clockEl) return;
    const now = new Date();
    const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    };
    clockEl.textContent = `${now.toLocaleTimeString("en-GB", options)} IST`;
}
updateISTClock();
setInterval(updateISTClock, 1000);

// ==========================================
// EASTER EGG 2: Secret Terminal (~ or ` key)
// ==========================================
const secretTerminal = document.getElementById("secretTerminal");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");
const closeTerminalBtn = document.getElementById("closeTerminal");
const terminalHintBtn = document.getElementById("terminalHintBtn");

function openTerminal() {
    secretTerminal.style.display = "flex";
    setTimeout(() => terminalInput.focus(), 50);
}

function closeTerminal() {
    secretTerminal.style.display = "none";
}

function appendTerminalLine(htmlText) {
    const p = document.createElement("p");
    p.innerHTML = htmlText;
    terminalOutput.appendChild(p);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

const terminalCommands = {
    help: () => `Available commands: <span class="term-cmd">whoami</span>, <span class="term-cmd">quests</span>, <span class="term-cmd">links</span>, <span class="term-cmd">stack</span>, <span class="term-cmd">clear</span>`,
    whoami: () => `Aldon Dsouza — IT grad, SAE TECH co-founder, and builder of human-in-the-loop AI & open-networking systems. Part coder, part chaos, fully curious.`,
    quests: () => `🏆 Side Quests: 1st Place Inter-Dept Volleyball | 2nd Place Basketball | 2nd Place Chess | Vintage watch collector & fragrance layering nerd.`,
    stack: () => `⚙️ Core Stack: Python, Scikit-Learn, SHAP, Streamlit, C# & Unity, SQL, Git, and NVIDIA SONiC (BGP/VLAN).`,
    links: () => `🔗 Connect:<br>
        • GitHub: <a href="https://github.com/dsouzaaldon1311-boop" target="_blank" class="term-cmd">github.com/dsouzaaldon1311-boop</a><br>
        • LinkedIn: <a href="https://www.linkedin.com/in/aldon-dsouza-427732258/" target="_blank" class="term-cmd">linkedin.com/in/aldon-dsouza</a><br>
        • Email: <a href="mailto:dsouzaaldon1311@gmail.com" class="term-cmd">dsouzaaldon1311@gmail.com</a>`
        // Future links — uncomment whenever you're ready:
        // + `<br>• Instagram: <a href="https://instagram.com/YOUR_HANDLE" target="_blank" class="term-cmd">@YOUR_HANDLE</a>`
        // + `<br>• YouTube: <a href="https://youtube.com/@YOUR_CHANNEL" target="_blank" class="term-cmd">@YOUR_CHANNEL</a>`
};

terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const raw = terminalInput.value.trim();
        const cmd = raw.toLowerCase();
        terminalInput.value = "";
        if (!raw) return;

        appendTerminalLine(`<span class="term-prompt">$</span> ${raw}`);

        if (cmd === "clear") {
            terminalOutput.innerHTML = "";
        } else if (terminalCommands[cmd]) {
            appendTerminalLine(terminalCommands[cmd]());
        } else {
            appendTerminalLine(`Unknown command: <span class="term-cmd">${raw}</span>. Type <span class="term-cmd">help</span>.`);
        }
    }
});

terminalHintBtn.addEventListener("click", openTerminal);
closeTerminalBtn.addEventListener("click", closeTerminal);
secretTerminal.addEventListener("click", (e) => {
    if (e.target === secretTerminal) closeTerminal();
});

// ==========================================
// EASTER EGG 3: Binary Glitch + Mini-TypeShot ("chaos" click)
// ==========================================
const chaosTrigger = document.getElementById("chaosTrigger");
const typeshotModal = document.getElementById("typeshotModal");
const closeTypeshotBtn = document.getElementById("closeTypeshot");
const tsTargetWord = document.getElementById("tsTargetWord");
const tsInput = document.getElementById("tsInput");
const tsProgress = document.getElementById("tsProgress");
const tsFeedback = document.getElementById("tsFeedback");

const tsWords = ["PYTHON", "SONIC", "SHAP", "UNITY", "BGP", "ALDON"];
let tsIndex = 0;
let isGlitching = false;

function launchTypeshotModal() {
    tsIndex = 0;
    tsProgress.textContent = "0";
    tsTargetWord.textContent = tsWords[0];
    tsInput.value = "";
    tsInput.disabled = false;
    tsFeedback.textContent = "";
    typeshotModal.style.display = "flex";
    setTimeout(() => tsInput.focus(), 50);
}

function triggerChaosSequence() {
    if (isGlitching) return;
    isGlitching = true;

    const originalText = "chaos";
    const binaryFrames = ["01100", "10110", "01001", "11010", "01100"];
    let frame = 0;

    const glitchInterval = setInterval(() => {
        chaosTrigger.textContent = binaryFrames[frame % binaryFrames.length];
        chaosTrigger.style.color = "#10b981";
        frame++;

        if (frame >= 6) {
            clearInterval(glitchInterval);
            chaosTrigger.textContent = originalText;
            chaosTrigger.style.color = "";
            isGlitching = false;
            launchTypeshotModal();
        }
    }, 75);
}

tsInput.addEventListener("input", () => {
    if (tsInput.value.trim().toUpperCase() === tsWords[tsIndex]) {
        tsIndex++;
        tsProgress.textContent = tsIndex;
        tsInput.value = "";

        if (tsIndex === tsWords.length - 1) {
            tsTargetWord.textContent = tsWords[tsIndex];
            tsFeedback.textContent = "Final lock! Type your name (ALDON) to close.";
        } else if (tsIndex < tsWords.length) {
            tsTargetWord.textContent = tsWords[tsIndex];
            tsFeedback.textContent = "Target neutralized!";
        } else {
            tsTargetWord.textContent = "CLEARED";
            tsInput.disabled = true;
            tsFeedback.innerHTML = `<span class="term-accent">Verified: ALDON // Closing...</span>`;
            setTimeout(() => {
                typeshotModal.style.display = "none";
            }, 850);
        }
    }
});

chaosTrigger.addEventListener("click", triggerChaosSequence);
closeTypeshotBtn.addEventListener("click", () => { typeshotModal.style.display = "none"; });
typeshotModal.addEventListener("click", (e) => {
    if (e.target === typeshotModal) typeshotModal.style.display = "none";
});

// ==========================================
// SIDE QUEST 02: Uttarakhand 4-Stop Switcher
// ==========================================
const ukStops = {
    rishikesh: {
        img: "assets/quests/rishikesh.jpg",
        alt: "Rishikesh Rafting",
        caption: "Trading terminal screens for white-water rapids and river breezes in Rishikesh."
    },
    kedarnath: {
        img: "assets/quests/kedarnath.jpg",
        alt: "Kedarnath Peak at Dusk",
        caption: "High-altitude air, freezing dusk winds, and towering Himalayan peaks at Kedarnath."
    },
    badrinath: {
        img: "assets/quests/badrinath.jpg",
        alt: "Badrinath Temple",
        caption: "Bright colors against rugged mountain walls—next checkpoint cleared in Badrinath."
    },
    mana: {
        img: "assets/quests/mana.jpg",
        alt: "Mana Village Gorge",
        caption: "Standing over roaring glacial waters in Mana—officially India's first village right on the border."
    }
};

const ukPills = document.querySelectorAll("#uttarakhandPills .stop-pill");
const ukImg = document.getElementById("ukQuestImg");
const ukCaption = document.getElementById("ukQuestCaption");

ukPills.forEach((pill) => {
    pill.addEventListener("click", () => {
        const key = pill.getAttribute("data-stop");
        const stopData = ukStops[key];
        if (!stopData) return;

        ukPills.forEach((btn) => btn.classList.remove("active"));
        pill.classList.add("active");

        ukImg.style.opacity = "0.35";
        setTimeout(() => {
            ukImg.src = stopData.img;
            ukImg.alt = stopData.alt;
            ukCaption.textContent = stopData.caption;
            ukImg.style.opacity = "1";
        }, 140);
    });
});

// ==========================================
// FULL-SCREEN LIGHTBOX FOR SIDE QUEST PHOTOS
// ==========================================
document.querySelectorAll(".quest-gallery img").forEach((img) => {
    img.addEventListener("click", () => {
        if (!img.getAttribute("src")) return;
        modal.style.display = "flex";
        certPdf.style.display = "none";
        certImg.style.display = "block";
        certImg.src = img.src;
    });
});

chaosTrigger.addEventListener("click", startMiniTypeshot);
closeTypeshotBtn.addEventListener("click", () => { typeshotModal.style.display = "none"; });
typeshotModal.addEventListener("click", (e) => {
    if (e.target === typeshotModal) typeshotModal.style.display = "none";
});

// ==========================================
// SECRET TERMINAL TOGGLE (` or ~ key)
// ==========================================
document.addEventListener("keydown", (e) => {
    // Ignore if user is currently typing inside an input/textarea
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    if (e.key === "~" || e.key === "`" || e.code === "Backquote") {
        e.preventDefault();
        const isOpen = terminalModal.style.display === "flex";
        terminalModal.style.display = isOpen ? "none" : "flex";
        if (!isOpen && terminalInput) {
            setTimeout(() => terminalInput.focus(), 50);
        }
    }

    if (e.key === "Escape" && terminalModal.style.display === "flex") {
        terminalModal.style.display = "none";
    }
});