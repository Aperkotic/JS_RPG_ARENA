import { Arm } from '../weapons/simpleWeapons.js';

export class Player {
    constructor(position, name) {
        this.life = 100;
        this.magic = 20;
        this.speed = 1;
        this.attack = 10;
        this.agility = 5;
        this.luck = 10;
        this.description = 'Игрок';
        this.weapon = new Arm();
        this.position = position;
        this.name = name;
        this.weaponOrder = [Arm];
    }

    getLuck() {
        return (Math.random() * 100 + this.luck) / 100;
    }

    getDamage(distance) {
        if (distance > this.weapon.range) return 0;
            const weaponDamage = this.weapon.getDamage();
        return ((this.attack + weaponDamage) * this.getLuck()) / distance;
    }

    takeDamage(damage) {
        this.life -= damage;
        if (this.life < 0) {
            this.life = 0;
        }
    }

    isDead() {
        return this.life === 0;
    }

    moveLeft(distance) {
        this.position -= Math.min(distance, this.speed);
        console.log(`${this.name} moved left for ${Math.min(distance, this.speed)}. Current position ${this.position}`)
    }

    moveRight(distance) {
        this.position += Math.min(distance, this.speed);
        console.log(`${this.name} moved right for ${Math.min(distance, this.speed)}. Current position ${this.position}`)
    }

    move(distance) {
        if (distance < 0) this.moveLeft(-distance);
        else this.moveRight(distance);
    }

    isAttackBlocked() {
        return this.getLuck() > (100 - this.luck) / 100;
    }

    dodged() {
        return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
    }

    takeAttack(damage) {
        if (this.isAttackBlocked()) {
        console.log(`${this.name} blocked using a weapon`);
        this.weapon.takeDamage(damage);
        } else if (this.dodged()) {
            console.log(`${this.name} dodged the attack`);
        } else {
            this.takeDamage(damage);
            console.log(
                `${this.name} takes ${damage.toFixed(2)} damage. Current HP: ${this.life}`
        );
        }
    }

    checkWeapon() {
        if (this.weapon.isBroken()) {
            const currentId = this.weaponOrder.findIndex(W => this.weapon instanceof W);
            const NewWeapon = this.weaponOrder[currentId + 1];
            this.weapon = new NewWeapon();
            console.log(`${this.name} changed their weapon to ${this.weapon.name}`);
        }
    }

    tryAttack(enemy) {
        const distance = Math.abs(this.position - enemy.position);

        if (distance > this.weapon.range) {
            console.log(`${this.name} can't reach ${enemy.name}`);
            return;
        }

        this.weapon.takeDamage(10 * this.getLuck());
        this.checkWeapon();

        const doubleDamage = distance === 0;
        const effectiveDistance = doubleDamage ? 1 : distance;
        let damage = this.getDamage(effectiveDistance);

        if (doubleDamage) {
            enemy.position += 1;
            damage *= 2
            console.log(`${this.name} deals double damage!`);
        }

        enemy.takeAttack(damage);
        console.log(`${this.name} attacks ${enemy.name} who took ${damage} damage`)
    }

    chooseEnemy(players) {
        const enemies = players.filter(p => p !== this && !p.isDead());
        if (enemies.length === 0) return null;
        return enemies.reduce((min, curr) => (curr.life < min.life ? curr : min));
    }

    moveToEnemy(enemy) {
        const diff = enemy.position - this.position;
        this.move(diff);
        console.log(`${this.name} moves to ${enemy.name}`);
    }

    turn(players) {
        const enemy = this.chooseEnemy(players);
        if (!enemy) return;
        this.moveToEnemy(enemy);
        this.tryAttack(enemy);
    }
}