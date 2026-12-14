// ========================================
// FRAMEFLOW - IMAGE GALLERY
// ========================================

// ========================================
// EXHIBITION CHAPTERS & IMAGE DATA
// ========================================

const CHAPTERS = {
    "chapter-01": {
        id: "chapter-01",
        number: "Chapter 01",
        title: "The Game",
        fullTitle: "Chapter 01 – The Game"
    },
    "chapter-02": {
        id: "chapter-02",
        number: "Chapter 02",
        title: "Natural Wonders",
        fullTitle: "Chapter 02 – Natural Wonders"
    },
    "chapter-03": {
        id: "chapter-03",
        number: "Chapter 03",
        title: "Urban Geometry",
        fullTitle: "Chapter 03 – Urban Geometry"
    },
    "chapter-04": {
        id: "chapter-04",
        number: "Chapter 04",
        title: "Human Stories",
        fullTitle: "Chapter 04 – Human Stories"
    },
    "chapter-05": {
        id: "chapter-05",
        number: "Chapter 05",
        title: "Beyond Horizons",
        fullTitle: "Chapter 05 – Beyond Horizons"
    }
};

const images = [
    // CHAPTER 01 – THE GAME (Cricket & Gaming)
    {
        title: "Virat Kohli",
        category: "cricket",
        chapterId: "chapter-01",
        location: "WACA Ground, Perth",
        caption: "Poised focus at the crease during India's 2015 Cricket World Cup match.",
        credit: "Photo: Bahnfrend · Wikimedia Commons (CC BY-SA 4.0)",
        orientation: "landscape",
        portraitSubject: true,
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/2015_CWC_I_v_UAE_02-28_Kohli_(01).JPG?width=1200"
    },
    {
        title: "MS Dhoni",
        category: "cricket",
        chapterId: "chapter-01",
        location: "Adelaide Oval, Australia",
        caption: "Calm match-day presence captured on the outfield at Adelaide Oval.",
        credit: "Photo: Blnguyen · Wikimedia Commons (CC BY-SA 3.0)",
        orientation: "portrait",
        portraitSubject: true,
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/MS_Dhoni_2.jpg?width=1200"
    },
    {
        title: "Rohit Sharma",
        category: "cricket",
        chapterId: "chapter-01",
        location: "WACA Ground, Perth",
        caption: "Measured footwork and poise ahead of a decisive stroke at the crease.",
        credit: "Photo: Bahnfrend · Wikimedia Commons (CC BY-SA 4.0)",
        orientation: "landscape",
        portraitSubject: true,
        url: "https://commons.wikimedia.org/wiki/Special:FilePath/2015_CWC_I_v_UAE_02-28_Sharma_(01).JPG?width=1200"
    },

    // CHAPTER 02 – NATURAL WONDERS (Nature)
    {
        title: "Mountain Escape",
        category: "nature",
        chapterId: "chapter-02",
        location: "Swiss Alps",
        caption: "Jagged alpine granite emerging through drifting morning mist.",
        credit: "Source: Unsplash Archive",
        orientation: "landscape",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
    },
    {
        title: "Ocean Dreams",
        category: "nature",
        chapterId: "chapter-02",
        location: "Pacific Ocean",
        caption: "Translucent crests folding slowly across open coastal water.",
        credit: "Source: Unsplash Archive",
        orientation: "portrait",
        url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900"
    },
    {
        title: "Forest Adventure",
        category: "nature",
        chapterId: "chapter-02",
        location: "Amazon Forest",
        caption: "Soft shafts of daylight filtering through ancient timber.",
        credit: "Source: Unsplash Archive",
        orientation: "landscape",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
    },

    // CHAPTER 01 – THE GAME (Competitive Gaming)
    {
        title: "Gaming Setup",
        category: "gaming",
        chapterId: "chapter-01",
        location: "Gaming World",
        caption: "Ambient studio lighting across a nocturnal competitive workspace.",
        credit: "Source: Unsplash Archive",
        orientation: "landscape",
        url: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=900"
    },
    {
        title: "Gaming Arena",
        category: "gaming",
        chapterId: "chapter-01",
        location: "Esports",
        caption: "Stage lights and focused silhouettes inside a tournament arena.",
        credit: "Source: Unsplash Archive",
        orientation: "landscape",
        url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900"
    },

    // CHAPTER 03 – URBAN GEOMETRY (Architecture)
    {
        title: "Modern Architecture",
        category: "architecture",
        chapterId: "chapter-03",
        location: "Dubai",
        caption: "Sculptural minimalism drawn in clean angles and warm sunlight.",
        credit: "Source: Unsplash Archive",
        orientation: "landscape",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
    },
    {
        title: "City Lights",
        category: "architecture",
        chapterId: "chapter-03",
        location: "New York",
        caption: "Electric avenues receding into dusk across steel canyons.",
        credit: "Source: Unsplash Archive",
        orientation: "landscape",
        url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900"
    },

    // CHAPTER 04 – HUMAN STORIES (People)
    {
        title: "Portrait Stories",
        category: "people",
        chapterId: "chapter-04",
        location: "London",
        caption: "Natural window light framing an unguarded human expression.",
        credit: "Source: Unsplash Archive",
        orientation: "portrait",
        portraitSubject: true,
        url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900"
    },
    {
        title: "Street Photography",
        category: "people",
        chapterId: "chapter-04",
        location: "Tokyo",
        caption: "Candid stillness amidst the evening pulse of Shibuya.",
        credit: "Source: Unsplash Archive",
        orientation: "portrait",
        portraitSubject: true,
        url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900"
    },

    // CHAPTER 05 – BEYOND HORIZONS (Travel)
    {
        title: "Desert Journey",
        category: "travel",
        chapterId: "chapter-05",
        location: "Sahara Desert",
        caption: "Wind-carved dunes glowing beneath late afternoon bronze light.",
        credit: "Source: Unsplash Archive",
        orientation: "landscape",
        url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900"
    },
    {
        title: "Beautiful Streets",
        category: "travel",
        chapterId: "chapter-05",
        location: "Cinque Terre, Italy",
        caption: "Cliffside facades overlooking the quiet Ligurian horizon.",
        credit: "Source: Unsplash Archive",
        orientation: "portrait",
        url: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=900"
    }
];

