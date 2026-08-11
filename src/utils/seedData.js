import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const SEED_GAMES = [
  {
    title: "Cyberpunk 2077",
    type: "PC Game",
    genre: "Action RPG",
    badge: "Premium",
    size: "70 GB",
    version: "2.12",
    downloads: "1M+",
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?q=80&w=1000&auto=format&fit=crop",
    screenshots: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop, https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop",
    driveLink: "https://drive.google.com/example-cyberpunk",
    description: "Cyberpunk 2077 is an open-world, action-adventure RPG set in the megalopolis of Night City, where you play as a cyberpunk mercenary wrapped up in a do-or-die fight for survival. Improved and featuring all-new free additional content, customize your character and playstyle as you take on jobs, build a reputation, and unlock upgrades.",
    developer: "CD PROJEKT RED",
    publisher: "CD PROJEKT RED",
    releaseDate: "Dec 10, 2020",
    sysOs: "Windows 10 64-bit",
    sysProcessor: "Core i7-6700 or Ryzen 5 1600",
    sysMemory: "12 GB RAM",
    sysGraphics: "GeForce GTX 1060 6GB",
    sysStorage: "70 GB SSD",
  },
  {
    title: "Genshin Impact",
    type: "APK",
    genre: "Action RPG",
    badge: "Editor's Choice",
    size: "3.5 GB",
    version: "4.5.0",
    downloads: "50M+",
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1614294149010-950b698f72c0?q=80&w=1000&auto=format&fit=crop",
    screenshots: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?q=80&w=800&auto=format&fit=crop",
    driveLink: "https://drive.google.com/example-genshin",
    description: "Step into Teyvat, a vast world teeming with life and flowing with elemental energy. You and your sibling arrived here from another world. Separated by an unknown god, stripped of your powers, and cast into a deep slumber, you now awake to a world very different from when you first arrived.",
    developer: "COGNOSPHERE PTE. LTD.",
    publisher: "COGNOSPHERE PTE. LTD.",
    releaseDate: "Sep 28, 2020",
    sysOs: "Android 8.0+",
    sysProcessor: "Snapdragon 845 / Kirin 810",
    sysMemory: "4 GB RAM",
    sysGraphics: "Adreno 630",
    sysStorage: "30 GB",
  },
  {
    title: "Call of Duty: Mobile",
    type: "APK",
    genre: "Shooter",
    badge: "Trending",
    size: "2.1 GB",
    version: "1.0.43",
    downloads: "100M+",
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1000&auto=format&fit=crop",
    screenshots: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop, https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    driveLink: "https://drive.google.com/example-codm",
    description: "CALL OF DUTY® you know and love now on your mobile device. With classic multiplayer modes such as Team Deathmatch, Domination, and Kill-Confirmed on iconic maps such as Shipment, Raid, and Standoff, as well as 100 player Battle Royale, CALL OF DUTY®: MOBILE has it all!",
    developer: "TiMi Studio Group",
    publisher: "Activision Publishing, Inc.",
    releaseDate: "Oct 1, 2019",
    sysOs: "Android 5.1+",
    sysProcessor: "Snapdragon 625",
    sysMemory: "2 GB RAM",
    sysGraphics: "Adreno 506",
    sysStorage: "15 GB",
  },
  {
    title: "Stardew Valley",
    type: "PC Game",
    genre: "Simulation",
    badge: "Indie Gem",
    size: "500 MB",
    version: "1.6.3",
    downloads: "20M+",
    rating: 5.0,
    imageUrl: "https://images.unsplash.com/photo-1595318285526-9fdfc41865c3?q=80&w=1000&auto=format&fit=crop",
    screenshots: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    driveLink: "https://drive.google.com/example-stardew",
    description: "You've inherited your grandfather's old farm plot in Stardew Valley. Armed with hand-me-down tools and a few coins, you set out to begin your new life. Can you learn to live off the land and turn these overgrown fields into a thriving home?",
    developer: "ConcernedApe",
    publisher: "ConcernedApe",
    releaseDate: "Feb 26, 2016",
    sysOs: "Windows Vista or greater",
    sysProcessor: "2 Ghz",
    sysMemory: "2 GB RAM",
    sysGraphics: "256 mb video memory, shader model 3.0+",
    sysStorage: "500 MB",
  }
];

export async function seedDatabase() {
  try {
    for (const game of SEED_GAMES) {
      await addDoc(collection(db, 'games'), {
        ...game,
        createdAt: serverTimestamp(),
      });
    }
    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}
