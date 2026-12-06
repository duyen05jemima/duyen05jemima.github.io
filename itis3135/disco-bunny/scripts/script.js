/* ========================================
   Disco Bunny Burrow Beats
   Shared Components and Interactive Features
   ======================================== */

/* Load the shared HTML component named in an element's data-include attribute. */
async function loadComponent(elementId) {
    const element = document.getElementById(elementId);

    if (!element) {
        return;
    }

    const filePath = element.dataset.include;

    try {
        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error("Could not load " + filePath);
        }

        const componentHTML = await response.text();
        element.innerHTML = componentHTML;

    } catch (error) {
        console.error("Error loading component:", error);
        element.textContent = "Website component could not be loaded.";
    }
}

/* ========================================
   Dynamic Feature 1: Product Category Filter
   Allows visitors to display selected product categories.
   ======================================== */

function setupProductFilter() {
    const filterButtons = document.querySelectorAll(".filter-button");
    const productCategories = document.querySelectorAll(".product-category");
    const filterStatus = document.getElementById("filter-status");

    /* Stop if the current page does not contain product filter elements. */
    if (filterButtons.length === 0 || productCategories.length === 0) {
        return;
    }

    /* Add a click event to each product filter button. */
    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedFilter = button.dataset.filter;
            let visibleCount = 0;

            /* Show matching categories and hide the others. */
            productCategories.forEach(function (category) {
                const categoryName = category.dataset.category;

                if (selectedFilter === "all" ||
                    selectedFilter === categoryName) {
                    category.hidden = false;
                    visibleCount++;
                } else {
                    category.hidden = true;
                }
            });

            /* Update the selected filter button for accessibility and styling. */
            filterButtons.forEach(function (filterButton) {
                const isSelected = filterButton === button;

                filterButton.setAttribute("aria-pressed", String(isSelected));
            });

            /* Announce the number of categories currently displayed. */
            if (filterStatus) {
                if (selectedFilter === "all") {
                    filterStatus.textContent =
                        "Showing all " + visibleCount +
                        " product categories.";
                } else {
                    filterStatus.textContent =
                        "Showing " + visibleCount +
                        " matching product category.";
                }
            }
        });
    });
}

/* ========================================
   Dynamic Feature 2: FAQ Accordion
   Allows visitors to expand and collapse answers.
   ======================================== */

function setupFAQ() {
    const faqQuestions = document.querySelectorAll(".faq-question");

    /* Add a click event to each FAQ question button. */
    faqQuestions.forEach(function (question) {
        question.addEventListener("click", function () {

            /* Find the answer directly following the question heading. */
            const answer = question.parentElement.nextElementSibling;

            if (!answer) {
                return;
            }

            /* Check whether the answer is currently expanded. */
            const isExpanded =
                question.getAttribute("aria-expanded") === "true";

            /* Update the expanded state and show or hide the answer. */
            question.setAttribute("aria-expanded", String(!isExpanded));
            answer.hidden = isExpanded;
        });
    });
}

/* ========================================
   Dynamic Feature 3: Homepage Image Slideshow
   Allows visitors to move between bunny images.
   ======================================== */

function setupSlideshow() {
    const slideshowImage = document.getElementById("slideshow-image");
    const slideshowCaption = document.getElementById("slideshow-caption");
    const previousButton = document.getElementById("previous-slide");
    const nextButton = document.getElementById("next-slide");

    /* Stop if the current page does not contain slideshow elements. */
    if (!slideshowImage || !slideshowCaption ||
        !previousButton || !nextButton) {
        return;
    }

    /* Store the slideshow images, alternative text, and captions. */
    const slides = [
        {
            image: "images/bunny-play.jpg",
            alt: "Rabbit playing in a colorful enrichment area",
            caption: "Playtime adventures at Disco Bunny Burrow Beats."
        },
        {
            image: "images/bunny-products.jpg",
            alt: "Rabbit enrichment toys and accessories",
            caption: "Discover fun enrichment products for your bunny."
        },
        {
            image: "images/bunny-happy.jpg",
            alt: "Rabbit exploring colorful enrichment toys",
            caption: "Encouraging curiosity, exploration, and happy hops."
        },
        {
            image: "images/bunny-adventure.jpg",
            alt: "Rabbit exploring an enrichment activity",
            caption: "Every new activity can become a bunny adventure."
        }
    ];

    let currentSlide = 0;

    /* Display the selected image and update its caption and alternative text. */
    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;

        slideshowImage.src = slides[currentSlide].image;
        slideshowImage.alt = slides[currentSlide].alt;
        slideshowCaption.textContent = slides[currentSlide].caption;
    }

    /* Display the previous image when the previous button is clicked. */
    previousButton.addEventListener("click", function () {
        showSlide(currentSlide - 1);
    });

    /* Display the next image when the next button is clicked. */
    nextButton.addEventListener("click", function () {
        showSlide(currentSlide + 1);
    });
}

/* ========================================
   Initialize the shared components and features.
   ======================================== */

document.addEventListener("DOMContentLoaded", async function () {

    /* Load the shared header and footer before activating page features. */
    await Promise.all([
        loadComponent("site-header"),
        loadComponent("site-footer")
    ]);

    /* Activate interactive features when their page elements exist. */
    setupProductFilter();
    setupFAQ();
    setupSlideshow();
});