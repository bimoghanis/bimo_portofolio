/* Achievements in 解放 mode. Progress stays in this browser (localStorage). */
export const achievementDefs = [
  { id: "first", jp: "初陣", title: "First Steps", desc: "Entered 解放 mode." },
  { id: "explorer", jp: "踏破", title: "Explorer", desc: "Opened all five screens." },
  { id: "briefing", jp: "任務把握", title: "Fully Briefed", desc: "Read every mission." },
  { id: "keen", jp: "目利き", title: "Keen Eye", desc: "Inspected five projects in the Arsenal." },
  { id: "verified", jp: "証明", title: "Verified", desc: "Opened a certificate to check it." },
  { id: "recruiter", jp: "勧誘", title: "Recruiter Mode", desc: "Downloaded the CV or reached out." },
  { id: "secret", jp: "秘技", title: "Secret Technique", desc: "Unleashed the hidden move.", hint: "Some things charge up if you hold them." },
  { id: "gamer", jp: "達人", title: "Controller Master", desc: "Played with a gamepad.", hint: "Try a different kind of controller." },
];

const storageKey = "kaiho-achievements";

export function loadAchievements() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

export function saveAchievements(set) {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...set]));
  } catch {
    /* Progress just won't persist in this browser. */
  }
}
