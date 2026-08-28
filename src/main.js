import { fetchPokemon } from "./services/api.js"
import { showPokemon } from "./ui/ui.js"

let currentId = 1

async function loadPokemon(id) {
    const pokemon = await fetchPokemon(id)
    showPokemon(pokemon)
}

loadPokemon(currentId)

document.querySelector(".next").addEventListener("click", () => {
    currentId = currentId % 1025 + 1
    loadPokemon(currentId)
})

document.querySelector(".prev").addEventListener("click", () => {
    currentId = (currentId - 2 + 1025) % 1025 + 1
    loadPokemon(currentId)
})
