// reused from client-deliverable #3, updates footer year 
document.getElementById("year").innerHTML = new Date().getFullYear();

// makes catalogue cards clickable and link to their subpage
document.querySelector("#card-1").addEventListener("click", function(event) {
    window.location.href = "subpage-card1.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-2").addEventListener("click", function(event) {
    window.location.href = "subpage-card2.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-3").addEventListener("click", function(event) {
    window.location.href = "subpage-card3.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-4").addEventListener("click", function(event) {
    window.location.href = "subpage-card4.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-5").addEventListener("click", function(event) {
    window.location.href = "subpage-card5.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-6").addEventListener("click", function(event) {
    window.location.href = "subpage-card6.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-7").addEventListener("click", function(event) {
    window.location.href = "subpage-card7.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-8").addEventListener("click", function(event) {
    window.location.href = "subpage-card8.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-9").addEventListener("click", function(event) {
    window.location.href = "subpage-card9.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-10").addEventListener("click", function(event) {
    window.location.href = "subpage-card10.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

// This funtion is to fill in the horizontal scrolling progress bar; I did ask codex for help to debug this function
const progressBar = document.querySelector("#progressBar");
const gallery = document.querySelector(".catalogue-gallery");

gallery.addEventListener("scroll", () => {
    const scrollLeft = gallery.scrollLeft;
    const maxScroll = gallery.scrollWidth - gallery.clientWidth;

    const scrollPercentage = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;

    progressBar.style.width = `${scrollPercentage}%`;
});

// I used codex to help me build this filtering function and explain the syntax to me. This function is complex and I had to debug it with help. I also used codex to help me build the updateTimeline function which reorganizes the timeline headings based on the filtered gallery cards.
document.addEventListener("DOMContentLoaded", function() {
    const filterMenu = document.querySelector("#catalogue-filter");

    const checkboxes = filterMenu.querySelectorAll(
        "input[type='checkbox']"
    );

    const galleryCards = document.querySelectorAll(
        ".catalogue-gallery .gallery-card"
    );

    function filterCatalogue() {
        const selectedCenturies = Array.from(filterMenu.querySelectorAll("input[name='century']:checked")).map(checkbox => checkbox.value);

        const selectedCountries = Array.from(filterMenu.querySelectorAll("input[name='country']:checked")).map(checkbox => checkbox.value);

        galleryCards.forEach(function(card) {
            const century = card.dataset.century;
            const country = card.dataset.country;

            const matchesCentury = selectedCenturies.length === 0 || selectedCenturies.includes(century);

            const matchesCountry = selectedCountries.length === 0 || selectedCountries.includes(country);

            if (matchesCentury && matchesCountry) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
        
        updateTimeline();
    }

    function updateTimeline() {
        let startColumn = 1;

        timelineHeadings.forEach(function(heading) {
            const visibleCards = Array.from(galleryCards).filter(function(card) {
                return heading.classList.contains(card.dataset.era) && card.style.display !== "none";
            });

            if (visibleCards.length === 0) {
                heading.style.display = "none";
            } else {
                heading.style.display = "flex";
                heading.style.gridColumn = `${startColumn} / span ${visibleCards.length}`;

                visibleCards.forEach(function(card, index) {
                    card.style.gridColumn = startColumn + index;
                    card.style.gridRow = "2";
                });

                startColumn += visibleCards.length;
            }
        });
    }

    checkboxes.forEach(function(checkbox) {
        checkbox.addEventListener("change", filterCatalogue);
    });

    filterCatalogue();

});