const CATEGORY_LABELS = {
    all: "All",
    cricket: "Cricket",
    nature: "Nature",
    gaming: "Gaming",
    architecture: "Architecture",
    people: "People",
    travel: "Travel",
    favorites: "Favorites"
};

const STORAGE_KEYS = {
    favorites: "frameflow_favorites",
    theme: "frameflow_theme"
};


// ========================================
// DOM ELEMENTS
// ========================================

const galleryGrid = document.getElementById("galleryGrid");
const searchInput = document.getElementById("searchInput");
const clearSearchButton = document.getElementById("clearSearch");
const chapterButtons = document.querySelectorAll(".chapter-btn");
const filterButtons = document.querySelectorAll(".filter-btn");
const favCountBadge = document.getElementById("favCount");
const themeToggle = document.getElementById("themeToggle");
const imageCount = document.getElementById("imageCount");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const heroFeaturedBtn = document.getElementById("heroFeaturedBtn");
const backToTopButton = document.getElementById("backToTop");

const lightbox = document.getElementById("lightbox");
const lightboxBackdropImage = document.getElementById("lightboxBackdropImage");
const lightboxStage = document.getElementById("lightboxStage");
const lightboxContent = document.querySelector(".lightbox-content");
const lightboxMedia = document.getElementById("lightboxMedia");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxLoader = document.getElementById("lightboxLoader");
const lightboxFallback = document.getElementById("lightboxFallback");
const lightboxChapter = document.getElementById("lightboxChapter");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxTitle = document.querySelector(".lightbox-title");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxLocation = document.querySelector(".lightbox-location");
const lightboxCredit = document.getElementById("lightboxCredit");
const closeButton = document.querySelector(".lightbox-close");
const nextButton = document.querySelector(".lightbox-next");
const previousButton = document.querySelector(".lightbox-prev");


// ========================================
// APPLICATION STATE
// ========================================

let currentCategory = "all";
let currentChapter = null;
let searchTerm = "";
let currentImages = [];
let currentImageIndex = 0;
let lastFocusedElement = null;
let touchStartX = 0;
let countAnimationTimer = null;
let gridTransitionTimer = null;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");


// ========================================
// STORAGE HELPERS
// ========================================

