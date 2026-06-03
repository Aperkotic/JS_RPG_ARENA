export class Weapon {
    constructor(name, attack, durability, range) {
      this.name = name;
      this.attack = attack;
      this.durability = durability;
      this.initDurability = durability;
      this.range = range;
    }

    takeDamage(damage) {
      this.durability -= damage;
      if (this.durability < 0) {
        this.durability = 0;
      }
    }

    getDamage() {
      if (this.durability === 0) return 0;
      else if (this.durability >= 0.3 * this.initDurability) return this.attack;
      else this.attack/2;
    }

    isBroken() {
      return this.durability === 0;
    }
}