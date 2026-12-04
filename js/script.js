
/* =========================================
   1. START THE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Get all property information
    const properties = window.CAMPNEST_PROPERTIES || [];


    /* =========================================
       2. MOBILE NAVIGATION MENU
    ========================================= */

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (menuButton && nav) {

        menuButton.addEventListener("click", function () {

            nav.classList.toggle("open");

            if (nav.classList.contains("open")) {
                menuButton.textContent = "✕";
                menuButton.setAttribute("aria-expanded", "true");
            } else {
                menuButton.textContent = "☰";
                menuButton.setAttribute("aria-expanded", "false");
            }

        });

    }


    /* =========================================
       3. HELPER FUNCTIONS
       These functions are reused throughout
       the website.
    ========================================= */

    // Format property prices
    function formatPrice(price) {

        return "NLe " + Number(price).toLocaleString("en-US");

    }


    // Get property image
    function getImage(imageName) {

        return "images/" + imageName;

    }


    // Create a property card
    function createPropertyCard(property) {

        return `
            <article class="property-card">

                <a class="property-card-image"
                   href="property.html?id=${encodeURIComponent(property.id)}">

                    <img
                        src="${getImage(property.images[0], 700)}"
                        alt="${property.name} accommodation"
                        loading="lazy">

                    <span class="photo-label">
                        ${property.area}
                    </span>

                </a>


                <div class="property-info">

                    <p class="eyebrow">
                        ${property.type}
                    </p>

                    <h3>
                        <a href="property.html?id=${encodeURIComponent(property.id)}">
                            ${property.name}
                        </a>
                    </h3>

                    <p class="card-location">
                        ⌖ ${property.location}
                    </p>


                    <div class="card-bottom">

                        <strong>
                            ${formatPrice(property.price)}
                        </strong>

                        <a class="book-link"
                           href="contact.html?property=${encodeURIComponent(property.id)}">
                            Book
                        </a>

                    </div>


                    <a class="details-link"
                       href="property.html?id=${encodeURIComponent(property.id)}">

                        View property details →

                    </a>

                </div>

            </article>
        `;

    }


    // Search property names, locations and areas
    function searchProperties(searchText) {

        const search = searchText.toLowerCase();

        return properties.filter(function (property) {

            const information =
                property.name + " " +
                property.location + " " +
                property.area + " " +
                property.type;

            return information.toLowerCase().includes(search);

        });

    }



    /* =========================================
       4. HOME PAGE
       Display popular accommodation and search
    ========================================= */

    const homeGrid = document.getElementById("homePropertyGrid");

    if (homeGrid) {

        const resultsTitle = document.getElementById("homeResultsTitle");
        const searchForm = document.getElementById("homeSearch");
        const locationInput = document.getElementById("homeLocation");
        const universitySelect = document.getElementById("universitySelect");
        const feedback = document.getElementById("homeSearchFeedback");


        // Display properties on the home page
        function displayHomeProperties(items, title) {

            if (items.length > 0) {

                homeGrid.innerHTML = items.map(createPropertyCard).join("");

            } else {

                homeGrid.innerHTML = `
                    <p class="empty-state">
                        No matching properties found.
                        Try another location or property name.
                    </p>
                `;

            }

            if (resultsTitle) {
                resultsTitle.textContent = title;
            }

        }


        // Show the first four properties
        displayHomeProperties(
            properties.slice(0, 4),
            "Popular Accommodations"
        );


        // Search when the visitor clicks the button
        if (searchForm && locationInput) {

            searchForm.addEventListener("submit", function (event) {

                event.preventDefault();

                const searchText = locationInput.value.trim();
                const university = universitySelect
                    ? universitySelect.value
                    : "";

                const results = searchProperties(searchText);

                displayHomeProperties(
                    results,
                    searchText
                        ? "Results for " + searchText
                        : "Accommodation options"
                );


                // Show search results count
                if (feedback) {

                    feedback.textContent =
                        results.length + " matching " +
                        (results.length === 1 ? "property" : "properties") +
                        (university ? " for " + university : "");

                }


                // Scroll down to results
                const resultsSection = document.getElementById("homeResults");

                if (resultsSection) {

                    resultsSection.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            });


            // Show location suggestions while typing
            locationInput.addEventListener("input", function () {

                const searchText = locationInput.value.trim().toLowerCase();

                const suggestions = properties.filter(function (property) {

                    const information =
                        property.name + " " +
                        property.location + " " +
                        property.area;

                    return searchText &&
                        information.toLowerCase().includes(searchText);

                }).slice(0, 4);


                if (feedback) {

                    if (suggestions.length > 0) {

                        feedback.textContent = "Suggestions: " +
                            suggestions.map(function (property) {
                                return property.name + " — " + property.area;
                            }).join(" · ");

                    } else {

                        feedback.textContent = "";

                    }

                }

            });

        }

    }



    /* =========================================
       5. FIND ACCOMMODATION PAGE
       Search and filter properties
    ========================================= */

    const listingGrid = document.getElementById("listingGrid");

    if (listingGrid) {

        const searchInput = document.getElementById("listingSearch");
        const areaFilter = document.getElementById("areaFilter");
        const listingCount = document.getElementById("listingCount");
        const emptyMessage = document.getElementById("listingEmpty");


        // Display matching properties
        function displayListings() {

            const searchText = searchInput
                ? searchInput.value.trim()
                : "";

            const selectedArea = areaFilter
                ? areaFilter.value.toLowerCase()
                : "";


            let results = searchProperties(searchText);


            // Filter by area
            if (selectedArea) {

                results = results.filter(function (property) {

                    return property.area.toLowerCase() === selectedArea;

                });

            }


            // Display property cards
            listingGrid.innerHTML = results
                .map(createPropertyCard)
                .join("");


            // Display number of results
            if (listingCount) {

                listingCount.textContent =
                    results.length + " " +
                    (results.length === 1 ? "property" : "properties");

            }


            // Show or hide empty message
            if (emptyMessage) {

                emptyMessage.hidden = results.length !== 0;

            }

        }


        // Listen for search changes
        if (searchInput) {

            searchInput.addEventListener("input", displayListings);

        }


        // Listen for area changes
        if (areaFilter) {

            areaFilter.addEventListener("change", displayListings);

        }


        // Show all properties initially
        displayListings();

    }



    /* =========================================
       6. PROPERTY DETAILS PAGE
       Display property information and pictures
    ========================================= */

    const detailPage = document.getElementById("propertyDetail");

    if (detailPage) {

        // Get property ID from the URL
        const url = new URLSearchParams(window.location.search);
        const propertyID = url.get("id");


        // Find the selected property
        const property = properties.find(function (item) {

            return item.id === propertyID;

        });


        // Check if property exists
        if (!property) {

            detailPage.innerHTML = `
                <div class="not-found">

                    <h1>Property not found</h1>

                    <p>
                        Choose a property from the accommodation page.
                    </p>

                    <a class="button button-dark" href="accommodation.html">
                        Browse accommodation
                    </a>

                </div>
            `;

        } else {


            // Display property information
            detailPage.innerHTML = `

                <a class="back-link" href="accommodation.html">
                    ← Back to all accommodation
                </a>


                <section class="detail-heading">

                    <div>

                        <p class="eyebrow">
                            ${property.type}
                        </p>

                        <h1>
                            ${property.name}
                        </h1>

                        <p class="detail-location">
                            ⌖ ${property.location}
                        </p>

                    </div>


                    <div class="detail-price">

                        <span>Listed price</span>

                        <strong>
                            ${formatPrice(property.price)}
                        </strong>

                        <small>
                            Confirm current price with the property contact.
                        </small>

                    </div>

                </section>


                <section class="gallery-main">

                    <img
                        id="mainPropertyImage"
                        src="${getImage(property.images[0], 1500)}"
                        alt="${property.name} main view">

                </section>


                <div class="gallery-thumbs">

                    ${property.images.map(function (image, index) {

                        return `

                            <button
                                type="button"
                                class="gallery-thumb ${index === 0 ? "selected" : ""}"
                                data-image="${getImage(image, 1200)}"
                                aria-label="View property photo ${index + 1}">

                                <img
                                    src="${getImage(image, 350)}"
                                    alt="${property.name} photo ${index + 1}">

                            </button>

                        `;

                    }).join("")}

                </div>


                <section class="detail-columns">

                    <div class="detail-description">

                        <p class="eyebrow">
                            ABOUT THIS PROPERTY
                        </p>

                        <h2>What you need to know</h2>

                        <p>
                            ${property.description}
                        </p>


                        <h3>Property features</h3>

                        <ul class="feature-list">

                            ${property.features.map(function (feature) {

                                return `<li>${feature}</li>`;

                            }).join("")}

                        </ul>

                    </div>


                    <aside class="property-facts">

                        <h3>Property overview</h3>

                        <p>
                            <span>Area</span>
                            <b>${property.area}</b>
                        </p>

                        <p>
                            <span>Accommodation</span>
                            <b>${property.type}</b>
                        </p>

                        <p>
                            <span>Bedrooms</span>
                            <b>${property.bedrooms}</b>
                        </p>

                        <p>
                            <span>Bathrooms</span>
                            <b>${property.bathrooms}</b>
                        </p>


                        <a class="button button-dark full-button"
                           href="contact.html?property=${encodeURIComponent(property.id)}">

                            Book / Enquire

                        </a>


                        <small>
                            Booking is an enquiry only.
                            Confirm availability, price and terms before paying.
                        </small>

                    </aside>

                </section>

            `;


            // Change the main picture when a thumbnail is clicked
            const thumbnails = detailPage.querySelectorAll(".gallery-thumb");
            const mainImage = document.getElementById("mainPropertyImage");


            thumbnails.forEach(function (button) {

                button.addEventListener("click", function () {

                    mainImage.src = button.dataset.image;


                    // Remove selected border from all pictures
                    thumbnails.forEach(function (item) {

                        item.classList.remove("selected");

                    });


                    // Highlight the selected picture
                    button.classList.add("selected");

                });

            });

        }

    }



    /* =========================================
       7. BOOKING INFORMATION
       Show selected property on Contact page
    ========================================= */

    const bookingSummary = document.getElementById("bookingSummary");

    if (bookingSummary) {

        const url = new URLSearchParams(window.location.search);
        const propertyID = url.get("property");


        // Find the property selected by the visitor
        const property = properties.find(function (item) {

            return item.id === propertyID;

        });


        if (property) {

            // Show booking information
            bookingSummary.hidden = false;

            bookingSummary.innerHTML = `

                <p class="eyebrow">
                    YOUR SELECTED ACCOMMODATION
                </p>

                <h2>${property.name}</h2>

                <p class="booking-price">
                    ${formatPrice(property.price)}
                </p>

                <p>
                    <b>Location:</b> ${property.location}
                </p>

                <p>
                    <b>Area:</b> ${property.area}
                </p>

                <a class="text-link"
                   href="property.html?id=${encodeURIComponent(property.id)}">

                    View property details →

                </a>

            `;


            // Put the property name in the contact form
            const propertyInput = document.getElementById("contactProperty");

            if (propertyInput) {

                propertyInput.value = property.name;

            }


            // Prepare a message for the visitor
            const messageInput = document.getElementById("contactMessage");

            if (messageInput) {

                messageInput.value =
                    "Hello CampNest, I am interested in booking/enquiring about " +
                    property.name + " at " + property.location +
                    ". Please share more details about availability and the booking process.";

            }

        }

    }



    /* =========================================
       8. CONTACT FORM
       Check the visitor's information
    ========================================= */

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const feedback = document.getElementById("formFeedback");
            const visitorName = contactForm.elements.name.value.trim();

            try {

                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: { "Accept": "application/json" }
                });

                if (response.ok) {
                    contactForm.reset();
                    window.location.href =
                        "thank-you.html?name=" + encodeURIComponent(visitorName);
                } else {
                    feedback.textContent =
                        "Sorry, something went wrong. Please try again.";
                }

            } catch (error) {

                feedback.textContent =
                    "Network error. Please check your connection and try again.";

            }

        });

    }


});
