import { set_attribute, set_div_display, set_identifier, toggle_block, refresh_cells, refresh_words, select_cell, build_table } from "./main.js"

// Duplicate idenfitiers on the same direction causes issues when exporting
// Too many hints cause bad formatting. Maybe make every hint an independent div? So
    // hints in either down or across can keep going onto a second page without bringing
    // the whole category down, too.
// Also, make down/across categories proper column again.

async function build_crossword(tableSize) {
    let size = tableSize
    let crossword = document.getElementById("crossword")
    let maker = document.getElementById("maker")

    crossword.innerHTML = ""

    // Creating rows and cells
    for (let i = 0; i < size; i++) {
        let row = document.createElement("tr")
        row.classList.add("row")
        row.setAttribute("row", i)
        crossword.appendChild(row)

        // console.log(`Adding row ${i}`)
        for (let j = 0; j < size; j++) {
            let cell = document.createElement("td")
            cell.setAttribute("x", i)
            cell.setAttribute("y", j)
            cell.setAttribute("identifier-left", "")
            cell.setAttribute("identifier-right", "")
            cell.setAttribute("hint-direction-left", "")
            cell.setAttribute("hint-direction-right", "")
            cell.setAttribute("hint-left", "")
            cell.setAttribute("hint-right", "")
            cell.style.height = `${100/size-1}%`
            cell.classList.add("cell")
            cell.tabIndex = 0

            let character = document.createElement("p")
            character.classList.add("character")

            let identifierLeft = document.createElement("p")
            identifierLeft.classList.add("identifier-left")
            let identifierRight = document.createElement("p")
            identifierRight.classList.add("identifier-right")

            cell.appendChild(character)
            cell.appendChild(identifierLeft)
            cell.appendChild(identifierRight)
            row.appendChild(cell)
        }
    }

    let crosswordCells = crossword.querySelectorAll('.cell')
    let makerCells = maker.querySelectorAll('.cell')

    let downJSON = {}
    let acrossJSON = {}

    let missingDirection = false
    crosswordCells.forEach(cell => {


        makerCells.forEach(makerCell => {
            let character = makerCell.querySelector(".character")
            let leftID = makerCell.querySelector(".identifier-left")
            let rightID = makerCell.querySelector(".identifier-right")
            let leftHint = makerCell.getAttribute("hint-left")
            let rightHint = makerCell.getAttribute("hint-right")
            let leftDirection = makerCell.getAttribute("hint-direction-left")
            let rightDirection = makerCell.getAttribute("hint-direction-right")
            if (makerCell.getAttribute("x") == cell.getAttribute("x") && makerCell.getAttribute("y") == cell.getAttribute("y")) {
                if (character.innerHTML != "" || leftID.innerHTML != "" || rightID.innerHTML != "") {
                    cell.classList.add("open")
                    cell.querySelector(".identifier-left").innerHTML = leftID.innerHTML
                    cell.setAttribute("identifier-left", leftID.innerHTML)
                    cell.querySelector(".identifier-right").innerHTML = rightID.innerHTML
                    cell.setAttribute("identifier-right", rightID.innerHTML)

                    cell.setAttribute("hint-direction-left", leftDirection)
                    cell.setAttribute("hint-direction-right", rightDirection)

                    cell.setAttribute("hint-left", leftHint)
                    cell.setAttribute("hint-right", rightHint)
                }
                if (makerCell.classList.contains("block")) {
                    cell.classList.remove("open")
                    cell.classList.add("block")
                }
            }
        })

        if (cell.getAttribute("identifier-left") != "") {
            let identifier = cell.getAttribute("identifier-left")
            let direction = cell.getAttribute("hint-direction-left")

            if (direction == "") missingDirection = true

            let hint = cell.getAttribute("hint-left")
            console.log(`${identifier} ${direction}: ${hint}`)

            if (direction == "Down") {
                downJSON[identifier] = hint
            }
            if (direction == "Across") {
                acrossJSON[identifier] = hint
            }
        }

        if (cell.getAttribute("identifier-right") != "") {
            let identifier = cell.getAttribute("identifier-right")
            let direction = cell.getAttribute("hint-direction-right")

            if (direction == "") missingDirection = true

            let hint = cell.getAttribute("hint-right")
            console.log(`${identifier} ${direction}: ${hint}`)

            if (direction == "Down") {
                downJSON[identifier] = hint
            }
            if (direction == "Across") {
                acrossJSON[identifier] = hint
            }
        }
    })

    if (missingDirection) {
        window.alert("One or more hints are missing directions!")
        return
    }

    console.log(downJSON)
    console.log(acrossJSON)

    let crosswordTitle = document.getElementById("crossword-title")
    let makerTitle = document.getElementById("title")
    crosswordTitle.innerText = makerTitle.value

    let downDiv = document.getElementById("down")
    let downList = document.getElementById("down-hints")
    downList.innerHTML = ""
    let acrossDiv = document.getElementById("across")
    let acrossList = document.getElementById("across-hints")
    acrossList.innerHTML = ""

    let sortedDownJSON = Object.keys(downJSON)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .reduce((sorted, key) => {
            sorted[key] = downJSON[key]
            return sorted
        }, {})
    let sortedAcrossJSON = Object.keys(acrossJSON)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .reduce((sorted, key) => {
            sorted[key] = acrossJSON[key]
            return sorted
        }, {})

    for (let i = 0; i < Object.keys(sortedDownJSON).length; i++) {
        const identifier = Object.keys(sortedDownJSON)[i];
        const hint = sortedDownJSON[identifier]
        downList.innerHTML += `<p>
            <b>${identifier}</b>. ${hint}
        </p>`
    }

    for (let i = 0; i < Object.keys(sortedAcrossJSON).length; i++) {
        const identifier = Object.keys(sortedAcrossJSON)[i];
        const hint = sortedAcrossJSON[identifier]
        acrossList.innerHTML += `<p>
            <b>${identifier}</b>. ${hint}
        </p>`
    }

    if (Object.keys(sortedDownJSON).length == 0) downDiv.style.display = "none"
        else downDiv.style.display = "block"
    if (Object.keys(sortedAcrossJSON).length == 0) acrossDiv.style.display = "none"
        else acrossDiv.style.display = "block"

    window.print()
}

