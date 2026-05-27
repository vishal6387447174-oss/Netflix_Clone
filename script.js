const titles = [
    {
        id: 1,
        title: "Shadow Protocol",
        type: "Movie",
        genre: "thriller",
        year: 2026,
        maturity: "U/A 16+",
        runtime: "2h 14m",
        rating: 98,
        progress: 64,
        description: "A retired intelligence analyst is pulled back into a global conspiracy when a missing file exposes secrets no one was meant to find.",
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1800&auto=format&fit=crop",
        rows: ["popular", "continue", "new"]
    },
    {
        id: 2,
        title: "Midnight District",
        type: "Series",
        genre: "action",
        year: 2025,
        maturity: "U/A 16+",
        runtime: "4 Seasons",
        rating: 96,
        progress: 38,
        description: "A special task force hunts a criminal network through neon city streets, underground clubs and impossible alliances.",
        image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1800&auto=format&fit=crop",
        rows: ["popular", "shows", "continue"]
    },
    {
        id: 3,
        title: "Orbit Nine",
        type: "Movie",
        genre: "sci-fi",
        year: 2026,
        maturity: "U/A 13+",
        runtime: "1h 58m",
        rating: 94,
        progress: 0,
        description: "When an experimental station loses contact with Earth, its crew must choose between survival and a discovery that could rewrite history.",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2e?q=80&w=1800&auto=format&fit=crop",
        rows: ["popular", "new"]
    },
    {
        id: 4,
        title: "Royal Verdict",
        type: "Series",
        genre: "drama",
        year: 2024,
        maturity: "U/A 13+",
        runtime: "3 Seasons",
        rating: 92,
        progress: 22,
        description: "A young lawyer enters an old political dynasty and discovers that justice is never simple when power owns the rules.",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1800&auto=format&fit=crop",
        rows: ["shows", "continue"]
    },
    {
        id: 5,
        title: "Laugh Track Live",
        type: "Special",
        genre: "comedy",
        year: 2025,
        maturity: "U/A 13+",
        runtime: "1h 12m",
        rating: 88,
        progress: 0,
        description: "Three comics take the stage for a fast, sharp and chaotic night of stories about family, work and modern life.",
        image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1515168833906-d2a3b82b302b?q=80&w=1800&auto=format&fit=crop",
        rows: ["popular", "new"]
    },
    {
        id: 6,
        title: "Little Galaxy",
        type: "Series",
        genre: "family",
        year: 2026,
        maturity: "U/A 7+",
        runtime: "2 Seasons",
        rating: 90,
        progress: 47,
        description: "Curious siblings and their robot friend travel through space solving tiny problems with big imagination.",
        image: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1800&auto=format&fit=crop",
        rows: ["shows", "continue"]
    },
    {
        id: 7,
        title: "The Last Train",
        type: "Movie",
        genre: "thriller",
        year: 2023,
        maturity: "U/A 16+",
        runtime: "2h 02m",
        rating: 91,
        progress: 0,
        description: "Passengers on an overnight train realize one of them is not who they claim to be, and the next stop may be too late.",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?q=80&w=1800&auto=format&fit=crop",
        rows: ["popular"]
    },
    {
        id: 8,
        title: "Street Kings",
        type: "Movie",
        genre: "action",
        year: 2026,
        maturity: "A",
        runtime: "2h 22m",
        rating: 95,
        progress: 11,
        description: "A getaway driver, a detective and a gang leader collide during one night that changes the city forever.",
        image: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1800&auto=format&fit=crop",
        rows: ["popular", "new", "continue"]
    },
    {
        id: 9,
        title: "Kitchen Stories",
        type: "Series",
        genre: "drama",
        year: 2025,
        maturity: "U/A 13+",
        runtime: "1 Season",
        rating: 89,
        progress: 0,
        description: "A family restaurant fights to stay alive while old recipes, new ambition and complicated love reshape the menu.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1800&auto=format&fit=crop",
        rows: ["shows", "new"]
    },
    {
        id: 10,
        title: "Code Red",
        type: "Series",
        genre: "sci-fi",
        year: 2024,
        maturity: "U/A 16+",
        runtime: "2 Seasons",
        rating: 93,
        progress: 73,
        description: "A cybersecurity team finds an artificial intelligence hiding in ordinary devices before it starts making demands.",
        image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1800&auto=format&fit=crop",
        rows: ["shows", "continue", "popular"]
    },
    {
        id: 11,
        title: "Monsoon Hearts",
        type: "Movie",
        genre: "drama",
        year: 2026,
        maturity: "U/A 13+",
        runtime: "2h 05m",
        rating: 87,
        progress: 0,
        description: "Two childhood friends meet again during a rainy season and face the choices that once pulled them apart.",
        image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1800&auto=format&fit=crop",
        rows: ["new"]
    },
    {
        id: 12,
        title: "Weekend Chaos",
        type: "Movie",
        genre: "comedy",
        year: 2024,
        maturity: "U/A 13+",
        runtime: "1h 46m",
        rating: 85,
        progress: 0,
        description: "A simple family trip becomes a chain of missed flights, swapped bags and unexpected friendships.",
        image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=900&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1800&auto=format&fit=crop",
        rows: ["popular"]
    }
];

