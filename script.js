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
            link.style.color = "#e2c08d";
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
            certPdf.src = encodeURI(filePath) + "#toolbar=0&navpanes=0&scrollbar=0";
        } else {
            certPdf.style.display = "none";
            certImg.style.display = "block";
            certImg.src = encodeURI(filePath);
        }
    });
});

function closeCertModal() {
    modal.style.display = "none";
    certImg.src = "";
    certPdf.src = "";
}

if (closeBtn) closeBtn.addEventListener("click", closeCertModal);
if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeCertModal();
    });
}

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
// EASTER EGG 2: Secret Terminal (~), Chaos Glitch & Dino Runner
// ==========================================
const secretTerminal = document.getElementById("secretTerminal");
const terminalWindow = document.querySelector(".terminal-window");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");
const closeTerminalBtn = document.getElementById("closeTerminal");
const terminalHintBtn = document.getElementById("terminalHintBtn");
const chaosTrigger = document.getElementById("chaosTrigger");

const dinoContainer = document.getElementById("dinoContainer");
const dinoCanvas = document.getElementById("dinoCanvas");
const dinoCtx = dinoCanvas ? dinoCanvas.getContext("2d") : null;
const dinoScoreEl = document.getElementById("dinoScore");

let dinoAnimId = null;
let dinoActive = false;
let dinoHighScore = 0;

function openTerminal() {
    if (!secretTerminal) return;
    secretTerminal.style.display = "flex";
    setTimeout(() => terminalInput && terminalInput.focus(), 50);
}

function closeTerminal() {
    stopDinoGame();
    if (secretTerminal) secretTerminal.style.display = "none";
}

