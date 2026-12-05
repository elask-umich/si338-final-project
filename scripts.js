// reused from client-deliverable #3, updates footer year 
document.getElementById("year").innerHTML = new Date().getFullYear();

// makes catalogue cards clickable and link to their subpage
document.querySelector("#card-1").addEventListener("click", function(event) {
    window.location.href = "./subpage-card1.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-2").addEventListener("click", function(event) {
    window.location.href = "/subpage-card2.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-3").addEventListener("click", function(event) {
    window.location.href = "/subpage-card3.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-4").addEventListener("click", function(event) {
    window.location.href = "/subpage-card4.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-5").addEventListener("click", function(event) {
    window.location.href = "/subpage-card5.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-6").addEventListener("click", function(event) {
    window.location.href = "/subpage-card7.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-8").addEventListener("click", function(event) {
    window.location.href = "/subpage-card8.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-9").addEventListener("click", function(event) {
    window.location.href = "/subpage-card9.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

document.querySelector("#card-10").addEventListener("click", function(event) {
    window.location.href = "/subpage-card10.html";

    console.log("Clicked on gallery card with link:", this.dataset.link);
});

// I used codex to help me build this filtering function and explain the syntax to me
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
    }

    checkboxes.forEach(function(checkbox) {
        checkbox.addEventListener("change", filterCatalogue);
    });

    filterCatalogue();

});