const state = {
    user: readStorage("netflixCloneUser", null),
    myList: readStorage("netflixCloneList", []),
    plan: localStorage.getItem("netflixClonePlan") || "",
    search: "",
    genre: "all",
    sort: "featured",
    selectedTitle: titles[0],
    authMode: "login"
};

const els = {
    topNav: document.getElementById("topNav"),
    navLinks: document.getElementById("navLinks"),
    mobileMenu: document.getElementById("mobileMenu"),
    hero: document.getElementById("hero"),
    heroTitle: document.getElementById("heroTitle"),
    heroMeta: document.getElementById("heroMeta"),
    heroDescription: document.getElementById("heroDescription"),
    heroPlay: document.getElementById("heroPlay"),
    heroMore: document.getElementById("heroMore"),
    searchInput: document.getElementById("searchInput"),
    genreFilter: document.getElementById("genreFilter"),
    sortFilter: document.getElementById("sortFilter"),
    resultHeading: document.getElementById("resultHeading"),
    searchResults: document.getElementById("searchResults"),
    continueSection: document.getElementById("continueSection"),
    continueRow: document.getElementById("continueRow"),
    popularRow: document.getElementById("popularRow"),
    showsRow: document.getElementById("showsRow"),
    newRow: document.getElementById("newRow"),
    myListRow: document.getElementById("myListRow"),
    listCount: document.getElementById("listCount"),
    clearList: document.getElementById("clearList"),
    activePlan: document.getElementById("activePlan"),
    profileButton: document.getElementById("profileButton"),
    profileMenu: document.getElementById("profileMenu"),
    profileInitial: document.getElementById("profileInitial"),
    profileName: document.getElementById("profileName"),
    openAuth: document.getElementById("openAuth"),
    authModal: document.getElementById("authModal"),
    authTitle: document.getElementById("authTitle"),
    loginForm: document.getElementById("loginForm"),
    signupForm: document.getElementById("signupForm"),
    switchAuth: document.getElementById("switchAuth"),
    signOut: document.getElementById("signOut"),
    detailModal: document.getElementById("detailModal"),
    detailHero: document.getElementById("detailHero"),
    detailTitle: document.getElementById("detailTitle"),
    detailMatch: document.getElementById("detailMatch"),
    detailYear: document.getElementById("detailYear"),
    detailRating: document.getElementById("detailRating"),
    detailDescription: document.getElementById("detailDescription"),
    detailGenres: document.getElementById("detailGenres"),
    detailPlay: document.getElementById("detailPlay"),
    detailList: document.getElementById("detailList"),
    overlay: document.getElementById("overlay"),
    watchPlayer: document.getElementById("watchPlayer"),
    closePlayer: document.getElementById("closePlayer"),
    playerTitle: document.getElementById("playerTitle"),
    toast: document.getElementById("toast"),
    notificationButton: document.getElementById("notificationButton"),
    manageProfile: document.getElementById("manageProfile"),
    accountSettings: document.getElementById("accountSettings")
};

