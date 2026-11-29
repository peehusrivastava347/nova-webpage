// Dark mode button

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }

});


// Explore button

const exploreBtn = document.getElementById("exploreBtn");
const message = document.getElementById("message");

exploreBtn.addEventListener("click", function() {

    message.textContent = "Welcome! Let's start exploring ✨";

});


// Dynamic greeting

const hour = new Date().getHours();

if (hour < 12) {
    console.log("Good Morning!");
} else if (hour < 18) {
    console.log("Good Afternoon!");
} else {
    console.log("Good Evening!");
}