async function build_key(tableSize) {
    let size = tableSize
    let crossword = document.getElementById("crossword")
    let maker = document.getElementById("maker")

    crossword.innerHTML = ""

    // Creating rows and cells
    for (let i = 0; i < size; i++) {
        let row = document.createElement("tr")
        row.classList.add("row")
        row.setAttribute("row", i)
        crossword.appendChild(row)

        // console.log(`Adding row ${i}`)
        for (let j = 0; j < size; j++) {
            let cell = document.createElement("td")
            cell.setAttribute("x", i)
            cell.setAttribute("y", j)
            cell.setAttribute("identifier-left", "")
            cell.setAttribute("identifier-right", "")
            cell.setAttribute("hint-direction-left", "")
            cell.setAttribute("hint-direction-right", "")
            cell.setAttribute("hint-left", "")
            cell.setAttribute("hint-right", "")
            cell.style.height = `${100/size-1}%`
            cell.classList.add("cell")
            cell.tabIndex = 0

            let character = document.createElement("p")
            character.classList.add("character")
            let identifierLeft = document.createElement("p")
            identifierLeft.classList.add("identifier-left")
            let identifierRight = document.createElement("p")
            identifierRight.classList.add("identifier-right")

            cell.appendChild(character)
            cell.appendChild(identifierLeft)
            cell.appendChild(identifierRight)
            row.appendChild(cell)
        }
    }

    let crosswordCells = crossword.querySelectorAll('.cell')
    let makerCells = maker.querySelectorAll('.cell')

    let downJSON = {}
    let acrossJSON = {}

    let missingDirection = false
    crosswordCells.forEach(cell => {


        makerCells.forEach(makerCell => {
            let character = makerCell.querySelector(".character")
            let leftID = makerCell.querySelector(".identifier-left")
            let rightID = makerCell.querySelector(".identifier-right")
            let leftHint = makerCell.getAttribute("hint-left")
            let rightHint = makerCell.getAttribute("hint-right")
            let leftDirection = makerCell.getAttribute("hint-direction-left")
            let rightDirection = makerCell.getAttribute("hint-direction-right")
            if (makerCell.getAttribute("x") == cell.getAttribute("x") && makerCell.getAttribute("y") == cell.getAttribute("y")) {
                if (character.innerHTML != "" || leftID.innerHTML != "" || rightID.innerHTML != "") {
                    cell.classList.add("open")
                    cell.querySelector(".character").innerHTML = character.innerHTML
                    cell.querySelector(".identifier-left").innerHTML = leftID.innerHTML
                    cell.setAttribute("identifier-left", leftID.innerHTML)
                    cell.querySelector(".identifier-right").innerHTML = rightID.innerHTML
                    cell.setAttribute("identifier-right", rightID.innerHTML)

                    cell.setAttribute("hint-direction-left", leftDirection)
                    cell.setAttribute("hint-direction-right", rightDirection)

                    cell.setAttribute("hint-left", leftHint)
                    cell.setAttribute("hint-right", rightHint)
                }
                if (makerCell.classList.contains("block")) {
                    cell.classList.remove("open")
                    cell.classList.add("block")
                }
            }
        })

        if (cell.getAttribute("identifier-left") != "") {
            let identifier = cell.getAttribute("identifier-left")
            let direction = cell.getAttribute("hint-direction-left")

            if (direction == "") missingDirection = true

            let hint = cell.getAttribute("hint-left")
            console.log(`${identifier} ${direction}: ${hint}`)

            if (direction == "Down") {
                downJSON[identifier] = hint
            }
            if (direction == "Across") {
                acrossJSON[identifier] = hint
            }
        }

        if (cell.getAttribute("identifier-right") != "") {
            let identifier = cell.getAttribute("identifier-right")
            let direction = cell.getAttribute("hint-direction-right")

            if (direction == "") missingDirection = true

            let hint = cell.getAttribute("hint-right")
            console.log(`${identifier} ${direction}: ${hint}`)

            if (direction == "Down") {
                downJSON[identifier] = hint
            }
            if (direction == "Across") {
                acrossJSON[identifier] = hint
            }
        }
    })

    if (missingDirection) {
        window.alert("One or more hints are missing directions!")
        return
    }

    console.log(downJSON)
    console.log(acrossJSON)

    let crosswordTitle = document.getElementById("crossword-title")
    let makerTitle = document.getElementById("title")
    crosswordTitle.innerText = makerTitle.value

    let downDiv = document.getElementById("down")
    let downList = document.getElementById("down-hints")
    downList.innerHTML = ""
    let acrossDiv = document.getElementById("across")
    let acrossList = document.getElementById("across-hints")
    acrossList.innerHTML = ""

    let sortedDownJSON = Object.keys(downJSON)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .reduce((sorted, key) => {
            sorted[key] = downJSON[key]
            return sorted
        }, {})
    let sortedAcrossJSON = Object.keys(acrossJSON)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .reduce((sorted, key) => {
            sorted[key] = acrossJSON[key]
            return sorted
        }, {})

    for (let i = 0; i < Object.keys(sortedDownJSON).length; i++) {
        const identifier = Object.keys(sortedDownJSON)[i];
        const hint = sortedDownJSON[identifier]
        downList.innerHTML += `<p>
            <b>${identifier}</b>. ${hint}
        </p>`
    }

    for (let i = 0; i < Object.keys(sortedAcrossJSON).length; i++) {
        const identifier = Object.keys(sortedAcrossJSON)[i];
        const hint = sortedAcrossJSON[identifier]
        acrossList.innerHTML += `<p>
            <b>${identifier}</b>. ${hint}
        </p>`
    }

    if (Object.keys(sortedDownJSON).length == 0) downDiv.style.display = "none"
        else downDiv.style.display = "block"
    if (Object.keys(sortedAcrossJSON).length == 0) acrossDiv.style.display = "none"
        else acrossDiv.style.display = "block"

    window.print()
}

