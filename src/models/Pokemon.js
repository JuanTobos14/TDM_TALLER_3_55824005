export default class Pokemon {
    constructor(
        id,
        name,
        types,
        sprite,
        height = null,
        weight = null,
        abilities = [],
        stats = [],
        cries = null
    ) {
        this.id = id
        this.name = name
        this.types = types
        this.sprite = sprite
        this.height = height
        this.weight = weight
        this.abilities = abilities
        this.stats = stats
        this.cries = cries
    }
}
