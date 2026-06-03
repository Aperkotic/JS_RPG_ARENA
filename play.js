export function play(players) {
  let alive = players.filter(p => !p.isDead());
  let round = 0;

  while (alive.length > 1) {
    round++;
    console.log(`\nRound ${round}\n`);

    for (let player of alive) {
      if (player.isDead()) continue;
      player.turn(alive);
    }

    alive = players.filter(p => !p.isDead());
    console.log(`Alive: ${alive.map(p => `${p.name} (${p.life}HP)`).join(', ')}`);
  }

  if (alive.length === 1) {
    console.log(`\nWinner: ${alive[0].name}`);
    return alive[0];
  } else {
    console.log('\nEveryone died');
    return null;
  }
}