function save_file(data, filename) {
    let file = new Blob([data], {type: ""})

    let link = document.createElement("a")
    link.href = URL.createObjectURL(file)
    link.download = `${filename}.dpf`
    document.body.appendChild(link)
    link.click()

    setTimeout(function() {
        document.body.removeChild(link)
        window.URL.revokeObjectURL(file)
    }, 0)
}

function save_crossword() {
    let savedJSON = {}
    savedJSON["cells"] = {}
    const CELLS = maker.querySelectorAll(".cell")
    const TITLE = document.getElementById("title").value

    savedJSON["title"] = TITLE
    savedJSON["type"] = "crossword"

    CELLS.forEach(cell => {
        let x = cell.getAttribute("x")
        let y = cell.getAttribute("y")

        let character = cell.querySelector(".character").innerText
        if (/\s/.test(character) == true) {
            character = " "
        }

        if (!savedJSON["cells"][y]) savedJSON["cells"][y] = {}
        savedJSON["cells"][y][x] = {}
        savedJSON["cells"][y][x]["value"] = character

        if (cell.getAttribute("identifier-left")) {
            let identifier = cell.getAttribute("identifier-left")
            let direction = cell.getAttribute("hint-direction-left")
            let hint = cell.getAttribute("hint-left")

            savedJSON["cells"][y][x]["left"] = {
                "id": identifier,
                "hint": hint,
                "direction": direction
                
            }
        }
        if (cell.getAttribute("identifier-right")) {
            let identifier = cell.getAttribute("identifier-right")
            let direction = cell.getAttribute("hint-direction-right")
            let hint = cell.getAttribute("hint-right")

            savedJSON["cells"][y][x]["right"] = {
                "id": identifier,
                "hint": hint,
                "direction": direction
            }
        } 

        if (cell.classList.contains("block")) savedJSON["cells"][y][x]["isBlock"] = true
        else savedJSON["cells"][y][x]["isBlock"] = false
    })

    const STRINGY_CROSSWORD = JSON.stringify(savedJSON, null, 2)

    save_file(STRINGY_CROSSWORD, TITLE)
}