function appendTerminalLine(htmlText) {
    if (!terminalOutput) return;
    const p = document.createElement("p");
    p.innerHTML = htmlText;
    terminalOutput.appendChild(p);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

let isTerminalLagging = false;
function triggerTerminalChaos() {
    if (isTerminalLagging) return;
    isTerminalLagging = true;
    stopDinoGame();

    if (terminalInput) terminalInput.disabled = true;
    if (terminalWindow) terminalWindow.classList.add("glitching");
    appendTerminalLine(`<span style="color:#f87171;">[WARN] 0x7F4A // KERNEL_DRIFT DETECTED... BUFFER STALLING</span>`);

    const noiseFrames = [
        "01001100 01000001 01000111 :: FRAME_DROP [94%]",
        "ERR_SYNC_TIMEOUT >> REALLOCATING THREADS...",
        "0xDEAD_BEEF // FLUSHING CACHE PIPELINE..."
    ];

    let step = 0;
    const lagTimer = setInterval(() => {
        appendTerminalLine(`<span style="color:#64748b;">${noiseFrames[step % noiseFrames.length]}</span>`);
        step++;
        if (step >= 3) {
            clearInterval(lagTimer);
            setTimeout(() => {
                if (terminalWindow) terminalWindow.classList.remove("glitching");
                if (terminalInput) {
                    terminalInput.disabled = false;
                    terminalInput.focus();
                }
                isTerminalLagging = false;
                appendTerminalLine(`<span class="term-accent">[OK] System stabilized. Session restored.</span>`);
            }, 550);
        }
    }, 380);
}

let isWordGlitching = false;
if (chaosTrigger) {
    chaosTrigger.addEventListener("click", () => {
        if (isWordGlitching) return;
        isWordGlitching = true;
        const frames = ["01100", "10110", "01001", "11010", "01100"];
        let i = 0;
        const timer = setInterval(() => {
            chaosTrigger.textContent = frames[i % frames.length];
            chaosTrigger.style.color = "#e2c08d";
            i++;
            if (i >= 6) {
                clearInterval(timer);
                chaosTrigger.textContent = "chaos";
                chaosTrigger.style.color = "";
                isWordGlitching = false;
            }
        }, 70);
    });
}

let dino = { x: 46, y: 102, w: 22, h: 24, vy: 0, grounded: true };
let obstacles = [];
let dinoScore = 0;
let dinoSpeed = 4.6;
let dinoGameOver = false;
let spawnTimer = 0;

function resetDinoState() {
    dino = { x: 46, y: 102, w: 22, h: 24, vy: 0, grounded: true };
    obstacles = [];
    dinoScore = 0;
    dinoSpeed = 4.6;
    dinoGameOver = false;
    spawnTimer = 45;
}

function jumpDino() {
    if (!dinoActive) return;
    if (dinoGameOver) {
        resetDinoState();
        return;
    }
    if (dino.grounded) {
        dino.vy = -9.6;
        dino.grounded = false;
    }
}

function startDinoGame() {
    if (!dinoCanvas || !dinoCtx || !dinoContainer) return;
    dinoContainer.style.display = "block";
    dinoActive = true;
    resetDinoState();
    if (terminalInput) terminalInput.blur();

    function loop() {
        if (!dinoActive) return;
        const W = dinoCanvas.width;
        const H = dinoCanvas.height;
        dinoCtx.clearRect(0, 0, W, H);

        dinoCtx.strokeStyle = "rgba(147, 197, 253, 0.35)";
        dinoCtx.lineWidth = 1;
        dinoCtx.beginPath();
        dinoCtx.moveTo(0, 126);
        dinoCtx.lineTo(W, 126);
        dinoCtx.stroke();

        if (!dinoGameOver) {
            dino.vy += 0.55;
            dino.y += dino.vy;
            if (dino.y >= 102) {
                dino.y = 102;
                dino.vy = 0;
                dino.grounded = true;
            }

            spawnTimer--;
            if (spawnTimer <= 0) {
                const tall = Math.random() > 0.55;
                obstacles.push({
                    x: W + 10,
                    y: tall ? 96 : 106,
                    w: tall ? 14 : 18,
                    h: tall ? 30 : 20
                });
                spawnTimer = Math.floor(62 + Math.random() * 48);
            }

            for (let i = obstacles.length - 1; i >= 0; i--) {
                const ob = obstacles[i];
                ob.x -= dinoSpeed;

                if (
                    dino.x < ob.x + ob.w - 3 &&
                    dino.x + dino.w - 3 > ob.x &&
                    dino.y < ob.y + ob.h - 3 &&
                    dino.y + dino.h - 3 > ob.y
                ) {
                    dinoGameOver = true;
                    if (Math.floor(dinoScore) > dinoHighScore) {
                        dinoHighScore = Math.floor(dinoScore);
                    }
                }
                if (ob.x + ob.w < 0) obstacles.splice(i, 1);
            }

            dinoScore += 0.18;
            dinoSpeed = Math.min(8.5, 4.6 + dinoScore * 0.004);
        }

        dinoCtx.fillStyle = "#c7d2fe";
        dinoCtx.fillRect(dino.x, dino.y, dino.w, dino.h);
        dinoCtx.fillStyle = "#070a13";
        dinoCtx.fillRect(dino.x + 14, dino.y + 5, 3, 3);

        dinoCtx.fillStyle = "#e2c08d";
        obstacles.forEach((ob) => {
            dinoCtx.fillRect(ob.x, ob.y, ob.w, ob.h);
        });

        const curStr = String(Math.floor(dinoScore)).padStart(5, "0");
        const hiStr = String(dinoHighScore).padStart(5, "0");
        if (dinoScoreEl) dinoScoreEl.textContent = `HI ${hiStr} | ${curStr}`;

        if (dinoGameOver) {
            dinoCtx.fillStyle = "#f1f5f9";
            dinoCtx.font = "bold 14px Consolas, monospace";
            dinoCtx.textAlign = "center";
            dinoCtx.fillText("SYSTEM COLLISION // PRESS [SPACE] TO RETRY OR [Q] TO EXIT", W / 2, 62);
        }

        dinoAnimId = requestAnimationFrame(loop);
    }

    cancelAnimationFrame(dinoAnimId);
    dinoAnimId = requestAnimationFrame(loop);
}

function stopDinoGame() {
    dinoActive = false;
    cancelAnimationFrame(dinoAnimId);
    if (dinoContainer) dinoContainer.style.display = "none";
}

const terminalCommands = {
    help: () => `Available commands: <span class="term-cmd">whoami</span>, <span class="term-cmd">stack</span>, <span class="term-cmd">quests</span>, <span class="term-cmd">links</span>, <span class="term-cmd">dino</span>, <span class="term-cmd">chaos</span>, <span class="term-cmd">clear</span>`,
    whoami: () => `Aldon Dsouza — IT grad, SAE TECH co-founder, and builder of human-in-the-loop AI & open-networking systems. Part coder, part chaos, fully curious.`,
    quests: () => `Side Quests: 1st Place Inter-Dept Volleyball | 2nd Place Basketball | 2nd Place Chess | Vintage watch collector & fragrance layering nerd.`,
    stack: () => `Core Stack: Python, Scikit-Learn, SHAP, Streamlit, C# & Unity, SQL, Git, and NVIDIA SONiC (BGP/VLAN).`,
    links: () => `Connect:<br>
        • GitHub: <a href="https://github.com/dsouzaaldon1311-boop" target="_blank" class="term-cmd">github.com/dsouzaaldon1311-boop</a><br>
        • LinkedIn: <a href="https://www.linkedin.com/in/aldon-dsouza-427732258/" target="_blank" class="term-cmd">linkedin.com/in/aldon-dsouza</a><br>
        • Email: <a href="mailto:dsouzaaldon1311@gmail.com" class="term-cmd">dsouzaaldon1311@gmail.com</a>`
};

if (terminalInput) {
    terminalInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const raw = terminalInput.value.trim();
            const cmd = raw.toLowerCase();
            terminalInput.value = "";
            if (!raw) return;

            appendTerminalLine(`<span class="term-prompt">$</span> ${raw}`);

            if (cmd === "clear") {
                if (terminalOutput) terminalOutput.innerHTML = "";
            } else if (cmd === "chaos") {
                triggerTerminalChaos();
            } else if (cmd === "dino") {
                appendTerminalLine(`<span class="term-accent">Launching RUNNER.EXE... Press Space/Up to jump, Q to quit.</span>`);
                startDinoGame();
            } else if (terminalCommands[cmd]) {
                appendTerminalLine(terminalCommands[cmd]());
            } else {
                appendTerminalLine(`Unknown command: <span class="term-cmd">${raw}</span>. Type <span class="term-cmd">help</span>.`);
            }
        }
    });
}

