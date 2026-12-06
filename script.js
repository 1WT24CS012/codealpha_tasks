// IMAGE COLLECTION
const images = [
    {
        title: "Whispers of Nature",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900"
    },
    {
        title: "Into the Mountains",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900"
    },
    {
        title: "Ocean Dreams",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900"
    },
    {
        title: "Modern Architecture",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
    },
    {
        title: "Urban Geometry",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900"
    },
    {
        title: "City Lines",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900"
    },
    {
        title: "Little Green Things",
        category: "Lifestyle",
        url: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=900"
    },
    {
        title: "A Quiet Afternoon",
        category: "Lifestyle",
        url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
    },
    {
        title: "Simple Living",
        category: "Lifestyle",
        url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900"
    }
];

// ELEMENTS
const gallery = document.getElementById("gallery-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const imageCount = document.getElementById("image-count");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCategory = document.getElementById("lightbox-category");

const closeBtn = document.getElementById("close-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentImages = [...images];
let currentIndex = 0;
let lastFocusedElement = null;

// DISPLAY IMAGES
function displayImages(category = "All") {

    const filteredImages = category === "All"
        ? images
        : images.filter(image => image.category === category);

    currentImages = filteredImages;

    imageCount.textContent = filteredImages.length+ "photographs";

    gallery.innerHTML = "";

    filteredImages.forEach((image, index) => {

        const card = document.createElement("article");

        card.className = "gallery-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", 'View ${image.title}');

        card.innerHTML = `
            <img src="${image.url}"
                 alt="${image.title}"
                 loading="lazy">

            <div class="card-info">
                <h3>${image.title}</h3>
                <p>${image.category}</p>
            </div>
        `;

        card.addEventListener("click", () => {
            openLightbox(index);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(index);
            }
        });

        gallery.appendChild(card);
    });
}

// OPEN LIGHTBOX
function openLightbox(index) {

    currentIndex = index;
    lastFocusedElement = document.activeElement;

    updateLightbox();

    lightbox.classList.add("show");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    closeBtn.focus();
}

// UPDATE LIGHTBOX
function updateLightbox() {

    const image = currentImages[currentIndex];

    lightboxImg.src = image.url;
    lightboxImg.alt = image.title;

    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category;
}

// CLOSE LIGHTBOX
function closeLightbox() {

    lightbox.classList.remove("show");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

// NEXT IMAGE
function showNextImage() {

    currentIndex =
        (currentIndex + 1) % currentImages.length;

    updateLightbox();
}

// PREVIOUS IMAGE
function showPreviousImage() {

    currentIndex =
        (currentIndex - 1 + currentImages.length)
        % currentImages.length;

    updateLightbox();
}

// FILTER BUTTONS
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        displayImages(button.dataset.filter);
    });
});

// BUTTON EVENTS
closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", showNextImage);
prevBtn.addEventListener("click", showPreviousImage);

// CLOSE WHEN CLICKING OUTSIDE IMAGE
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }
});

// KEYBOARD NAVIGATION
document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }
    else if (event.key === "ArrowRight") {
        showNextImage();
    }
    else if (event.key === "ArrowLeft") {
        showPreviousImage();
    }
});

// INITIALIZE GALLERY
displayImages();