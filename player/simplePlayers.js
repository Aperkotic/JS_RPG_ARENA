import { Player } from './basePlayer.js';
import { Arm, Bow, Sword, Knife, Staff } from '../weapons/simpleWeapons.js';

export class Warrior extends Player {
    constructor(position, name) {
        super(position, name);
        this.life = 120;
        this.speed = 2;
        this.attack = 10;
        this.description = 'Воин';
        this.weapon = new Sword();
        this.maxLife = 120
        this.weaponOrder = [Sword, Knife, Arm];
    }

    takeDamage(damage) {
        if (this.life < 0.5 * this.maxLife && this.getLuck() > 0.8) {
        if (this.magic > 0) {
            const absorbed = Math.min(damage, this.magic);
            this.magic -= absorbed;
            damage -= absorbed;
            console.log(`${this.name} blocked damage using magic`)
        }
        }
        super.takeDamage(damage);
    }
}

export class Archer extends Player {
    constructor(position, name) {
        super(position, name);
        this.life = 80;
        this.magic = 35;
        this.attack = 5;
        this.agility = 10;
        this.description = 'Лучник';
        this.weapon = new Bow();
        this.maxLife = 80;
        this.maxMagic = 35;
        this.weaponOrder = [Bow, Knife, Arm];
    }

    getDamage(distance) {
        if (distance > this.weapon.range) return 0;
        const weaponDamage = this.weapon.getDamage();
        return ((this.attack + weaponDamage) * this.getLuck() * distance) / this.weapon.range;
    }
}

export class Mage extends Player {
    constructor(position, name) {
        super(position, name);
        this.life = 70;
        this.magic = 100;
        this.attack = 5;
        this.agility = 8;
        this.description = 'Маг';
        this.weapon = new Staff();
        this.maxLife = 70;
        this.maxMagic = 100;
        this.weaponOrder = [Staff, Knife, Arm];
    }

    takeDamage(damage) {
        if (this.magic > 0.5 * this.maxMagic) {
        damage /= 2;
        if (this.magic < 0) {
            this.magic = 0;
        }
        console.log(`${this.name} used a magic shield`)
        }
        super.takeDamage(damage);
    }
}