if (dinoCanvas) dinoCanvas.addEventListener("click", jumpDino);
if (terminalHintBtn) terminalHintBtn.addEventListener("click", openTerminal);
if (closeTerminalBtn) closeTerminalBtn.addEventListener("click", closeTerminal);
if (secretTerminal) {
    secretTerminal.addEventListener("click", (e) => {
        if (e.target === secretTerminal) closeTerminal();
    });
}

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

// ==========================================
// GLOBAL KEYBOARD SHORTCUTS (` / ~, Dino Controls, Esc)
// ==========================================
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (dinoActive) {
            stopDinoGame();
            if (terminalInput) terminalInput.focus();
            return;
        }
        if (secretTerminal && secretTerminal.style.display === "flex") closeTerminal();
        if (modal && modal.style.display === "flex") closeCertModal();
        return;
    }

    if (dinoActive) {
        if (e.code === "Space" || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
            e.preventDefault();
            jumpDino();
            return;
        }
        if (e.key === "q" || e.key === "Q") {
            e.preventDefault();
            stopDinoGame();
            appendTerminalLine(`<span class="term-cmd">[RUNNER.EXE terminated]</span>`);
            if (terminalInput) terminalInput.focus();
            return;
        }
    }

    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    if (e.key === "~" || e.key === "`" || e.code === "Backquote") {
        e.preventDefault();
        if (secretTerminal && secretTerminal.style.display === "flex") {
            closeTerminal();
        } else {
            openTerminal();
        }
    }
});

