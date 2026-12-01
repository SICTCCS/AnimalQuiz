




// Legacy animal menu: each entry contains the button ID, title and Scratch ID.
const animalGames = [
    ["cat", "Cat", "958208184"],
    ["cow", "Cow", "885605066"],
    ["dog", "Dog", "956478923"],
    ["directionalDog", "Directional Dog", "1376949089"],
    ["goat", "Goat", "958088760"],
    ["externalHorse", "External Horse", "958052578"],
    ["directionalHorse", "Directional Horse", "1379912909"],
    ["pig", "Pig", "958201981"],
    ["bird", "Bird", "1376020919"],
    ["sheep", "Sheep", "957935575"],
    ["tooth", "Tooth", "1369683004"],
    ["dogtooth", "Dog Tooth", "1379923573"],
    ["haircellOne", "Hair Cell One", "1381450760"],
    ["cellLayers", "Cell Layers", "1382628131"],
    ["cellLayersTwo", "Cell Layers Part 2", "1382631206"],
    ["cellDetail", "Cell Detail", "1382647716"],
    ["haircellTwo", "Hair Cell Two", "1383863532"],
    ["externalDogTeeth", "Dog Teeth", "1384689827"],
    ["externalDogSkeleton", "Dog Skeleton", "1385057370"],
    ["boneAnatomy", "Bone Anatomy", "1386722833"],
    ["boneAnatomyDetail", "Bone Anatomy Detail", "1387143822"],
    ["bonegram", "Bonegram", "1388379826"],
    ["muscle", "Muscle", "1384672497"],
    ["tissueOne", "Tissue One", "1384680661"],
    ["tissueTwo", "Tissue Two", "1384683004"],
    ["tissueThree", "Tissue Three", "1384684282"],
    ["dogMuscle", "Dog Muscle", "1388762574"]
];

function attachAnimalHandlers() {
    const frame = document.querySelector("iframe");
    const title = document.getElementById("title");
    if (!frame || !title) return;

    // One loop replaces 27 nearly identical click handlers.
    for (const game of animalGames) {
        const button = document.getElementById(game[0]);
        if (button) {
            button.onclick = function() {
                frame.src = "https://scratch.mit.edu/projects/" + game[2] + "/embed";
                title.textContent = game[1];
            };
        }
    }
}

function closeDropdown(dropdown) {
    dropdown.querySelector(".select").classList.remove("select-clicked");
    dropdown.querySelector(".caret").classList.remove("caret-rotate");
    dropdown.querySelector(".menu").classList.remove("menu-open");
}

function attachDropdownHandlers() {
    const dropdowns = document.querySelectorAll(".dropdown");
    for (const dropdown of dropdowns) {
        const select = dropdown.querySelector(".select");
        const caret = dropdown.querySelector(".caret");
        const menu = dropdown.querySelector(".menu");
        const options = menu.querySelectorAll("li");

        // Only one dropdown should be open at a time.
        select.onclick = function() {
            for (const other of dropdowns) {
                if (other !== dropdown) closeDropdown(other);
            }
            select.classList.toggle("select-clicked");
            caret.classList.toggle("caret-rotate");
            menu.classList.toggle("menu-open");
        };
        for (const option of options) {
            option.onclick = function() {
                closeDropdown(dropdown);
                for (const other of options) other.classList.remove("active");
                option.classList.add("active");
            };
        }
    }
}

function initializeMenu() {
    attachAnimalHandlers();
    attachDropdownHandlers();
}

// Initialize both on a direct page load and after a Barba transition.
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeMenu);
} else {
    initializeMenu();
}

// Keep the original curtain animation on legacy pages only.
if (typeof barba !== "undefined" && typeof gsap !== "undefined") {
    barba.init({
        prevent: function({ href }) {
            return /(?:quizLibrary|gamePlayer)\.html(?:[?#]|$)/i.test(href);
        },
        transitions: [{
            name: "curtain-transition",
            async leave() {
                await gsap.to(".transition-curtain", {
                    xPercent: 100, duration: 0.6, ease: "power2.inOut"
                });
                document.documentElement.classList.add("is-transitioning");
            },
            async enter() {
                await gsap.to(".transition-curtain", {
                    xPercent: 200, duration: 0.6, ease: "power2.inOut"
                });
                gsap.set(".transition-curtain", { xPercent: 0 });
                initializeMenu();
                document.documentElement.classList.remove("is-transitioning");
            }
        }]
    });
}




