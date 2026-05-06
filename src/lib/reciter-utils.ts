export function formatReciterName(name: string): string {
  if (!name) return "";
  return name
    .replace(/__/g, " ")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((word) => {
      // Handle special cases like Al-, El-, etc.
      if (word.toLowerCase().startsWith("al")) {
        return "Al-" + word.slice(2).charAt(0).toUpperCase() + word.slice(3).toLowerCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ")
    .replace(/Al-L/g, "Al-") // Fix Al-L cases if any
    .replace(/Al- /g, "Al-")
    .trim();
}

// Map common names/substrings to MP3Quran IDs
const RECITER_ID_MAP: Record<string, number> = {
  alafasy: 123,
  alafasi: 123,
  shatree: 4,
  shatri: 4,
  ajamy: 14,
  ajmi: 14,
  husary: 17,
  hudhaify: 21,
  muaiqly: 22,
  minshawi: 112,
  ayyoub: 20,
  jibreel: 111,
  sudais: 28,
  shuraym: 31,
  shuraim: 31,
  dosari: 92,
  dosary: 92,
  albanna: 132, // Mahmoud Ali Al-Banna
  banna: 132,
  al_sheim: 279, // Abdelaziz Sheim
  sheim: 279,
};

export function getReciterImage(name: string): string {
  if (!name) return "/placeholder-qari.jpg";

  const lowerName = name.toLowerCase();
  let foundId: number | null = null;

  for (const [key, id] of Object.entries(RECITER_ID_MAP)) {
    if (lowerName.includes(key)) {
      foundId = id;
      break;
    }
  }

  if (foundId) {
    return `https://www.mp3quran.net/images/reciters/${foundId}.jpg`;
  }

  // Fallback: Use a high-quality placeholder or avatar generator
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    formatReciterName(name)
  )}&background=0D0D0D&color=fff&size=512&font-size=0.33`;
}
