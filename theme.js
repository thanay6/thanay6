const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Load saved theme
let currentTheme = localStorage.getItem("theme") || "dark";

// Apply saved theme
document.body.setAttribute("data-theme", currentTheme);

updateThemeIcon();

// Toggle theme
themeToggle.addEventListener("click", () => {

    currentTheme = currentTheme === "dark" ? "light" : "dark";

    document.body.setAttribute("data-theme", currentTheme);

    localStorage.setItem("theme", currentTheme);

    updateThemeIcon();
});

// Update PNG based on theme
function updateThemeIcon() {

    if (currentTheme === "dark") {
        themeIcon.src = "sun.png";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeIcon.src = "moon.png";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
    updateSocialIcons();
}

function updateSocialIcons() {

    const socialIcons = document.querySelectorAll("[data-icon]");

    socialIcons.forEach((icon) => {

        if (currentTheme === "dark") {
            icon.src = icon.dataset.dark;
        } else {
            icon.src = icon.dataset.light;
        }

    });
}