document.addEventListener("DOMContentLoaded", init);

function init() {
    bindEvents();
    setHero(titles[0]);
    renderRows();
    renderSearchResults();
    renderUser();
    renderPlan();
}

function bindEvents() {
    window.addEventListener("scroll", () => {
        els.topNav.classList.toggle("scrolled", window.scrollY > 24);
    });

    els.mobileMenu.addEventListener("click", () => {
        els.navLinks.classList.toggle("open");
    });

    els.searchInput.addEventListener("input", () => {
        state.search = els.searchInput.value.trim().toLowerCase();
        renderSearchResults();
    });

    els.genreFilter.addEventListener("change", () => {
        state.genre = els.genreFilter.value;
        renderSearchResults();
    });

    els.sortFilter.addEventListener("change", () => {
        state.sort = els.sortFilter.value;
        renderSearchResults();
    });

    els.heroPlay.addEventListener("click", () => playTitle(state.selectedTitle.id));
    els.heroMore.addEventListener("click", () => openDetails(state.selectedTitle.id));
    els.detailPlay.addEventListener("click", () => playTitle(state.selectedTitle.id));
    els.detailList.addEventListener("click", () => toggleList(state.selectedTitle.id));

    els.profileButton.addEventListener("click", () => {
        els.profileMenu.classList.toggle("open");
        els.profileMenu.setAttribute("aria-hidden", String(!els.profileMenu.classList.contains("open")));
    });

    els.openAuth.addEventListener("click", openAuth);
    els.signOut.addEventListener("click", signOut);
    els.loginForm.addEventListener("submit", login);
    els.signupForm.addEventListener("submit", signup);
    els.switchAuth.addEventListener("click", switchAuthMode);
    els.clearList.addEventListener("click", clearMyList);
    els.closePlayer.addEventListener("click", closePlayer);
    els.overlay.addEventListener("click", closeModals);
    els.notificationButton.addEventListener("click", () => showToast("No new notifications."));
    els.manageProfile.addEventListener("click", () => showToast("Profile management is ready for your next upgrade."));
    els.accountSettings.addEventListener("click", () => showToast(state.plan ? `Current plan: ${state.plan}` : "No plan selected yet."));

    document.querySelectorAll(".close-modal").forEach((button) => {
        button.addEventListener("click", () => closeModal(button.dataset.close));
    });

    document.querySelectorAll(".plan-card button").forEach((button) => {
        button.addEventListener("click", () => selectPlan(button.dataset.plan));
    });

    document.querySelectorAll(".row-scroll").forEach((button) => {
        button.addEventListener("click", () => {
            document.getElementById(button.dataset.row).scrollBy({ left: 800, behavior: "smooth" });
        });
    });
}

function setHero(title) {
    state.selectedTitle = title;
    els.hero.style.setProperty("--hero-image", `url("${title.backdrop}")`);
    els.heroTitle.textContent = title.title;
    els.heroMeta.textContent = `${title.year} | ${title.maturity} | ${title.runtime} | ${toTitleCase(title.genre)}`;
    els.heroDescription.textContent = title.description;
}

function renderRows() {
    renderRow(els.continueRow, titles.filter((title) => title.rows.includes("continue")), true);
    renderRow(els.popularRow, titles.filter((title) => title.rows.includes("popular")));
    renderRow(els.showsRow, titles.filter((title) => title.rows.includes("shows")));
    renderRow(els.newRow, titles.filter((title) => title.rows.includes("new")).sort((a, b) => b.year - a.year));
    renderMyList();
}

function renderRow(container, items, showProgress = false) {
    container.innerHTML = "";
    items.forEach((title) => container.append(createPoster(title, showProgress)));
}

