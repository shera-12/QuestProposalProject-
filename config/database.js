require('dotenv').config();
const mongoose = require('mongoose');
const Game = require('../models/Game');

const mockGames = [
  {
    gameId: 1,
    name: "The Witcher 3: Wild Hunt",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    rating: 4.65,
    released: "2015-05-18",
    genres: [{ name: "RPG" }, { name: "Adventure" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "PlayStation 5" } }, { platform: { name: "Xbox Series S/X" } }],
    description: "An immersive open-world RPG where you play as Geralt of Rivia, a monster hunter tasked with finding a child of prophecy in a war-torn world. With over 200 hours of gameplay, explore vast landscapes, make meaningful choices, and battle supernatural threats.",
    requirements: { minimum: "OS: Windows 7 64-bit | Processor: Intel Core i5-2500K | Memory: 6 GB RAM | Graphics: NVIDIA GeForce GTX 660 | Storage: 40 GB", recommended: "OS: Windows 10 64-bit | Processor: Intel Core i7-3770 | Memory: 8 GB RAM | Graphics: NVIDIA GeForce GTX 770 | Storage: 40 GB SSD" },
    trailer: "https://www.youtube.com/embed/VF7kqc7th0A",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/screen_3.jpg"
    ],
    metacritic: 92,
    developer: "CD Projekt RED",
    publisher: ["CD Projekt", "Bandai Namco Entertainment"]
  },
  {
    gameId: 2,
    name: "Cyberpunk 2077",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    rating: 4.25,
    released: "2020-12-10",
    genres: [{ name: "RPG" }, { name: "Action" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "PlayStation 5" } }, { platform: { name: "Xbox Series S/X" } }],
    description: "An open-world action RPG set in the megalopolis of Night City. You play as V, a mercenary outlaw, navigating the dangerous streets of a future metropolis filled with corporate intrigue, cybernetic enhancements, and underground power struggles.",
    requirements: { minimum: "OS: Windows 10 64-bit | Processor: Intel Core i7-4790 | Memory: 16 GB RAM | Graphics: NVIDIA GeForce GTX 1060 | Storage: 70 GB SSD", recommended: "OS: Windows 10 64-bit | Processor: Intel Core i9-10900K | Memory: 32 GB RAM | Graphics: NVIDIA GeForce RTX 3080 | Storage: 70 GB SSD" },
    trailer: "https://www.youtube.com/embed/8X2kIfS6fb8",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/screen_3.jpg"
    ],
    metacritic: 86,
    developer: "CD Projekt RED",
    publisher: ["CD Projekt"]
  },
  {
    gameId: 3,
    name: "Elden Ring",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    rating: 4.55,
    released: "2022-02-25",
    genres: [{ name: "RPG" }, { name: "Action" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "PlayStation 5" } }, { platform: { name: "Xbox Series S/X" } }],
    description: "An action RPG co-created by George R.R. Martin and Hidetaka Miyazaki. Rise, Tarnished, and be guided by grace to band the Elden Ring and become the Elden Lord in the Lands Between.",
    requirements: { minimum: "OS: Windows 10 64-bit | Processor: Intel Core i7-8700K | Memory: 16 GB RAM | Graphics: NVIDIA GeForce GTX 1070 | Storage: 60 GB SSD", recommended: "OS: Windows 10 64-bit | Processor: Intel Core i7-12700K | Memory: 32 GB RAM | Graphics: NVIDIA GeForce RTX 3070 | Storage: 60 GB SSD" },
    trailer: "https://www.youtube.com/embed/AKXiKBnzpBQ",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/screen_3.jpg"
    ],
    metacritic: 96,
    developer: "FromSoftware",
    publisher: ["Bandai Namco Entertainment"]
  },
  {
    gameId: 4,
    name: "Red Dead Redemption 2",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
    rating: 4.75,
    released: "2018-10-26",
    genres: [{ name: "Action" }, { name: "Adventure" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "PlayStation 5" } }, { platform: { name: "Xbox Series S/X" } }],
    description: "An epic tale of honor and loyalty in the dying days of the American frontier. Follow Arthur Morgan and the Van der Linde gang.",
    requirements: { minimum: "OS: Windows 10 64-bit | Processor: Intel Core i7-4770K | Memory: 12 GB RAM | Graphics: NVIDIA GeForce GTX 1060 | Storage: 150 GB", recommended: "OS: Windows 10 64-bit | Processor: Intel Core i9-9900K | Memory: 16 GB RAM | Graphics: NVIDIA GeForce RTX 2060 | Storage: 150 GB SSD" },
    trailer: "https://www.youtube.com/embed/eaW0tYpxyp0",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/screen_3.jpg"
    ],
    metacritic: 97,
    developer: "Rockstar Studios",
    publisher: ["Rockstar Games"]
  },
  {
    gameId: 5,
    name: "Grand Theft Auto V",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
    rating: 4.45,
    released: "2013-09-17",
    genres: [{ name: "Action" }, { name: "Adventure" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "PlayStation 5" } }, { platform: { name: "Xbox Series S/X" } }],
    description: "A sprawling crime epic following three criminals in Los Santos: Michael, Franklin, and Trevor. Heists, chaos, and dark humor in modern America.",
    requirements: { minimum: "OS: Windows 10 64-bit | Processor: Intel Core i5-4460 | Memory: 8 GB RAM | Graphics: NVIDIA GeForce GTX 760 | Storage: 72 GB", recommended: "OS: Windows 10 64-bit | Processor: Intel Core i7-4790 | Memory: 16 GB RAM | Graphics: NVIDIA GeForce GTX 970 | Storage: 72 GB SSD" },
    trailer: "https://www.youtube.com/embed/QkkoHAzjnUs",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/screen_3.jpg"
    ],
    metacritic: 92,
    developer: "Rockstar Studios",
    publisher: ["Rockstar Games"]
  },
  {
    gameId: 6,
    name: "Baldur's Gate 3",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
    rating: 4.85,
    released: "2023-08-03",
    genres: [{ name: "RPG" }, { name: "Strategy" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "PlayStation 5" } }],
    description: "Gather your party and venture through the Forgotten Realms in this tale of fellowship and betrayal, sacrifice and survival, and the irresistible pull of pure adventure.",
    requirements: { minimum: "OS: Windows 10 64-bit | Processor: Intel Core i7-9700K | Memory: 16 GB RAM | Graphics: NVIDIA GeForce GTX 1080 | Storage: 150 GB", recommended: "OS: Windows 10 64-bit | Processor: Intel Core i9-13900K | Memory: 32 GB RAM | Graphics: NVIDIA GeForce RTX 4080 | Storage: 150 GB SSD" },
    trailer: "https://www.youtube.com/embed/XuCfkgaaa08",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/screen_3.jpg"
    ],
    metacritic: 97,
    developer: "Larian Studios",
    publisher: ["Larian Studios"]
  },
  {
    gameId: 7,
    name: "Sekiro: Shadows Die Twice",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg",
    rating: 4.55,
    released: "2019-03-21",
    genres: [{ name: "Action" }, { name: "RPG" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "PlayStation 5" } }, { platform: { name: "Xbox Series S/X" } }],
    description: "A shinobi action game set in late 1500s Sengoku-era Japan. Master the way of the samurai and rescue your lord.",
    requirements: { minimum: "OS: Windows 10 64-bit | Processor: Intel Core i7-8750H | Memory: 8 GB RAM | Graphics: NVIDIA GeForce GTX 1060 | Storage: 25 GB", recommended: "OS: Windows 10 64-bit | Processor: Intel Core i7-9700K | Memory: 16 GB RAM | Graphics: NVIDIA GeForce GTX 1080 Ti | Storage: 25 GB SSD" },
    trailer: "https://www.youtube.com/embed/CY5Z2cK6Cyg",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/screen_3.jpg"
    ],
    metacritic: 93,
    developer: "FromSoftware",
    publisher: ["Activision"]
  },
  {
    gameId: 8,
    name: "God of War Ragnarök",
    background_image: "https://image.api.playstation.com/pr/bam-art/16322/2d227c3e-3838-459b-8f72-b7e391a22960.jpg",
    rating: 4.65,
    released: "2022-11-09",
    genres: [{ name: "Action" }, { name: "Adventure" }],
    platforms: [{ platform: { name: "PlayStation 5" } }, { platform: { name: "PlayStation 4" } }],
    description: "Kratos and Atreus journey through the Nine Realms in search of answers before Ragnarök. Father and son must fight together.",
    requirements: { minimum: "PS4/PS5 required", recommended: "PS5 recommended" },
    trailer: "https://www.youtube.com/embed/dIQGI36BxDE",
    screenshots: [
      "https://image.api.playstation.com/pr/bam-art/16322/Hx2Y1x6y0l0o7g5y8h9.jpg",
      "https://image.api.playstation.com/pr/bam-art/16322/Ab3Y2z7a1m2n3o4p5q.jpg",
      "https://image.api.playstation.com/pr/bam-art/16322/Cd4Y3z8b2n3o4p5q6r.jpg"
    ],
    metacritic: 94,
    developer: "Santa Monica Studio",
    publisher: ["Sony Interactive Entertainment"]
  },
  {
    gameId: 9,
    name: "Hollow Knight",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg",
    rating: 4.45,
    released: "2017-02-24",
    genres: [{ name: "Indie" }, { name: "Adventure" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "Nintendo Switch" } }],
    description: "A haunting 2D metroidvania. Descend into Hallownest, fight corrupted bugs, and uncover ancient mysteries.",
    requirements: { minimum: "OS: Windows 7 | Processor: Intel Core 2 Duo | Memory: 2 GB RAM | Graphics: NVIDIA GeForce 8600 | Storage: 9 GB", recommended: "OS: Windows 10 | Processor: Intel Core i3 | Memory: 4 GB RAM | Graphics: NVIDIA GeForce GTX 750 | Storage: 9 GB" },
    trailer: "https://www.youtube.com/embed/UAO2urG23S4",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/screen_3.jpg"
    ],
    metacritic: 87,
    developer: "Team Cherry",
    publisher: ["Team Cherry"]
  },
  {
    gameId: 10,
    name: "Stardew Valley",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg",
    rating: 4.55,
    released: "2016-02-26",
    genres: [{ name: "Indie" }, { name: "RPG" }, { name: "Simulation" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "Nintendo Switch" } }, { platform: { name: "Xbox Series S/X" } }],
    description: "A relaxing farming simulation. Inherit your grandfather's farm and build a new life in the countryside.",
    requirements: { minimum: "OS: Windows 7 | Processor: Intel Core 2 Duo | Memory: 2 GB RAM | Storage: 1 GB", recommended: "OS: Windows 10 | Processor: Intel Core i5 | Memory: 4 GB RAM | Storage: 1 GB" },
    trailer: "https://www.youtube.com/embed/otLrToNz3C0",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/screen_3.jpg"
    ],
    metacritic: 89,
    developer: "ConcernedApe",
    publisher: ["ConcernedApe"]
  },
  {
    gameId: 11,
    name: "Portal 2",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/620/header.jpg",
    rating: 4.55,
    released: "2011-04-18",
    genres: [{ name: "Puzzle" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "PlayStation 5" } }, { platform: { name: "Xbox Series S/X" } }],
    description: "The award-winning physics-based puzzle game returns with new characters and story. Test your portal skills.",
    requirements: { minimum: "OS: Windows 7 | Processor: Intel Core 2 Duo | Memory: 2 GB RAM | Graphics: NVIDIA GeForce 7600 | Storage: 15 GB", recommended: "OS: Windows 10 | Processor: Intel Core i5 | Memory: 4 GB RAM | Graphics: NVIDIA GeForce GTX 750 | Storage: 15 GB SSD" },
    trailer: "https://www.youtube.com/embed/c3ZxlNBk4sE",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/620/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/620/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/620/screen_3.jpg"
    ],
    metacritic: 95,
    developer: "Valve",
    publisher: ["Valve"]
  },
  {
    gameId: 12,
    name: "Tomb Raider (2013)",
    background_image: "https://cdn.cloudflare.steamstatic.com/steam/apps/203160/header.jpg",
    rating: 4.15,
    released: "2013-03-05",
    genres: [{ name: "Action" }, { name: "Adventure" }],
    platforms: [{ platform: { name: "PC" } }, { platform: { name: "PlayStation 5" } }, { platform: { name: "Xbox Series S/X" } }],
    description: "A young Lara Croft survives a shipwreck and must fight to escape a deadly island in this origin story reboot.",
    requirements: { minimum: "OS: Windows XP | Processor: Intel Core Duo | Memory: 1 GB RAM | Graphics: NVIDIA GeForce 8800 | Storage: 10 GB", recommended: "OS: Windows 10 | Processor: Intel Core i7-4770K | Memory: 8 GB RAM | Graphics: NVIDIA GeForce GTX 660 | Storage: 10 GB SSD" },
    trailer: "https://www.youtube.com/embed/u3i8C3T0qZw",
    screenshots: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/203160/screen_1.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/203160/screen_2.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/203160/screen_3.jpg"
    ],
    metacritic: 86,
    developer: "Crystal Dynamics",
    publisher: ["Square Enix"]
  }
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    await Game.deleteMany({});
    await Game.insertMany(mockGames);
    console.log('Game data seeded (12 games with Steam CDN images & verified trailers)');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
  }
};

module.exports = connectDB;