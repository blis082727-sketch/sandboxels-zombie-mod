// Zombie Summoner Mod Code
// This code allows the summoning of zombies in the game.

class ZombieSummoner {
    constructor() {
        this.zombies = [];
    }

    summonZombie(location) {
        const newZombie = new Zombie(location);
        this.zombies.push(newZombie);
        console.log('A zombie has been summoned at:', location);
    }
}

class Zombie {
    constructor(location) {
        this.location = location;
        this.health = 100;
    }
    move(newLocation) {
        this.location = newLocation;
        console.log('Zombie moved to:', newLocation);
    }
    attack(target) {
        console.log('Zombie attacks:', target);
    }
}

// Example usage
const summoner = new ZombieSummoner();
summoner.summonZombie('Spawn Point');