function load_file() {
    const LOADER = document.getElementById("load-input")
    
    LOADER.click()

    LOADER.addEventListener("change", function(event) {
        let file = event.currentTarget.files[0]
        if (!file) return;
        console.log("Loaded file!")

        const READER = new FileReader();
        READER.onload = () => {

            console.log("File reader loaded!")

            let loadedData = JSON.parse(READER.result)
            console.log(loadedData)
            load_crossword(loadedData)

        }

        READER.readAsText(file)
    }, {once: true})
}

function load_crossword(loadedJSON) {
    build_table(15)
    let maker = document.getElementById("maker")
    let cells = loadedJSON["cells"]

    for (let i = 0; i < Object.keys(cells).length; i++) {
        console.log(`Row ${i}`)
        for (let j = 0; j < Object.keys(cells[i]).length; j++ ) {
            let cell = cells[i][j]
            let tableCell = maker.querySelector(`[x="${j}"][y="${i}"]`)
            console.log(tableCell)
            console.log(`Column ${j}`)
            if (cell["value"]) tableCell.querySelector(".character").innerText = cell["value"]
            if (cell["left"]) {
                tableCell.setAttribute("identifier-left", cell["left"]["id"])
                tableCell.setAttribute("hint-direction-left", cell["left"]["direction"])
                tableCell.setAttribute("hint-left", cell["left"]["hint"])
                if (cell["value"]) tableCell.querySelector(".identifier-left").innerText = cell["left"]["id"]
            }
            if (cell["right"]) {
                tableCell.setAttribute("identifier-right", cell["right"]["id"])
                tableCell.setAttribute("hint-direction-right", cell["right"]["direction"])
                tableCell.setAttribute("hint-right", cell["right"]["hint"])
                if (cell["value"]) tableCell.querySelector(".identifier-right").innerText = cell["right"]["id"]
            }
            if (cell["isBlock"] == true) toggle_block(tableCell)
        }
    }

    refresh_cells()
    refresh_words()
    select_cell(0, 0)
}

document.addEventListener("DOMContentLoaded", () => {
    let saveButton = document.getElementById("save-button")
    let loadButton = document.getElementById("load-button")
    let exportButton = document.getElementById("blank-export-button")
    let keyButton = document.getElementById("key-export-button")
    let exportDiv = document.getElementById("export")

    saveButton.addEventListener("click", async () => {
        save_crossword()
    })

    loadButton.addEventListener("click", async () => {
        load_file()
    })

    exportButton.addEventListener("click", async () => {
        exportDiv.style.display = "block"
        await build_crossword(15)
        exportDiv.style.display = "none"
    })

    keyButton.addEventListener("click", async () => {
        exportDiv.style.display = "block"
        await build_key(15)
        exportDiv.style.display = "none"
    })
})