function createPoster(title, showProgress = false) {
    const card = document.createElement("article");
    card.className = "poster-card";
    const inList = state.myList.includes(title.id);
    card.innerHTML = `
        <img src="${title.image}" alt="${title.title}">
        <div class="poster-info">
            <h3>${title.title}</h3>
            <div class="poster-meta">
                <span>${title.rating}% Match</span>
                <span>${title.maturity}</span>
                <span>${title.runtime}</span>
            </div>
            <div class="poster-actions">
                <button class="play-title" aria-label="Play ${title.title}">
                    <i class="fa-solid fa-play"></i>
                </button>
                <button class="list-title" aria-label="Add ${title.title} to list">
                    <i class="fa-solid ${inList ? "fa-check" : "fa-plus"}"></i>
                </button>
                <button class="info-title" aria-label="More info about ${title.title}">
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
            </div>
            ${showProgress ? `<div class="progress-track"><span style="width:${title.progress}%"></span></div>` : ""}
        </div>
    `;

    card.querySelector(".play-title").addEventListener("click", (event) => {
        event.stopPropagation();
        playTitle(title.id);
    });
    card.querySelector(".list-title").addEventListener("click", (event) => {
        event.stopPropagation();
        toggleList(title.id);
    });
    card.querySelector(".info-title").addEventListener("click", (event) => {
        event.stopPropagation();
        openDetails(title.id);
    });
    card.addEventListener("click", () => openDetails(title.id));
    return card;
}

function renderSearchResults() {
    const filtered = getFilteredTitles();
    const filtersActive = state.search || state.genre !== "all" || state.sort !== "featured";
    els.searchResults.classList.toggle("active", filtersActive);
    els.resultHeading.textContent = filtersActive ? `Browse Results (${filtered.length})` : "Popular on Netflix";

    els.searchResults.innerHTML = "";
    if (!filtersActive) return;

    if (!filtered.length) {
        els.searchResults.innerHTML = `<p class="empty-state">No titles found. Try another search or genre.</p>`;
        return;
    }

    filtered.forEach((title) => els.searchResults.append(createPoster(title)));
}

function getFilteredTitles() {
    let result = [...titles];

    if (state.genre !== "all") {
        result = result.filter((title) => title.genre === state.genre);
    }

    if (state.search) {
        result = result.filter((title) => {
            const text = `${title.title} ${title.genre} ${title.type}`.toLowerCase();
            return text.includes(state.search);
        });
    }

    if (state.sort === "rating") result.sort((a, b) => b.rating - a.rating);
    if (state.sort === "year") result.sort((a, b) => b.year - a.year);
    if (state.sort === "az") result.sort((a, b) => a.title.localeCompare(b.title));

    return result;
}

function renderMyList() {
    els.myListRow.innerHTML = "";
    const items = titles.filter((title) => state.myList.includes(title.id));
    els.listCount.textContent = items.length;

    if (!items.length) {
        els.myListRow.innerHTML = `<p class="empty-state">Add shows and movies to build your list.</p>`;
        return;
    }

    items.forEach((title) => els.myListRow.append(createPoster(title)));
}

function toggleList(id) {
    if (!state.user) {
        showToast("Please sign in to use My List.");
        openAuth();
        return;
    }

    const exists = state.myList.includes(id);
    state.myList = exists ? state.myList.filter((item) => item !== id) : [id, ...state.myList];
    writeStorage("netflixCloneList", state.myList);
    renderRows();
    renderSearchResults();
    if (els.detailModal.classList.contains("open")) updateDetailListButton();
    showToast(exists ? "Removed from My List." : "Added to My List.");
}

function clearMyList() {
    state.myList = [];
    writeStorage("netflixCloneList", state.myList);
    renderRows();
    renderSearchResults();
    showToast("My List cleared.");
}

function openDetails(id) {
    const title = titles.find((item) => item.id === id);
    if (!title) return;
    state.selectedTitle = title;

    els.detailHero.style.setProperty("--detail-image", `url("${title.backdrop}")`);
    els.detailTitle.textContent = title.title;
    els.detailMatch.textContent = `${title.rating}% Match`;
    els.detailYear.textContent = title.year;
    els.detailRating.textContent = title.maturity;
    els.detailDescription.textContent = title.description;
    els.detailGenres.textContent = `${toTitleCase(title.genre)}, ${title.type}`;
    updateDetailListButton();

    openModal(els.detailModal);
}

