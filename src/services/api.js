import Pokemon from "../models/Pokemon.js"

const API_URL = "https://pokeapi.co/api/v2/pokemon/"

export async function fetchPokemon(id) {
    try {
        const response = await fetch(API_URL + id)

        if (!response.ok) {
            throw new Error("NO EXISTE ESE POKÉMON... todavía")
        }

        const data = await response.json()

        const types = data.types.map(
            type => type.type.name
        )

        const abilities = data.abilities.map(
            ability => ability.ability.name
        )

        const stats = data.stats.map(stat => ({
            name: stat.stat.name,
            base: stat.base_stat
        }))

        const height = data.height / 10
        const weight = data.weight / 10

        const cries = data.cries?.latest || null

        return new Pokemon(
            data.id,
            data.name,
            types,
            data.sprites.other["official-artwork"].front_default,
            height,
            weight,
            abilities,
            stats,
            cries
        )

    } catch (error) {
        console.error(error)
        return null
    }
}