function loadFavorites() {
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.favorites);
        const parsed = stored ? JSON.parse(stored) : [];
        if (!Array.isArray(parsed)) return [];
        const validTitles = new Set(images.map(img => img.title));
        return [...new Set(parsed.filter(title => typeof title === "string" && validTitles.has(title)))];
    } catch {
        return [];
    }
}

function saveFavorites(list) {
    try {
        localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(list));
    } catch {
        // Ignore storage quota or privacy-mode errors gracefully
    }
}

function loadTheme() {
    try {
        return localStorage.getItem(STORAGE_KEYS.theme);
    } catch {
        return null;
    }
}

function saveTheme(theme) {
    try {
        localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
        // Ignore storage errors gracefully
    }
}

let favorites = loadFavorites();


// ========================================
// UTILITY HELPERS
// ========================================

function formatCategory(category) {
    return CATEGORY_LABELS[category] || category;
}

function getChapterInfo(chapterId) {
    return CHAPTERS[chapterId] || { id: chapterId, number: "", title: "", fullTitle: "" };
}

function updateFavoritesBadge() {
    const count = favorites.length;
    favCountBadge.textContent = String(count);
    favCountBadge.hidden = count === 0;
}

function updateResetButtonVisibility() {
    const isFiltered = currentCategory !== "all" || currentChapter !== null || searchTerm.length > 0;
    resetFiltersBtn.hidden = !isFiltered;
}

