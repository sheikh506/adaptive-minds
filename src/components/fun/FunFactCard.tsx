"use client";

import { useState } from "react";
import { say } from "./voice";
import { awardSticker } from "@/lib/stickers";

export const FUN_FACTS = [
  // Animals & Nature
  "Octopuses have three hearts and blue blood! 🐙",
  "A group of flamingos is called a flamboyance. 🦩",
  "Honey never goes bad. Jars found in ancient Egyptian tombs are still delicious! 🍯",
  "Butterflies taste their food with their feet. 🦋",
  "Sea otters hold hands while they sleep so they don't drift away in the current. 🦦",
  "Elephants can communicate with each other through low vibrations in the ground. 🐘",
  "Giraffes have the exact same number of neck bones as humans: seven! 🦒",
  "A snail can sleep for up to three whole years. 🐌",
  "Penguins propose to their lifelong mates with a shiny, smooth pebble. 🐧",
  "Dolphins sleep with only one eye closed and half their brain awake. 🐬",
  "Ants can carry objects that are fifty times heavier than their own body! 🐜",
  "Koalas sleep for about twenty hours every single day. 🐨",
  "Honeybees do a special waggle dance to tell their hive where the sweetest flowers are. 🐝",
  "Owls cannot move their eyeballs, so they can turn their heads almost all the way around! 🦉",
  "Rabbits can see all the way behind them without even turning their head. 🐰",
  "Sunflowers slowly turn their golden faces during the day to follow the Sun across the sky. 🌻",
  "Starfish do not have a brain or blood, but they can regrow lost arms! 🌟",
  "Hummingbirds are the only birds in the world that can fly backwards. 🐦",
  "Polar bear fur is actually clear and hollow, not white. It reflects the snow! 🐻‍❄️",
  "Kangaroos and emus cannot walk backwards. 🦘",
  "Trees in a forest share nutrients and talk to each other through underground mushroom networks. 🌳",
  "Cows have best friends and get calmer when they are together in the pasture. 🐄",
  "Frogs absorb water directly through their skin instead of drinking it with their mouths. 🐸",
  "Chameleons can move their eyes in two different directions at the exact same time. 🦎",
  "A cat can make more than one hundred different vocal sounds! 🐱",
  "Dogs have a sense of smell that is up to one hundred thousand times stronger than humans. 🐶",
  "Sloths move so slowly that tiny green algae actually grows on their fur to camouflage them. 🦥",
  "Blue whales are the largest animals ever known to have lived on Earth — their tongue weighs as much as an elephant! 🐳",
  "Crows are so clever that they can remember human faces and solve multi-step puzzles. 🦅",
  "Beavers have front teeth that never stop growing, which is why they love chewing wood. 🦫",

  // Space & Earth
  "A day on Venus is longer than a year on Venus! 🪐",
  "Rainbows are actually complete circles — we only see half from the ground! 🌈",
  "A bolt of lightning is five times hotter than the surface of the Sun. ⚡",
  "The Moon is slowly drifting away from Earth by about four centimetres each year. 🌙",
  "A shooting star is actually a tiny speck of space dust burning up as it enters our atmosphere. 🌠",
  "Clouds might look light and fluffy, but an average cloud weighs as much as a hundred elephants! ☁️",
  "Saturn has rings made of billions of pieces of glittering ice and space rock. 🪐",
  "Mars has the biggest volcano in our solar system, called Olympus Mons, and it is three times taller than Mount Everest! 🌋",
  "Footprints left by astronauts on the Moon will stay there for millions of years because there is no wind to blow them away. 🧑‍🚀",
  "Sunlight takes about eight minutes and twenty seconds to travel all the way from the Sun to Earth. ☀️",
  "Jupiter has a giant storm called the Great Red Spot that has been spinning for hundreds of years! 🌀",
  "Earth is the only planet in our solar system not named after an ancient god or goddess. 🌍",
  "There are more trees on planet Earth than there are stars in the Milky Way galaxy! 🌲",
  "Antarctica is technically the largest desert on Earth because it gets very little precipitation. ❄️",
  "Under the ocean, there are giant mountain ranges and underwater waterfalls! 🌊",

  // Human Body & Science
  "Your tongue print is completely unique, just like your fingerprint! 👅",
  "Your heart is about the same size as your own fist. ❤️",
  "Your nose can identify and remember thousands of distinct scents. 👃",
  "Bananas are technically berries, while strawberries are not! 🍌",
  "Water expands when it freezes into ice, which is why ice floats on top of liquid water. 🧊",
  "Sound travels four times faster through water than it travels through the air! 🐬",
  "Hot water can sometimes freeze faster than cold water — scientists call this the Mpemba effect! ❄️",
  "Glass is made from melted sand heated to very high temperatures. 🏖️",
  "Your bones are made up of calcium, and they are four times stronger than concrete! 🦴",
  "Humans and giraffes both have seven neck vertebrae. 🦒",
  "Blinking keeps your eyes clean and moisturized — you blink about twenty times every minute! 👀",
  "Laughing releases happy chemicals in your brain that help you feel relaxed and strong. 😄",
  "Every single person spends about six months of their life waiting at red traffic lights! 🚦",
  "Paper can be recycled up to seven times before the plant fibres become too short. 📄",
  "Apples float in water because twenty-five percent of their volume is air! 🍎",
];

export default function FunFactCard({ initialFact }: { initialFact: string }) {
  const [idx, setIdx] = useState(() => {
    const found = FUN_FACTS.indexOf(initialFact);
    return found >= 0 ? found : 0;
  });
  const [count, setCount] = useState(1);

  const fact = FUN_FACTS[idx];

  function nextFact() {
    const nextIdx = (idx + 1) % FUN_FACTS.length;
    setIdx(nextIdx);
    setCount((c) => {
      const next = c + 1;
      if (next >= 5) awardSticker("fun:fact-explorer");
      return next;
    });
  }

  function readFact() {
    say(fact);
  }

  return (
    <div className="rounded-3xl bg-amber-50 p-6 ring-2 ring-amber-300 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
          🌟 Fun fact #{idx + 1} of {FUN_FACTS.length}
        </span>
        <button
          type="button"
          onClick={readFact}
          className="btn-chunky bg-sky-500 px-3 py-1.5 text-xs font-bold text-white shadow-sm flex items-center gap-1.5"
        >
          🔊 Listen
        </button>
      </div>

      <p className="text-xl font-extrabold text-gray-900 leading-snug">{fact}</p>

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-amber-700 font-semibold">
          {count > 1 ? `Explored ${count} facts today! 🚀` : "Tap to learn something amazing!"}
        </span>
        <button
          type="button"
          onClick={nextFact}
          className="btn-chunky bg-amber-400 hover:bg-amber-500 text-amber-950 px-4 py-2 text-sm font-bold shadow-sm"
        >
          🎲 Tell me another!
        </button>
      </div>
    </div>
  );
}
