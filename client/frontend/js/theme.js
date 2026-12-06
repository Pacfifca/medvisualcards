
const lightThemeButton = document.getElementById("light-theme");
const darkThemeButton = document.getElementById("dark-theme");

const sunIcon = document.getElementById("sun-icon");
const moonIcon = document.getElementById("moon-icon");
const documentIcon = document.getElementById("document-icon");

const themeIcons = {
    light: {
        sun: "./materials/SUN_ICON.svg",
        moon: "./materials/MOON_ICON.svg",
        document: "./materials/DOCUMENT_ICONS.svg"
    },

    dark: {
        sun: "./materials/SUN_ICON_WHITE.svg",
        moon: "./materials/MOON_ICON_WHITE.svg",
        document: "./materials/DOCUMENT_ICONS_WHITE.svg"
    }
};

function setTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    sunIcon.src = themeIcons[theme].sun;
    moonIcon.src = themeIcons[theme].moon;
    documentIcon.src = themeIcons[theme].document;

    localStorage.setItem("theme", theme);
}
lightThemeButton.addEventListener("click", function() {
    setTheme("light");
});
darkThemeButton.addEventListener("click", function() {
    setTheme("dark");
});
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark" || savedTheme === "light") {
    setTheme(savedTheme);
} else {
    setTheme("light");
}