export interface Beat {
  id: number;
  title: string;
  content: string[];
  duration?: number;
}

export const narrativeBeats: Beat[] = [
  {
    id: 0,
    title: "My Dearest Mommy",
    content: [
      "On this Valentine's Day, I want you to know that you are the light of my life, the beat of my heart, and the reason I smile every single day.",
      "This journey through time and space is dedicated to you, to celebrate the incredible person you are and the profound love we share."
    ]
  },
  {
    id: 1,
    title: "Your Importance in My Life",
    content: [
      "You are not just my partner; you are my best friend, my confidant, and my greatest supporter. Every moment with you is a treasure I hold close to my heart.",
      "Your kindness, your strength, and your beautiful soul inspire me to be a better person every day. You make the ordinary extraordinary, and the impossible possible.",
      "In your presence, I find peace. In your smile, I find joy. In your love, I find home."
    ]
  },
  {
    id: 2,
    title: "How Much I Love You",
    content: [
      "Words cannot fully capture the depth of my love for you. It's in every sunrise we share, every laugh we exchange, and every dream we build together.",
      "I love you more than all the stars in the sky, deeper than the ocean, and more endlessly than time itself.",
      "You are my forever, my always, and my everything. Thank you for choosing me, for loving me, and for being the most amazing person I've ever known."
    ]
  },
  {
    id: 3,
    title: "Forever Yours",
    content: [
      "As we continue this beautiful journey together, know that my love for you grows stronger with each passing day.",
      "Happy Valentine's Day, my darling Mommy. You are loved beyond measure, cherished beyond words, and treasured beyond time.",
      "With all my heart, now and forever. ♥"
    ]
  }
];
