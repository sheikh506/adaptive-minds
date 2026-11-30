"use client";

import { say, stopSpeaking } from "./voice";

export interface AnimalVocalization {
  name: string;
  emoji: string;
  soundPhrase: string;
  soundLabel: string;
  revealPhrase: string;
}

export const ANIMAL_SOUNDS_DATA: Record<string, AnimalVocalization> = {
  cow: {
    name: "Cow",
    emoji: "🐄",
    soundPhrase: "Moooo! Moooo!",
    soundLabel: "Moo",
    revealPhrase: "A cow says Moooo!",
  },
  sheep: {
    name: "Sheep",
    emoji: "🐑",
    soundPhrase: "Baaaa! Baa, baa!",
    soundLabel: "Baa",
    revealPhrase: "A sheep says Baaaa!",
  },
  dog: {
    name: "Dog",
    emoji: "🐶",
    soundPhrase: "Woof! Woof, woof!",
    soundLabel: "Woof",
    revealPhrase: "A dog says Woof woof!",
  },
  cat: {
    name: "Cat",
    emoji: "🐱",
    soundPhrase: "Meow! Meooow!",
    soundLabel: "Meow",
    revealPhrase: "A cat says Meow!",
  },
  duck: {
    name: "Duck",
    emoji: "🦆",
    soundPhrase: "Quack! Quack, quack!",
    soundLabel: "Quack",
    revealPhrase: "A duck says Quack quack!",
  },
  frog: {
    name: "Frog",
    emoji: "🐸",
    soundPhrase: "Ribbit! Ribbit, ribbit!",
    soundLabel: "Ribbit",
    revealPhrase: "A frog says Ribbit ribbit!",
  },
  horse: {
    name: "Horse",
    emoji: "🐴",
    soundPhrase: "Neigh! Neighhh!",
    soundLabel: "Neigh",
    revealPhrase: "A horse says Neigh!",
  },
  pig: {
    name: "Pig",
    emoji: "🐷",
    soundPhrase: "Oink! Oink, oink!",
    soundLabel: "Oink",
    revealPhrase: "A pig says Oink oink!",
  },
  rooster: {
    name: "Rooster",
    emoji: "🐓",
    soundPhrase: "Cock-a-doodle-doo!",
    soundLabel: "Cock-a-doodle-doo",
    revealPhrase: "A rooster says Cock-a-doodle-doo!",
  },
  lion: {
    name: "Lion",
    emoji: "🦁",
    soundPhrase: "Roaaar! Rrrroar!",
    soundLabel: "Roar",
    revealPhrase: "A lion says Roaaar!",
  },
  bee: {
    name: "Bee",
    emoji: "🐝",
    soundPhrase: "Bzzzzz! Buzz, buzz!",
    soundLabel: "Buzz",
    revealPhrase: "A bee says Bzzzzz!",
  },
  snake: {
    name: "Snake",
    emoji: "🐍",
    soundPhrase: "Hiss! Ssssss!",
    soundLabel: "Hiss",
    revealPhrase: "A snake says Hiss!",
  },
  owl: {
    name: "Owl",
    emoji: "🦉",
    soundPhrase: "Hoo! Hoo-hooo!",
    soundLabel: "Hoot",
    revealPhrase: "An owl says Hoo-hoo!",
  },
  mouse: {
    name: "Mouse",
    emoji: "🐭",
    soundPhrase: "Squeak! Squeak, squeak!",
    soundLabel: "Squeak",
    revealPhrase: "A mouse says Squeak squeak!",
  },
  wolf: {
    name: "Wolf",
    emoji: "🐺",
    soundPhrase: "Awooooo! Awoooo!",
    soundLabel: "Howl",
    revealPhrase: "A wolf says Awooooo!",
  },
  elephant: {
    name: "Elephant",
    emoji: "🐘",
    soundPhrase: "Pawoooo! Trumpet!",
    soundLabel: "Pawoo",
    revealPhrase: "An elephant trumpets Pawoooo!",
  },
  turkey: {
    name: "Turkey",
    emoji: "🦃",
    soundPhrase: "Gobble, gobble, gobble!",
    soundLabel: "Gobble",
    revealPhrase: "A turkey says Gobble gobble!",
  },
  bird: {
    name: "Bird",
    emoji: "🐦",
    soundPhrase: "Tweet, tweet! Chirp, chirp!",
    soundLabel: "Chirp",
    revealPhrase: "A bird sings Tweet tweet chirp!",
  },
  monkey: {
    name: "Monkey",
    emoji: "🐵",
    soundPhrase: "Ooh-ooh! Aah-aah! Ooh-ooh, aah-aah!",
    soundLabel: "Ooh-ooh aah-aah",
    revealPhrase: "A monkey says Ooh-ooh aah-aah!",
  },
  dolphin: {
    name: "Dolphin",
    emoji: "🐬",
    soundPhrase: "Click-click-click! Eeee-eeee!",
    soundLabel: "Click-click",
    revealPhrase: "A dolphin clicks and whistles!",
  },
  penguin: {
    name: "Penguin",
    emoji: "🐧",
    soundPhrase: "Honk, honk! Honk!",
    soundLabel: "Honk",
    revealPhrase: "A penguin says Honk honk!",
  },
  bear: {
    name: "Bear",
    emoji: "🐻",
    soundPhrase: "Grrrr! Growwwl!",
    soundLabel: "Growl",
    revealPhrase: "A bear says Growwwl!",
  },
  cricket: {
    name: "Cricket",
    emoji: "🦗",
    soundPhrase: "Chirp, chirp, chirp!",
    soundLabel: "Chirp",
    revealPhrase: "A cricket chirps in the grass!",
  },
  eagle: {
    name: "Eagle",
    emoji: "🦅",
    soundPhrase: "Screeech! Screeech!",
    soundLabel: "Screech",
    revealPhrase: "An eagle screeches as it soars!",
  },
};

/** Plays the vocalized animal sound cleanly using expressive neural delivery */
export function playAnimalSound(animalName: string, onEnd?: () => void) {
  stopSpeaking();
  const key = animalName.toLowerCase().trim();
  const data = ANIMAL_SOUNDS_DATA[key];
  const phrase = data ? data.soundPhrase : `${animalName}!`;

  say(phrase, {
    voice: "en-GB-MaisieNeural", // Expressive, playful storyteller
    onEnd,
  });
}

export function stopAnimalSound() {
  stopSpeaking();
}
