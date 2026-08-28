export function showPokemon(pokemon) {
    if (!pokemon) return

    const primaryType = pokemon.types[0] || "normal"

    const typeHexColors = {
        normal: "#bdbdbd",
        electric: "#f7d02c",
        fire: "#ee8130",
        ground: "#e2bf65",
        rock: "#e9d5ab",
        water: "#6390f0",
        grass: "#7ac74c",
        bug: "#a6b91a",
        flying: "#a98ff3",
        ice: "#96d9d6",
        poison: "#a33ea1",
        fairy: "#d685ad",
        fighting: "#c22e28",
        psychic: "#f95587",
        steel: "#b7b7ce",
        ghost: "#735797",
        dark: "#705746",
        dragon: "#6f35fc"
    }

    const currentTypeColor = typeHexColors[primaryType] || "#ffffff"

    const mainContainer = document.getElementById("main")

    mainContainer.style.setProperty(
        "--bg-pokemon-url",
        `url("${pokemon.sprite}")`
    )

    mainContainer.style.setProperty(
        "--type-color",
        currentTypeColor
    )

    const img = document.getElementById("pokemon-img")

    img.src = pokemon.sprite

    document.getElementById("pokemon-name").textContent =
        capitalize(pokemon.name)

    document.getElementById("pokemon-id").textContent =
        "#" + pokemon.id.toString().padStart(4, "0")

    img.onclick = () => showModal(pokemon, currentTypeColor)

    const typesDiv = document.querySelector(".types")

    typesDiv.innerHTML = ""

    pokemon.types.forEach(type => {
        const span = document.createElement("span")

        span.classList.add("type", type)
        span.textContent = capitalize(type)

        typesDiv.appendChild(span)
    })
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1)
}

function showModal(pokemon, primaryColor) {
    const modal = document.getElementById("pokemon-modal")

    if (!modal) return

    if (pokemon.cries) {
        const audio = new Audio(pokemon.cries)

        audio.play().catch(error =>
            console.error("Error al reproducir audio:", error)
        )
    }

    const typeDarkColors = {
        normal: "#222222",
        electric: "#332b00",
        fire: "#331206",
        ground: "#2e240c",
        rock: "#28230d",
        water: "#0a1c36",
        grass: "#0e290f",
        bug: "#1b2403",
        flying: "#1c1433",
        ice: "#0f2e2d",
        poison: "#260a25",
        fairy: "#331323",
        fighting: "#300807",
        psychic: "#380d19",
        steel: "#1e1e24",
        ghost: "#160e21",
        dark: "#1c140e",
        dragon: "#130733"
    }

    const primaryType = pokemon.types[0] || "normal"
    const bgTypeColor = typeDarkColors[primaryType] || "#111111"

    const modalContent = modal.querySelector(".modal-content")

    modalContent.style.backgroundColor = bgTypeColor
    modalContent.style.setProperty("--type-color", primaryColor)

    document.getElementById("modal-name").textContent =
        capitalize(pokemon.name)

    document.getElementById("modal-img").src =
        pokemon.sprite

    document.getElementById("modal-id").textContent =
        "#" + pokemon.id.toString().padStart(4, "0")

    document.getElementById("modal-height").textContent =
        `${pokemon.height} m`

    document.getElementById("modal-weight").textContent =
        `${pokemon.weight} kg`

    const modalTypesDiv = document.getElementById("modal-types")

    modalTypesDiv.innerHTML = ""

    pokemon.types.forEach(type => {
        const span = document.createElement("span")

        span.classList.add("type", type)
        span.textContent = capitalize(type)

        modalTypesDiv.appendChild(span)
    })

    document.getElementById("modal-abilities").textContent =
        pokemon.abilities.join(", ")

    const statsDiv = document.getElementById("modal-stats")

    statsDiv.innerHTML = ""

    const maxStat = 255

    pokemon.stats.forEach(stat => {
        const percentage = Math.min(
            (stat.base / maxStat) * 100,
            100
        )

        const statRow = document.createElement("div")
        statRow.classList.add("stat-row")

        statRow.innerHTML = `
            <span class="stat-name">
                ${capitalize(stat.name)}
            </span>

            <div class="stat-bar-container">
                <div
                    class="stat-bar-fill"
                    style="
                        width: ${percentage}%;
                        background-color: ${primaryColor};
                    "
                ></div>
            </div>

            <span class="stat-value">
                ${stat.base}
            </span>
        `

        statsDiv.appendChild(statRow)
    })

    modal.classList.remove("hidden")
}

const closeModalBtn = document.getElementById("close-modal")

closeModalBtn.onclick = () => {
    document.getElementById("pokemon-modal").classList.add("hidden")
}