function syncFilterButtonStates() {
    filterButtons.forEach(btn => {
        const isSelected = currentChapter === null && btn.dataset.category === currentCategory;
        btn.classList.toggle("active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
    });

    chapterButtons.forEach(btn => {
        const isSelected = btn.dataset.chapter === currentChapter;
        btn.classList.toggle("active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
    });
}

function updateImageCount(count) {
    const noun = count === 1 ? "plate" : "plates";
    const parts = [`Showing ${count} ${noun}`];

    if (currentChapter) {
        parts.push(`in ${getChapterInfo(currentChapter).fullTitle}`);
    } else if (currentCategory === "favorites") {
        parts.push("in Favorites");
    } else if (currentCategory !== "all") {
        parts.push(`in ${formatCategory(currentCategory)}`);
    }

    if (searchTerm) {
        parts.push(`matching "${searchTerm}"`);
    }

    const nextText = parts.join(" ");
    if (imageCount.textContent === nextText) return;

    if (prefersReducedMotion.matches) {
        imageCount.textContent = nextText;
        return;
    }

    clearTimeout(countAnimationTimer);
    imageCount.classList.add("count-updating");
    countAnimationTimer = setTimeout(() => {
        imageCount.textContent = nextText;
        imageCount.classList.remove("count-updating");
    }, 110);
}

function createFallbackElement() {
    const fallback = document.createElement("div");
    fallback.className = "image-fallback";
    fallback.innerHTML = `
        <span class="fallback-icon" aria-hidden="true">🖼</span>
        <span>Image unavailable</span>
    `;
    return fallback;
}


// ========================================
// FILTERING
// ========================================

function getFilteredImages() {
    return images.filter(image => {
        const chapterInfo = getChapterInfo(image.chapterId);

        const matchesChapter =
            !currentChapter || image.chapterId === currentChapter;

        const matchesCategory =
            currentCategory === "all" ||
            image.category === currentCategory ||
            (currentCategory === "favorites" && favorites.includes(image.title));

        const matchesSearch =
            !searchTerm ||
            image.title.toLowerCase().includes(searchTerm) ||
            image.location.toLowerCase().includes(searchTerm) ||
            image.category.toLowerCase().includes(searchTerm) ||
            chapterInfo.fullTitle.toLowerCase().includes(searchTerm);

        return matchesChapter && matchesCategory && matchesSearch;
    });
}

function resetFilters() {
    currentCategory = "all";
    currentChapter = null;
    searchTerm = "";
    searchInput.value = "";
    clearSearchButton.hidden = true;

    syncFilterButtonStates();
    displayImages({ transition: true });
}


// ========================================
// GALLERY RENDERING
// ========================================

function attachImageStateHandlers(imageElement, container) {
    const markLoaded = () => {
        imageElement.classList.add("loaded");
        container.classList.add("is-loaded");
    };

    const markError = () => {
        if (container.querySelector(".image-fallback")) return;
        container.classList.add("is-error");
        imageElement.style.display = "none";
        container.appendChild(createFallbackElement());
    };

    if (imageElement.complete) {
        if (imageElement.naturalWidth > 0) {
            markLoaded();
        } else {
            markError();
        }
        return;
    }

    imageElement.addEventListener("load", markLoaded, { once: true });
    imageElement.addEventListener("error", markError, { once: true });
}

function renderEmptyState() {
    const isFavoritesEmpty = currentCategory === "favorites" && !searchTerm && favorites.length === 0;

    const empty = document.createElement("div");
    empty.className = "empty-message";

    const title = isFavoritesEmpty ? "No Favorites Yet" : "No Plates Found";
    const description = isFavoritesEmpty
        ? "Select the heart icon on any plate to save it to your Favorites viewing list."
        : "No plates match your current chapter, filter, or search. Try another term or reset the view.";

    empty.innerHTML = `
        <div class="empty-icon" aria-hidden="true">${isFavoritesEmpty ? "♡" : "⌕"}</div>
        <h3>${title}</h3>
        <p>${description}</p>
        <button type="button" class="empty-reset-btn">Show All Plates</button>
    `;

    galleryGrid.replaceChildren(empty);
}

function getCardLayoutClasses(image, index, filteredImages) {
    const totalCount = filteredImages.length;
    const classes = [];

    if (image.portraitSubject || image.orientation === "portrait") {
        classes.push("gallery-card--subject-portrait");
    }

    // 1 plate: centered museum centerpiece
    if (totalCount === 1) {
        classes.push("gallery-card--solo");
        return classes.join(" ");
    }

    // 2 plates: asymmetric 8+4 if landscape+portrait, otherwise balanced 6+6
    if (totalCount === 2) {
        const [first, second] = filteredImages;
        if (first.orientation === "landscape" && second.orientation === "portrait") {
            classes.push(index === 0 ? "gallery-card--featured" : "gallery-card--portrait");
            return classes.join(" ");
        }
        if (first.orientation === "portrait" && second.orientation === "landscape") {
            classes.push(index === 0 ? "gallery-card--portrait" : "gallery-card--featured");
            return classes.join(" ");
        }
        if (first.orientation === "portrait" && second.orientation === "portrait") {
            classes.push("gallery-card--pair-square");
            return classes.join(" ");
        }
        classes.push("gallery-card--landscape");
        return classes.join(" ");
    }

    // 3 plates: balanced 3-up squares on desktop; 1+2 on tablet
    if (totalCount === 3) {
        classes.push("gallery-card--square");
        if (index === 0) classes.push("gallery-card--tablet-wide");
        return classes.join(" ");
    }

    // 4 plates: balanced 2x2 landscape grid on desktop and tablet
    if (totalCount === 4) {
        classes.push("gallery-card--landscape");
        return classes.join(" ");
    }

    // 5 plates (e.g. Chapter 01 – The Game): 8+4 opening + 4+4+4 closing
    if (totalCount === 5) {
        if (index === 0) {
            classes.push("gallery-card--featured", "gallery-card--tablet-wide");
        } else if (index === 1 && image.orientation === "portrait") {
            classes.push("gallery-card--portrait");
        } else {
            classes.push("gallery-card--square");
        }
        return classes.join(" ");
    }

    // Full curated 14-plate exhibition rhythm:
    // Row 1 (8+4), Row 2 (4+4+4), Row 3 (6+6), Row 4 (6+6), Row 5 (4+4+4), Row 6 (8+4)
    if (totalCount === 14) {
        if (index === 0 || index === 12) {
            classes.push("gallery-card--featured");
        } else if (index === 1 || index === 13) {
            classes.push("gallery-card--portrait");
        } else if ([2, 3, 4, 9, 10, 11].includes(index)) {
            classes.push("gallery-card--square");
        } else {
            classes.push("gallery-card--landscape");
        }

        // Tablet 2-column rhythm: indices 0 and 9 span full width so every remaining pair aligns
        if (index === 0 || index === 9) {
            classes.push("gallery-card--tablet-wide");
        }
        return classes.join(" ");
    }

    // Dynamic balanced rows for any 6–13 filtered results (zero orphan cards)
    const remainder = totalCount % 3;
    if (remainder === 1 && index < 4) {
        classes.push("gallery-card--landscape");
    } else if (remainder === 2 && index < 2) {
        classes.push("gallery-card--landscape");
    } else {
        classes.push("gallery-card--square");
    }

    if (totalCount % 2 === 1 && index === 0) {
        classes.push("gallery-card--tablet-wide");
    }

    return classes.join(" ");
}

function buildGalleryCard(image, index, filteredImages) {
    const totalCount = filteredImages.length;
    const isFavorite = favorites.includes(image.title);
    const categoryLabel = formatCategory(image.category);
    const chapterInfo = getChapterInfo(image.chapterId);
    const plateNumber = String(index + 1).padStart(2, "0");
    const totalLabel = String(totalCount).padStart(2, "0");
    const layoutClasses = getCardLayoutClasses(image, index, filteredImages);

    const card = document.createElement("article");
    card.className = `gallery-card ${layoutClasses}`;
    card.dataset.title = image.title;
    if (!prefersReducedMotion.matches) {
        card.style.animationDelay = `${Math.min(index, 5) * 0.03}s`;
    }

    const container = document.createElement("div");
    container.className = "image-container";

    const mediaButton = document.createElement("button");
    mediaButton.type = "button";
    mediaButton.className = "card-media-btn";
    mediaButton.dataset.index = String(index);
    mediaButton.setAttribute(
        "aria-label",
        `Open Plate ${plateNumber}: ${image.title} (${chapterInfo.fullTitle}) in lightbox`
    );

    const img = document.createElement("img");
    img.className = "gallery-image";
    img.src = image.url;
    img.alt = `${image.title} — ${categoryLabel} photograph from ${image.location}`;
    img.loading = "lazy";
    img.decoding = "async";

    const overlay = document.createElement("div");
    overlay.className = "image-overlay";
    overlay.innerHTML = `<span aria-hidden="true">Inspect Plate ↗</span>`;

    mediaButton.append(img, overlay);

    const favButton = document.createElement("button");
    favButton.type = "button";
    favButton.className = `favorite-btn${isFavorite ? " favorited" : ""}`;
    favButton.dataset.title = image.title;
    favButton.setAttribute(
        "aria-label",
        isFavorite ? `Remove ${image.title} from favorites` : `Add ${image.title} to favorites`
    );
    favButton.setAttribute("aria-pressed", String(isFavorite));
    favButton.textContent = isFavorite ? "♥" : "♡";

    container.append(mediaButton, favButton);

    const cardInfo = document.createElement("div");
    cardInfo.className = "card-info";

    const metaLine = document.createElement("div");
    metaLine.className = "card-meta-line";
    metaLine.innerHTML = `
        <span>${chapterInfo.number} · ${categoryLabel}</span>
        <span class="card-plate-id">Ex. ${plateNumber} / ${totalLabel}</span>
    `;

    const titleEl = document.createElement("h3");
    titleEl.textContent = image.title;

    const captionEl = document.createElement("p");
    captionEl.className = "card-caption";
    captionEl.textContent = image.caption;

    const locationEl = document.createElement("p");
    locationEl.className = "card-location";
    locationEl.textContent = image.location;

    cardInfo.append(metaLine, titleEl, captionEl, locationEl);
    card.append(container, cardInfo);

    attachImageStateHandlers(img, container);

    return card;
}

function renderGalleryContent() {
    const filteredImages = getFilteredImages();
    currentImages = filteredImages;

    updateImageCount(filteredImages.length);
    updateResetButtonVisibility();
    updateFavoritesBadge();
    galleryGrid.setAttribute("aria-busy", "false");

    if (filteredImages.length === 0) {
        renderEmptyState();
        return;
    }

    const fragment = document.createDocumentFragment();
    filteredImages.forEach((image, index) => {
        fragment.appendChild(buildGalleryCard(image, index, filteredImages));
    });

    galleryGrid.replaceChildren(fragment);
}

function displayImages(options = {}) {
    const { transition = false } = options;

    if (!transition || prefersReducedMotion.matches) {
        renderGalleryContent();
        return;
    }

    clearTimeout(gridTransitionTimer);
    galleryGrid.classList.add("is-transitioning");

    gridTransitionTimer = setTimeout(() => {
        renderGalleryContent();
        galleryGrid.classList.remove("is-transitioning");
    }, 140);
}


// ========================================
// FAVORITES SYSTEM
// ========================================

function toggleFavorite(title, buttonEl) {
    const alreadyFavorited = favorites.includes(title);

    if (alreadyFavorited) {
        favorites = favorites.filter(item => item !== title);
    } else {
        favorites.push(title);
    }

    saveFavorites(favorites);
    updateFavoritesBadge();

    if (currentCategory === "favorites") {
        displayImages({ transition: true });
        return;
    }

    const nowFavorited = !alreadyFavorited;
    buttonEl.classList.toggle("favorited", nowFavorited);
    buttonEl.setAttribute("aria-pressed", String(nowFavorited));
    buttonEl.setAttribute(
        "aria-label",
        nowFavorited ? `Remove ${title} from favorites` : `Add ${title} to favorites`
    );
    buttonEl.textContent = nowFavorited ? "♥" : "♡";
}


// ========================================
// GALLERY EVENT DELEGATION
// ========================================

galleryGrid.addEventListener("click", event => {
    const resetTrigger = event.target.closest(".empty-reset-btn");
    if (resetTrigger) {
        resetFilters();
        return;
    }

    const favButton = event.target.closest(".favorite-btn");
    if (favButton) {
        event.stopPropagation();
        const title = favButton.dataset.title;
        if (title) {
            toggleFavorite(title, favButton);
        }
        return;
    }

    const mediaButton = event.target.closest(".card-media-btn");
    if (mediaButton) {
        const index = Number(mediaButton.dataset.index);
        if (!Number.isNaN(index)) {
            openLightbox(index);
        }
    }
});


// ========================================
// CHAPTERS, CATEGORY FILTERS & SEARCH
// ========================================

chapterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedChapter = button.dataset.chapter;
        currentChapter = currentChapter === selectedChapter ? null : selectedChapter;
        currentCategory = "all";
        syncFilterButtonStates();
        displayImages({ transition: true });
    });
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.category;
        if (selectedCategory === currentCategory && currentChapter === null) return;

        currentCategory = selectedCategory;
        currentChapter = null;
        syncFilterButtonStates();
        displayImages({ transition: true });
    });
});

