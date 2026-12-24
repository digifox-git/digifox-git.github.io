document.addEventListener("DOMContentLoaded", () => {

    let currentPage = ""
    let iFrame = document.getElementById("content-iframe")

    let sidebarButtons = document.querySelectorAll(".sidebar-button") 
    sidebarButtons.forEach(button => {
        button.addEventListener("click", () => {
            let page = button.id
            let text = button.querySelector(".sidebar-button-text")
            if (currentPage != page) {
                switch_pages(page)
                set_title(text.innerHTML)
            }
        })
    })

    let settingsButton = document.getElementById("settings")
    settingsButton.addEventListener("click", () => {
        create_popup("You have pressed the settings button.", "confirm", "I Understand", close_popup)
    })

    // FUNCTIONS //

    function create_popup(text, buttonType, optionAName="A", optionACallback, optionBName="B", optionBCallback) {
        console.log("Creating a popup!")
        const popup = document.getElementById("popup")

        const popupText = document.getElementById("popup-text")
        const popupConfirm = document.getElementById("popup-confirm")
        const popupOptions = document.getElementById("popup-options")

        popupConfirm.style.display = "none"
        popupOptions.style.display = "none"

        popupText.textContent = text

        switch (buttonType) {
            case "none":
                popupText.style.top = "9vh";
            break
            case "confirm":
                popupConfirm.style.display = "flex"
                popupConfirm.querySelector(".popup-button-text").innerText = optionAName
                // Creates single-use event listener that runs a desired function
                popupConfirm.addEventListener("click", () => {
                    return optionACallback()
                }, {once: true});
            break
            case "options":
                popupOptions.style.display = "flex"
            break
        }

        add_animation("popup", "popup-in", 0.45, 0, "ease")
        add_animation("popup-content", "popup-fall", 0.45, 0, "ease")
    }

    function close_popup() {
        add_animation("popup", "popup-out", 0.45, 0, "ease")
        add_animation("popup-content", "popup-rise", 0.45, 0, "ease")
    }

    function add_animation(elementID, animationName, length, delay, easing) {
        document.getElementById(elementID).style.animation = `${animationName} ${length}s ${delay}s ${easing} forwards`;
    }

    function remove_animation(elementID) {
        element = document.getElementById(elementID)
        element.style.animation = "";
        document.offsetHeight
    }

    function set_title(name) {
        let topbar = document.getElementById("topbar")
        let title = document.getElementById("topbar-name")

        let fadingTitle = document.createElement("p")
        fadingTitle.id = "topbar-fading-name"
        fadingTitle.innerText = title.innerText
        topbar.appendChild(fadingTitle)
        fadingTitle.addEventListener("animationend", () => {
            fadingTitle.remove()
        })

        title.classList.remove("animation-title-slide-in")
        title.offsetWidth;
        title.classList.add("animation-title-slide-in")
        title.innerText = name
    }

    function switch_pages(name) {
        add_animation("content-iframe", "fade-out", 0.15, 0, "ease")
        console.log(`Switching to ${name} page`)
        iFrame.addEventListener("animationend", () => {
            iFrame.src = `./pages/${name}`
            currentPage = name
        }, {once: true})
        iFrame.addEventListener("load", () => {
            add_animation("content-iframe", "fade-in", 0.25, 0, "ease")
        }, {once: true})
    }

    // ---------- //

    switch_pages("home")
})