// ==========================================
// STAGE 1: HERO HALF-BUD -> ABOUT FULL HALF-BLOSSOM
// ==========================================
if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    const outerPetals = document.querySelectorAll(".b-outer");
    const innerPetals = document.querySelectorAll(".b-inner");

    // Guarantee closed half-bud posture immediately on page load
    gsap.set(outerPetals, {
        rotation: (i) => (i - 5) * 2.2,
        scaleX: 1.25,
        scaleY: 0.62,
        svgOrigin: "420 405"
    });
    gsap.set(innerPetals, {
        rotation: (i) => (i - 4.5) * 1.6,
        scaleX: 1.2,
        scaleY: 0.68,
        svgOrigin: "420 405"
    });

    const bloomTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#home",
            endTrigger: "#about",
            start: "top top",
            end: "bottom 55%",
            scrub: 0.85
        }
    });

    bloomTl
        .to("#sepalL", { rotation: -45, opacity: 0.15, svgOrigin: "420 408", ease: "none" }, 0)
        .to("#sepalR", { rotation: 45, opacity: 0.15, svgOrigin: "420 408", ease: "none" }, 0)
        .to(outerPetals, {
            rotation: (i, el) => parseFloat(el.getAttribute("data-angle")) || 0,
            scaleX: 1,
            scaleY: 1.08,
            svgOrigin: "420 405",
            ease: "none"
        }, 0)
        .to(innerPetals, {
            rotation: (i, el) => parseFloat(el.getAttribute("data-angle")) || 0,
            scaleX: 1,
            scaleY: 1.05,
            svgOrigin: "420 405",
            ease: "none"
        }, 0.06)
        .to(["#stamenRing", "#flowerCore"], {
            scale: 1,
            opacity: 0.85,
            rotation: 40,
            svgOrigin: "420 395",
            ease: "none"
        }, 0.18)
        .to("#flowerHalo", {
            scale: 1.15,
            opacity: 0.85,
            svgOrigin: "420 380",
            ease: "none"
        }, 0);

    // Fade out blossom smoothly as #projects enters
    gsap.to(".bloom-bg", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
            trigger: "#projects",
            start: "top 88%",
            end: "top 40%",
            scrub: true
        }
    });
}

// ==========================================
// STAGE 2: VERTICAL SCROLL-POP CONSTELLATIONS (PROJECTS & WORK)
// ==========================================
(function initVerticalConstellations() {
    const groups = [
        { containerId: "projectsVertical", fillId: "projStemFill" },
        { containerId: "workVertical", fillId: "workStemFill" }
    ];

    function updateVerticalSkies() {
        const viewportCenter = window.innerHeight * 0.48;

        groups.forEach(({ containerId, fillId }) => {
            const container = document.getElementById(containerId);
            const fillEl = document.getElementById(fillId);
            if (!container) return;

            const rows = Array.from(container.querySelectorAll(".v-node-row"));
            if (!rows.length) return;

            // Find the node closest to the reading focal line
            let closestRow = rows[0];
            let minDist = Infinity;

            rows.forEach((row) => {
                const rect = row.getBoundingClientRect();
                const rowCenter = rect.top + rect.height * 0.38;
                const dist = Math.abs(rowCenter - viewportCenter);
                if (dist < minDist) {
                    minDist = dist;
                    closestRow = row;
                }
            });

            rows.forEach((row) => {
                row.classList.toggle("is-active", row === closestRow);
            });

            if (fillEl) {
                const activeIdx = rows.indexOf(closestRow);
                const ratio = rows.length > 1 ? (activeIdx + 0.35) / rows.length : 1;
                fillEl.style.transform = `scaleY(${Math.min(1, Math.max(0.15, ratio)).toFixed(2)})`;
            }
        });
    }

    window.addEventListener("scroll", updateVerticalSkies, { passive: true });
    window.addEventListener("resize", updateVerticalSkies, { passive: true });
    updateVerticalSkies();
})();

