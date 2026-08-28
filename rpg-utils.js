// rpg-utils.js = creates functions and exports them so other modules can use them

const createCharacter = (name, characterClass) => {
  return {
    name: name,
    class: characterClass,
    level: 1,
    hp: 100
  }
}

const calculateDamage = (attackPower, defense) => {
  const damage = attackPower - defense
  return damage > 0 ? damage : 0
}

const calculateManaCost = (spellLevel) => {
  return spellLevel * 10
}

// DEFAULT EXPORT = the main thing being shared from this module
// A module can only have ONE default export
//default export can be given a name when you import it
export default createCharacter

// NAMED EXPORTS = additional things being shared from this module
// Named exports use { }
export { calculateDamage, calculateManaCost }