document.addEventListener("DOMContentLoaded", () => {

    function create_popup(text) {
        const popup = document.getElementById("popup")
        const popupText = document.getElementById("popup-text")
        popupText.textContent = text
        add_animation("popup", "popup-in", 0.35, 0.5)
        add_animation("popup-content", "popup-fall", 0.35, 0.5)
    }

    function add_animation(elementID, animationName, length, delay) {
        document.getElementById(elementID).style.animation = `${animationName} ${length}s ${delay}s forwards`;
    }

    function remove_animation(elementID) {
        document.getElementById(elementID).style.animation = "";
    }



    // create_popup("digifox.space is currently undergoing maintainence. Come back soon!")
})