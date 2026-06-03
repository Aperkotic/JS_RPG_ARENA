import { Warrior, Archer, Mage } from './player/simplePlayers.js';
import { Dwarf, Crossbowman, Demiurge } from './player/advancedPlayers.js';
import { play } from './play.js';

const warrior = new Warrior(0, "Воин");
const archer = new Archer(2, "Лучник");
const mage = new Mage(5, "Маг");
const dwarf = new Dwarf(3, "Гном");
const demiurge = new Demiurge(7, "Демиург");
const crossbowman = new Crossbowman(4, "Арбалетчик");

play([warrior, archer, mage, dwarf, demiurge, crossbowman]);