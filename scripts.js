document.getElementById("year").innerHTML = new Date().getFullYear();


// I used codex to help me build this filtering function and explain the syntax to me.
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