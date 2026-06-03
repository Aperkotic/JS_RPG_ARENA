// ============================================================
// player/advancedPlayers.js
// ============================================================
import { Warrior, Archer, Mage } from './simplePlayers.js';
import { Arm, Knife } from '../weapons/simpleWeapons.js';
import { Axe, LongBow, StormStaff } from '../weapons/advancedWeapons.js';

export class Dwarf extends Warrior {
    constructor(position, name) {
        super(position, name);
        this.life = 130;
        this.attack = 15;
        this.luck = 20;
        this.description = 'Гном';
        this.weapon = new Axe();
        this.maxLife = 130;
        this.weaponOrder = [Axe, Knife, Arm];
        this.hitCount = 0;
    }

  takeDamage(damage) {
    this.hitCount++;
    if (this.hitCount % 6 === 0 && this.getLuck() > 0.5) {
        damage /= 2;
        console.log(`${this.name} successfully endured the hit`)
    }
    super.takeDamage(damage);
  }
}

export class Crossbowman extends Archer {
    constructor(position, name) {
        super(position, name);
        this.life = 85;
        this.attack = 8;
        this.agility = 20;
        this.luck = 15;
        this.description = 'Арбалетчик';
        this.weapon = new LongBow();
        this.weaponOrder = [LongBow, Knife, Arm];
    }
}

export class Demiurge extends Mage {
    constructor(position, name) {
        super(position, name);
        this.life = 80;
        this.magic = 120;
        this.attack = 6;
        this.luck = 12;
        this.description = 'Демиург';
        this.weapon = new StormStaff();
        this.maxLife = 80;
        this.maxMagic = 120;
        this.weaponOrder = [StormStaff, Knife, Arm];
    }

  getDamage(distance) {
    if (distance > this.weapon.range) return 0;
        const weaponDamage = this.weapon.getDamage();
        let damage = ((this.attack + weaponDamage) * this.getLuck()) / distance;
        if (this.magic > 0 && this.getLuck() > 0.6) {
            damage *= 1.5;
            console.log(`${this.name} successfully boosted their damage`)
        }
    return damage;
  }
}