searchInput.addEventListener("input", event => {
    const rawValue = event.target.value;
    searchTerm = rawValue.toLowerCase().trim();
    clearSearchButton.hidden = rawValue.length === 0;
    displayImages();
});

clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    searchTerm = "";
    clearSearchButton.hidden = true;
    searchInput.focus();
    displayImages();
});

resetFiltersBtn.addEventListener("click", resetFilters);

if (heroFeaturedBtn) {
    heroFeaturedBtn.addEventListener("click", () => {
        if (!currentImages.length) {
            currentImages = getFilteredImages();
        }
        let targetIndex = currentImages.findIndex(img => img.title === "Mountain Escape");
        if (targetIndex === -1) {
            currentImages = [...images];
            targetIndex = currentImages.findIndex(img => img.title === "Mountain Escape");
        }
        if (targetIndex !== -1) {
            openLightbox(targetIndex);
        }
    });
}


// ========================================
// LIGHTBOX
// ========================================

function openLightbox(index) {
    if (!currentImages.length || index < 0 || index >= currentImages.length) return;

    lastFocusedElement = document.activeElement;
    currentImageIndex = index;

    updateLightbox();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");

    closeButton.focus();
}

function updateLightbox() {
    const image = currentImages[currentImageIndex];
    if (!image) return;

    const categoryLabel = formatCategory(image.category);
    const chapterInfo = getChapterInfo(image.chapterId);
    const plateNumber = String(currentImageIndex + 1).padStart(2, "0");
    const totalLabel = String(currentImages.length).padStart(2, "0");

    lightboxTitle.textContent = image.title;
    lightboxCaption.textContent = image.caption || "";
    lightboxChapter.textContent = chapterInfo.fullTitle;
    lightboxCategory.textContent = categoryLabel;
    lightboxLocation.textContent = image.location;
    lightboxCredit.textContent = image.credit || "";
    lightboxCounter.textContent = `${plateNumber} / ${totalLabel}`;

    const hasMultiple = currentImages.length > 1;
    previousButton.disabled = !hasMultiple;
    nextButton.disabled = !hasMultiple;

    lightboxFallback.hidden = true;
    lightboxImage.style.display = "block";
    lightboxImage.classList.remove("loaded");
    lightboxLoader.hidden = false;

    lightboxBackdropImage.classList.remove("visible");
    lightboxBackdropImage.style.backgroundImage = `url("${image.url}")`;

    lightboxImage.alt = `${image.title} — ${categoryLabel} photograph from ${image.location}`;
    lightboxImage.src = image.url;

    if (lightboxImage.complete) {
        if (lightboxImage.naturalWidth > 0) {
            lightboxLoader.hidden = true;
            lightboxImage.classList.add("loaded");
            lightboxBackdropImage.classList.add("visible");
        } else {
            lightboxLoader.hidden = true;
            lightboxImage.style.display = "none";
            lightboxFallback.hidden = false;
            lightboxBackdropImage.style.backgroundImage = "";
        }
    }
}