function updateDetailListButton() {
    const icon = els.detailList.querySelector("i");
    icon.className = `fa-solid ${state.myList.includes(state.selectedTitle.id) ? "fa-check" : "fa-plus"}`;
}

function playTitle(id) {
    const title = titles.find((item) => item.id === id);
    if (!title) return;
    state.selectedTitle = title;
    els.playerTitle.textContent = title.title;
    els.watchPlayer.classList.add("open");
    els.watchPlayer.setAttribute("aria-hidden", "false");
    closeModals(false);
}

function closePlayer() {
    els.watchPlayer.classList.remove("open");
    els.watchPlayer.setAttribute("aria-hidden", "true");
}

function openAuth() {
    els.profileMenu.classList.remove("open");
    openModal(els.authModal);
}

function openModal(modal) {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    els.overlay.classList.add("active");
}

function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal.open")) {
        els.overlay.classList.remove("active");
    }
}

function closeModals(hideOverlay = true) {
    document.querySelectorAll(".modal.open").forEach((modal) => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    });
    els.profileMenu.classList.remove("open");
    if (hideOverlay) els.overlay.classList.remove("active");
}

function switchAuthMode() {
    state.authMode = state.authMode === "login" ? "signup" : "login";
    const isSignup = state.authMode === "signup";
    els.loginForm.classList.toggle("hidden", isSignup);
    els.signupForm.classList.toggle("hidden", !isSignup);
    els.authTitle.textContent = isSignup ? "Create Account" : "Sign In";
    els.switchAuth.textContent = isSignup ? "Already have an account? Sign in." : "New to Netflix? Sign up now.";
}

function signup(event) {
    event.preventDefault();
    const user = {
        name: document.getElementById("signupName").value.trim(),
        email: document.getElementById("signupEmail").value.trim(),
        password: document.getElementById("signupPassword").value
    };

    state.user = user;
    writeStorage("netflixCloneUser", user);
    renderUser();
    closeModal("authModal");
    showToast("Account created. Welcome to Netflix.");
}

function login(event) {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const savedUser = readStorage("netflixCloneUser", null);

    if (!savedUser) {
        showToast("No account found. Create one first.");
        if (state.authMode !== "signup") switchAuthMode();
        return;
    }

    if (savedUser.email === email && savedUser.password === password) {
        state.user = savedUser;
        renderUser();
        closeModal("authModal");
        showToast("Signed in successfully.");
    } else {
        showToast("Incorrect email or password.");
    }
}

function signOut() {
    state.user = null;
    els.profileMenu.classList.remove("open");
    renderUser();
    showToast("Signed out.");
}

function renderUser() {
    const name = state.user?.name || "Guest";
    const initial = name.charAt(0).toUpperCase();
    els.profileName.textContent = name;
    els.profileInitial.textContent = initial;
    document.querySelector(".avatar").textContent = initial;
}

function selectPlan(plan) {
    if (!state.user) {
        showToast("Please sign in before selecting a plan.");
        openAuth();
        return;
    }
    state.plan = plan;
    localStorage.setItem("netflixClonePlan", plan);
    renderPlan();
    showToast(`${plan} plan activated.`);
}

function renderPlan() {
    els.activePlan.textContent = state.plan ? `Active plan: ${state.plan}` : "No active plan";
    document.querySelectorAll(".plan-card").forEach((card) => {
        const button = card.querySelector("button");
        const isActive = button.dataset.plan === state.plan;
        button.textContent = isActive ? "Current Plan" : `Select ${button.dataset.plan}`;
        button.disabled = isActive;
    });
}

function toTitleCase(value) {
    return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => els.toast.classList.remove("show"), 2400);
}

function readStorage(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
        return fallback;
    }
}

function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