// ==========================================
// STAGE 3: SKILLS DECK STACK (UNCHANGED)
// ==========================================
const deckStage = document.getElementById("deckStage");
const stackBtns = document.querySelectorAll(".stack-btn");
const deckCards = document.querySelectorAll(".deck-card");

const stackOrderMap = {
    "03": ["03", "02", "01"],
    "02": ["02", "01", "03"],
    "01": ["01", "03", "02"]
};

function updateSkillsDeck(mode) {
    if (!deckStage) return;

    stackBtns.forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-mode") === mode);
    });

    if (mode === "assembled") {
        deckStage.classList.remove("mode-single");
        deckStage.classList.add("mode-assembled");
        deckCards.forEach((card) => card.classList.remove("is-front", "is-back-1", "is-back-2"));
    } else {
        deckStage.classList.remove("mode-assembled");
        deckStage.classList.add("mode-single");
        const order = stackOrderMap[mode] || ["03", "02", "01"];
        deckCards.forEach((card) => {
            const id = card.getAttribute("data-card");
            card.classList.remove("is-front", "is-back-1", "is-back-2");
            if (id === order[0]) card.classList.add("is-front");
            else if (id === order[1]) card.classList.add("is-back-1");
            else card.classList.add("is-back-2");
        });
    }
}

stackBtns.forEach((btn) => {
    btn.addEventListener("click", () => updateSkillsDeck(btn.getAttribute("data-mode")));
});

// ==========================================
// STAGE 4: IN-FLOW SCROLL-DRIVEN STORYTELLING (CERTIFICATES -> QUESTS)
// ==========================================
(function initScrollStorytelling() {
    const storyTargets = document.querySelectorAll(
        "#certificates .card, #education .card, #goals .card, #quests .quest-item"
    );
    if (!storyTargets.length) return;

    storyTargets.forEach((el) => el.classList.add("story-reveal"));

    const storyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                storyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    storyTargets.forEach((el) => storyObserver.observe(el));
})();

// ==========================================
// CERTIFICATES FILTER BAR & GRADUATION PHOTO LIGHTBOX
// ==========================================
const certFilterBtns = document.querySelectorAll("#certFilterBar .stack-btn");
const allCertCards = document.querySelectorAll("#certGrid .cert-card");

certFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        certFilterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        allCertCards.forEach((card) => {
            const match = filter === "all" || card.getAttribute("data-group") === filter;
            card.classList.toggle("is-hidden", !match);
            if (match) card.classList.add("in-view");
        });
    });
});

const eduPhotoImg = document.querySelector(".edu-photo-frame img");
if (eduPhotoImg) {
    eduPhotoImg.addEventListener("click", () => {
        if (!modal) return;
        modal.style.display = "flex";
        certPdf.style.display = "none";
        certImg.style.display = "block";
        certImg.src = eduPhotoImg.src;
    });
}

