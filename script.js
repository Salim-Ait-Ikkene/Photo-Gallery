
// Function for mouse and keyboard entering
function sourisEntre(element) {

    console.log("Element focused or mouse entered");

    element.style.border = "3px solid blue";
}


// Function for mouse and keyboard leaving
function sourisSort(element) {

    console.log("Element blurred or mouse left");

    element.style.border = "none";
}


// Function called when page loads
function ajouterTabindex() {

    console.log("Page loaded successfully");

    // Select all figures
    var figures = document.querySelectorAll("figure");

    // Loop through all figures
    for (var i = 0; i < figures.length; i++) {

        // Add tabindex attribute
        figures[i].setAttribute("tabindex", "0");

    }
}


// Event on page load
window.onload = ajouterTabindex;