lightboxImage.addEventListener("load", () => {
    lightboxLoader.hidden = true;
    lightboxImage.classList.add("loaded");
    lightboxBackdropImage.classList.add("visible");
});

lightboxImage.addEventListener("error", () => {
    lightboxLoader.hidden = true;
    lightboxImage.style.display = "none";
    lightboxFallback.hidden = false;
    lightboxBackdropImage.classList.remove("visible");
    lightboxBackdropImage.style.backgroundImage = "";
});

function closeLightbox() {
    if (!lightbox.classList.contains("active")) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
    lastFocusedElement = null;
}

function showNextImage() {
    if (currentImages.length <= 1) return;
    currentImageIndex = (currentImageIndex + 1) % currentImages.length;
    updateLightbox();
}

function showPreviousImage() {
    if (currentImages.length <= 1) return;
    currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
    updateLightbox();
}

closeButton.addEventListener("click", closeLightbox);
nextButton.addEventListener("click", showNextImage);
previousButton.addEventListener("click", showPreviousImage);

// Close when clicking outside the image, details & controls
lightbox.addEventListener("click", event => {
    if (
        event.target === lightbox ||
        event.target === lightboxStage ||
        event.target === lightboxContent ||
        event.target === lightboxMedia
    ) {
        closeLightbox();
    }
});