// ==========================================
// CHAPTER V: SCROLL-DRIVEN SIDE QUEST LOGBOOK
// ==========================================
(function initQuestLogbook() {
    const entries = Array.from(document.querySelectorAll("#questLogbook .log-entry"));
    const stageCoord = document.getElementById("stageCoord");
    const stageStatus = document.getElementById("stageStatus");
    const stageTitle = document.getElementById("stageTitle");
    const stageSummary = document.getElementById("stageSummary");
    const stageMediaWrap = document.getElementById("stageMediaWrap");
    const stageLoadingScreen = document.getElementById("stageLoadingScreen");
    const ukLogEntry = document.getElementById("ukLogEntry");

    if (!entries.length || !stageMediaWrap) return;

    let currentActiveEntry = null;

    function syncStageToEntry(entry, force = false) {
        if (!entry || (entry === currentActiveEntry && !force)) return;
        currentActiveEntry = entry;

        entries.forEach((el) => el.classList.toggle("is-active", el === entry));

        if (stageCoord) stageCoord.textContent = entry.getAttribute("data-coord") || "";
        if (stageTitle) stageTitle.textContent = entry.getAttribute("data-title") || "";
        if (stageSummary) stageSummary.textContent = entry.getAttribute("data-summary") || "";

        if (stageStatus) {
            stageStatus.textContent = entry.getAttribute("data-status") || "";
            stageStatus.className = `quest-badge ${entry.getAttribute("data-status-class") || "active"}`;
        }

        const isLoading = entry.getAttribute("data-loading") === "true";
        if (isLoading) {
            stageMediaWrap.style.display = "none";
            if (stageLoadingScreen) stageLoadingScreen.style.display = "flex";
            return;
        }

        if (stageLoadingScreen) stageLoadingScreen.style.display = "none";
        stageMediaWrap.style.display = "grid";

        const rawMedia = entry.getAttribute("data-media") || "";
        const mediaList = rawMedia.split("|").map((s) => s.trim()).filter(Boolean);

        stageMediaWrap.classList.toggle("is-double", mediaList.length === 2);

        stageMediaWrap.innerHTML = mediaList
            .map((src, idx) => `<img src="${src}" alt="${entry.getAttribute("data-title") || "Quest"} (${idx + 1})">`)
            .join("");

        stageMediaWrap.querySelectorAll("img").forEach((imgEl) => {
            imgEl.addEventListener("click", () => {
                if (!modal) return;
                modal.style.display = "flex";
                certPdf.style.display = "none";
                certImg.style.display = "block";
                certImg.src = imgEl.src;
            });
        });
    }

    // Uttarakhand 4-Stop Switcher
    const ukStops = {
        rishikesh: {
            media: "assets/quests/rishikesh.webp",
            caption: "Trading terminal screens for white-water rapids and river breezes in Rishikesh."
        },
        kedarnath: {
            media: "assets/quests/kedarnath.webp",
            caption: "High-altitude air, freezing dusk winds, and towering Himalayan peaks at Kedarnath."
        },
        badrinath: {
            media: "assets/quests/badrinath.webp",
            caption: "Bright colors against rugged mountain walls—next checkpoint cleared in Badrinath."
        },
        mana: {
            media: "assets/quests/mana.webp",
            caption: "Standing over roaring glacial waters in Mana—officially India's first village right on the border."
        }
    };

    document.querySelectorAll("#uttarakhandPills .stop-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
            const stop = ukStops[pill.getAttribute("data-stop")];
            if (!stop || !ukLogEntry) return;
            document.querySelectorAll("#uttarakhandPills .stop-pill").forEach((b) => b.classList.remove("active"));
            pill.classList.add("active");
            ukLogEntry.setAttribute("data-media", stop.media);
            ukLogEntry.setAttribute("data-summary", stop.caption);
            syncStageToEntry(ukLogEntry, true);
        });
    });

    function onScrollLogbook() {
        const focalY = window.innerHeight * 0.45;
        let closest = entries[0];
        let minDist = Infinity;

        entries.forEach((entry) => {
            const rect = entry.getBoundingClientRect();
            const center = rect.top + rect.height * 0.45;
            const dist = Math.abs(center - focalY);
            if (dist < minDist) {
                minDist = dist;
                closest = entry;
            }
        });

        syncStageToEntry(closest, false);
    }

    window.addEventListener("scroll", onScrollLogbook, { passive: true });
    onScrollLogbook();
})();