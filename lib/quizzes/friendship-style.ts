import type { QuizConfig } from "../types";

export const friendshipStyleQuiz: QuizConfig = {
  slug: "friendship-style-quiz",
  name: "Friendship Style Quiz",
  badge: "Relationships",
  category: "Relationships",
  h1: "What Kind of Friend Are You? Quiz",
  tagline: "12 questions to find out what kind of friend you are when it matters.",
  cardHook: "Your group chat already has a theory. Let's settle it.",
  symbol: "🫶",
  gradient: ["#FBBF24", "#B45309"],
  metaTitle: "Friendship Style Quiz: What Kind of Friend Are You?",
  metaDescription:
    "Take this free 12-question friendship style quiz to see if you're the anchor, the hype friend or the chaos gremlin. Fun, fast and very shareable.",
  characters: [
    {
      id: "the-anchor",
      name: "The Anchor",
      title: "steady, always there",
      keywords: ["reliable", "grounding", "loyal"],
      description:
        "You're the friend who shows up on a random Tuesday, not just the birthday. People bring you their messy 1 a.m. thoughts because you never flinch and you never repeat them. Your kind of love is quiet, steady and extremely hard to find.",
      quote: "you can breathe. i'm here.",
      symbol: "⚓",
      gradient: ["#FBBF24", "#92400E"],
      buddy: "low-maintenance",
    },
    {
      id: "adventure-buddy",
      name: "The Adventure Buddy",
      title: "say yes, pack later",
      keywords: ["spontaneous", "bold", "fun"],
      description:
        "You're the 'what if we just went?' friend — the one who turns a boring weekend into a story. You collect experiences the way other people collect savings, and you always bring someone along. Caution is a rumour you've heard about.",
      quote: "book the ticket. figure it out later.",
      symbol: "🗺️",
      gradient: ["#FB923C", "#9A3412"],
      buddy: "chaos-gremlin",
    },
    {
      id: "therapist-friend",
      name: "The Therapist Friend",
      title: "full-time listener, zero judgment",
      keywords: ["empathetic", "patient", "safe"],
      description:
        "You're the 2 a.m. voice note, the no-judgment safe zone, the one who remembers what someone said three months ago. You listen with your whole body and somehow make people feel less alone. Just remember you're allowed to need someone too.",
      quote: "tell me everything. start anywhere.",
      symbol: "🌿",
      gradient: ["#34D399", "#065F46"],
      buddy: "deep-talker",
    },
    {
      id: "chaos-gremlin",
      name: "The Chaos Gremlin",
      title: "unhinged in the best way",
      keywords: ["wild", "funny", "unpredictable"],
      description:
        "You're the friend who turns a quiet dinner into a story nobody can tell without laughing. You say the unhinged thing, suggest the bad idea, and somehow make it a night. Underneath the chaos, you're paying more attention than you let on.",
      quote: "it's only a bad idea if we survive it.",
      symbol: "😈",
      gradient: ["#F472B6", "#9D174D"],
      buddy: "adventure-buddy",
    },
    {
      id: "low-maintenance",
      name: "The Low-Maintenance One",
      title: "no drama, just vibes",
      keywords: ["chill", "easy", "honest"],
      description:
        "You can go three months without a text and pick up mid-sentence like it was yesterday. You don't need constant plans or constant proof, and you never make people feel guilty for disappearing. Honestly, everyone should have one of you.",
      quote: "no update needed. we're good.",
      symbol: "🍃",
      gradient: ["#A3E635", "#3F6212"],
      buddy: "the-anchor",
    },
    {
      id: "group-mom",
      name: "The Group Mom",
      title: "has snacks and a plan",
      keywords: ["caring", "organised", "protective"],
      description:
        "You're the one with the charger, the painkillers, the spare key and the group chat called 'text me when you're home.' You plan the trip, book the table and quietly make sure nobody gets left behind. People tease you, then rely on you completely.",
      quote: "text me when you're home.",
      symbol: "🧸",
      gradient: ["#FCA5A5", "#9F1239"],
      buddy: "hype-friend",
    },
    {
      id: "hype-friend",
      name: "The Hype Friend",
      title: "your loudest cheerleader",
      keywords: ["supportive", "energetic", "positive"],
      description:
        "You're the friend who replies 'DO IT' before finishing the message. You remember every win, big or small, and you celebrate like it's your own. You've never once let someone talk themselves out of their potential on your watch.",
      quote: "you're not too much. they're too little.",
      symbol: "📣",
      gradient: ["#F87171", "#B91C1C"],
      buddy: "group-mom",
    },
    {
      id: "deep-talker",
      name: "The Deep Talker",
      title: "small talk is a warm-up",
      keywords: ["thoughtful", "curious", "honest"],
      description:
        "You'd rather ask one real question than ten polite ones. You're the friend who notices the thing under the thing and waits for it to surface. Small talk is just the warm-up, and you're always ready for the actual conversation.",
      quote: "let's skip the small talk.",
      symbol: "🌌",
      gradient: ["#A5B4FC", "#4338CA"],
      buddy: "therapist-friend",
    },
  ],
  questions: [
    {
      text: "Your friend calls at 11 p.m. in a full spiral. What's your first move?",
      isValue: true,
      options: [
        { text: "Pick up on the first ring and just listen until they're calm", scores: { "the-anchor": 2, "low-maintenance": 1 } },
        { text: "Offer to drive over, bring snacks and fix the night", scores: { "adventure-buddy": 2, "chaos-gremlin": 1 } },
        { text: "Ask the one question that gets to the real thing", scores: { "therapist-friend": 2, "deep-talker": 1 } },
        { text: "Make them laugh first, then we'll deal with it", scores: { "chaos-gremlin": 2, "adventure-buddy": 1 } },
      ],
    },
    {
      text: "Pick the group-chat energy you actually bring.",
      options: [
        { text: "The long, kind reply nobody else sends", scores: { "therapist-friend": 2, "deep-talker": 1 } },
        { text: "The voice note that derails everything", scores: { "chaos-gremlin": 2, "adventure-buddy": 1 } },
        { text: "The meme reaction and nothing else", scores: { "low-maintenance": 2, "the-anchor": 1 } },
        { text: "The 'who's driving, what time, did you eat?'", scores: { "group-mom": 2, "hype-friend": 1 } },
      ],
    },
    {
      text: "Your ideal Saturday with friends looks like...",
      options: [
        { text: "Everyone shows up late, nothing is scheduled, it's perfect", scores: { "low-maintenance": 2, "the-anchor": 1 } },
        { text: "A plan with a list, a timeline and a snack bag", scores: { "group-mom": 2, "hype-friend": 1 } },
        { text: "Getting ready together, shouting, too many photos", scores: { "hype-friend": 2, "group-mom": 1 } },
        { text: "One long conversation that goes past midnight", scores: { "deep-talker": 2, "therapist-friend": 1 } },
      ],
    },
    {
      text: "A friend is about to make a huge, risky decision. You...",
      options: [
        { text: "Tell them it's the best idea they've ever had", scores: { "hype-friend": 2, "group-mom": 1 } },
        { text: "Ask what they actually want, under all the noise", scores: { "deep-talker": 2, "therapist-friend": 1 } },
        { text: "Say you'll be there either way, and mean it", scores: { "the-anchor": 2, "low-maintenance": 1 } },
        { text: "Ask if there's room for one more in the plan", scores: { "adventure-buddy": 2, "chaos-gremlin": 1 } },
      ],
    },
    {
      text: "What makes someone a great friend to you?",
      isValue: true,
      options: [
        { text: "They show up on the ordinary days, not just the big ones", scores: { "the-anchor": 2, "low-maintenance": 1 } },
        { text: "They're always up for something they've never tried", scores: { "adventure-buddy": 2, "chaos-gremlin": 1 } },
        { text: "They can hear the truth without making it about them", scores: { "therapist-friend": 2, "deep-talker": 1 } },
        { text: "They make the boring parts of life feel ridiculous", scores: { "chaos-gremlin": 2, "adventure-buddy": 1 } },
      ],
    },
    {
      text: "You're the friend people call when they need...",
      options: [
        { text: "To be heard and not fixed", scores: { "therapist-friend": 2, "deep-talker": 1 } },
        { text: "A distraction from their own brain", scores: { "chaos-gremlin": 2, "adventure-buddy": 1 } },
        { text: "Zero pressure to perform or explain", scores: { "low-maintenance": 2, "the-anchor": 1 } },
        { text: "Someone to handle the practical stuff", scores: { "group-mom": 2, "hype-friend": 1 } },
      ],
    },
    {
      text: "How do you show love?",
      options: [
        { text: "Not making a big deal out of it, but staying", scores: { "low-maintenance": 2, "the-anchor": 1 } },
        { text: "Remembering their allergies, deadlines and exes", scores: { "group-mom": 2, "hype-friend": 1 } },
        { text: "Screaming their wins from the roof", scores: { "hype-friend": 2, "group-mom": 1 } },
        { text: "Asking the question everyone else skips", scores: { "deep-talker": 2, "therapist-friend": 1 } },
      ],
    },
    {
      text: "Which friendship dealbreaker hits hardest?",
      isValue: true,
      options: [
        { text: "They never celebrate your wins", scores: { "hype-friend": 2, "group-mom": 1 } },
        { text: "They stay on the surface forever", scores: { "deep-talker": 2, "therapist-friend": 1 } },
        { text: "They vanish every time life gets heavy", scores: { "the-anchor": 2, "low-maintenance": 1 } },
        { text: "They say no to everything and call it being safe", scores: { "adventure-buddy": 2, "chaos-gremlin": 1 } },
      ],
    },
    {
      text: "A new person joins your friend group. You...",
      options: [
        { text: "Make sure they feel included from minute one", scores: { "the-anchor": 2, "low-maintenance": 1 } },
        { text: "Ask them the weirdest question I can think of", scores: { "adventure-buddy": 2, "chaos-gremlin": 1 } },
        { text: "Notice if they look uncomfortable and check in", scores: { "therapist-friend": 2, "deep-talker": 1 } },
        { text: "Adopt them into the chaos immediately", scores: { "chaos-gremlin": 2, "adventure-buddy": 1 } },
      ],
    },
    {
      text: "Your phone is at 1% and you have one text left. Who gets it?",
      options: [
        { text: "The one who always picks up", scores: { "therapist-friend": 2, "deep-talker": 1 } },
        { text: "The one who will make dying funny", scores: { "chaos-gremlin": 2, "adventure-buddy": 1 } },
        { text: "The one who won't mind if I go quiet", scores: { "low-maintenance": 2, "the-anchor": 1 } },
        { text: "The one who will ask where I am and send help", scores: { "group-mom": 2, "hype-friend": 1 } },
      ],
    },
    {
      text: "You and a friend disagree. You...",
      options: [
        { text: "Let it go — it's not worth losing the ease", scores: { "low-maintenance": 2, "the-anchor": 1 } },
        { text: "Try to find a fix that works for everyone", scores: { "group-mom": 2, "hype-friend": 1 } },
        { text: "Defend them to everyone anyway, argue later", scores: { "hype-friend": 2, "group-mom": 1 } },
        { text: "Want to actually talk it through, even if it's awkward", scores: { "deep-talker": 2, "therapist-friend": 1 } },
      ],
    },
    {
      text: "What do you secretly hope your friends say about you?",
      isValue: true,
      options: [
        { text: "They make everything more fun", scores: { "hype-friend": 2, "group-mom": 1 } },
        { text: "They see me — actually see me", scores: { "deep-talker": 2, "therapist-friend": 1 } },
        { text: "They've never once let me down", scores: { "the-anchor": 2, "low-maintenance": 1 } },
        { text: "They're the reason I tried half the things I did", scores: { "adventure-buddy": 2, "chaos-gremlin": 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this friendship style quiz scientifically accurate?",
      answer:
        "Not even a little — and that's the point. It's a playful way to think about how you show up for people, not a clinical assessment or a label you have to keep. Have fun with it, then go text your friends.",
    },
    {
      question: "How many questions is it, and how long does it take?",
      answer:
        "Twelve quick multiple-choice questions, about two minutes. There are no right answers — go with your first instinct and don't overthink it.",
    },
    {
      question: "How does the scoring work?",
      answer:
        "Each option adds points to one or two friend types, with your strongest match worth double. The type with the most points wins, and a few value questions settle any ties. Your result also comes with a match percentage.",
    },
    {
      question: "What does 'The Anchor' actually mean?",
      answer:
        "Each result is a friendship vibe, not a job title. The Anchor, for example, is the steady, always-there type — the one people count on when life gets loud. Yours might be completely different, and that's fine.",
    },
    {
      question: "Can I retake the quiz or share my result?",
      answer:
        "Yes — retake it any time, download your result card in four themes, copy the result text, or share it straight to X and Pinterest. Comparing results with your group chat is highly encouraged.",
    },
  ],
  related: ["love-style-test", "communication-style-test", "attachment-style-test"],
};