// Touch swipe navigation inside lightbox
lightbox.addEventListener("touchstart", event => {
    if (event.changedTouches.length > 0) {
        touchStartX = event.changedTouches[0].clientX;
    }
}, { passive: true });

lightbox.addEventListener("touchend", event => {
    if (!lightbox.classList.contains("active") || event.changedTouches.length === 0) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 45) {
        if (deltaX < 0) {
            showNextImage();
        } else {
            showPreviousImage();
        }
    }
}, { passive: true });

// Keyboard controls & focus trapping inside lightbox
document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
        return;
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        showNextImage();
        return;
    }

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPreviousImage();
        return;
    }

    if (event.key === "Tab") {
        const focusable = [closeButton, previousButton, nextButton].filter(btn => !btn.disabled);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});


// ========================================
// DARK / LIGHT THEME
// ========================================

function updateThemeButton() {
    const isLightMode = document.body.classList.contains("light-mode");
    themeToggle.textContent = isLightMode ? "☾" : "☀";
    themeToggle.setAttribute("aria-pressed", String(isLightMode));
    themeToggle.setAttribute(
        "aria-label",
        isLightMode ? "Switch to dark charcoal gallery mode" : "Switch to warm ivory gallery mode"
    );
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLightMode = document.body.classList.contains("light-mode");
    saveTheme(isLightMode ? "light" : "dark");
    updateThemeButton();
});

if (loadTheme() === "light") {
    document.body.classList.add("light-mode");
}
updateThemeButton();


// ========================================
// BACK TO TOP BUTTON
// ========================================

function updateBackToTopVisibility() {
    backToTopButton.classList.toggle("visible", window.scrollY > 400);
}

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });

backToTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth"
    });
});


// ========================================
// INITIALIZE APPLICATION
// ========================================

function init() {
    syncFilterButtonStates();
    updateFavoritesBadge();
    updateBackToTopVisibility();
    displayImages();
}

init();
