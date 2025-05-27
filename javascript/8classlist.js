//connect with index7 html file
const box = document.getElementById("myBox");

// Add a class
function addClass() {
    box.classList.add("highlight");
}

// Remove a class
function removeClass() {
    box.classList.remove("highlight");
}

// Toggle a class (adds if not present, removes if present)
function toggleClass() {
    box.classList.toggle("dark-mode");
}

// Check if a class exists
function checkClass() {
    if (box.classList.contains("highlight")) {
        alert("Highlight class is present!");
    } else {
        alert("Highlight class is not present.");
    }
}

// Replace an existing class
function replaceClass() {
    box.classList.replace("highlight", "rounded");
}