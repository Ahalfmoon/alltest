import type { QuizConfig } from "../types";

export const emoQuiz: QuizConfig = {
  slug: "emo-test",
  name: "Emo Test",
  badge: "Just for fun",
  category: "Personality & Vibes",
  h1: "How Emo Are You, Really?",
  tagline: "12 questions to find out how much emo lives in your playlist — and your heart.",
  cardHook: "Sunshine with a sad playlist, or fully midnight? Let's see.",
  symbol: "🌧️",
  gradient: ["#64748B", "#0F172A"],
  metaTitle: "Emo Test: How Emo Are You, Really? (Fun 2-Min Quiz)",
  metaDescription:
    "Take this free emo test to find your exact brand of emo — from sunshine soul to midnight champion. Twelve quick questions, one shareable result you'll want to post.",
  characters: [
    {
      id: "sunshine",
      name: "The Sunshine Soul",
      title: "light even on grey days",
      keywords: ["warm", "optimistic", "grounded"],
      description:
        "You like the sad songs, but you don't live in them. Your emo is a two-minute visit, not a permanent address — you feel the mood, then you open the curtains and get on with your day. Your emo peak hour is roughly never, maybe 4pm on a rainy Sunday, and even then it's brief.",
      quote: "sad songs, happy life.",
      symbol: "🌞",
      gradient: ["#FBBF24", "#D97706"],
      buddy: "full-emo",
    },
    {
      id: "soft-emo",
      name: "The Soft Emo",
      title: "a little sad, mostly soft",
      keywords: ["gentle", "sensitive", "warm"],
      description:
        "You don't do dramatic — you do a quiet ache and a nice cup of tea. Your emo shows up as a playlist, a long look out the window, and a text you rewrite four times. Your emo peak hour is early evening, when the day slows down and the feelings finally catch up.",
      quote: "not sad, just soft.",
      symbol: "🌦️",
      gradient: ["#A5B4FC", "#4C1D95"],
      buddy: "midnight-emo-champion",
    },
    {
      id: "midnight-thinker",
      name: "The Midnight Thinker",
      title: "overthinking as a lifestyle",
      keywords: ["reflective", "deep", "restless"],
      description:
        "Your emo is less a playlist and more a 1am philosophy seminar inside your own head. You revisit old conversations, old versions of yourself, and the thing you should have said. Your emo peak hour is midnight to 2am, when every memory gets its own spotlight.",
      quote: "it's not that deep. it's deeper.",
      symbol: "🌌",
      gradient: ["#818CF8", "#312E81"],
      buddy: "nostalgic-emo",
    },
    {
      id: "playlist-sad",
      name: "The Playlist Sad Girl-Boy",
      title: "feelings, but make it a soundtrack",
      keywords: ["aesthetic", "musical", "expressive"],
      description:
        "You process everything through a perfectly curated queue. Happy, sad, in-between — there's a song for it, and you've already built the playlist. Your emo peak hour is whenever the bridge hits, which is to say unpredictably and often.",
      quote: "the song knew first.",
      symbol: "🎧",
      gradient: ["#F472B6", "#831843"],
      buddy: "main-character-melancholy",
    },
    {
      id: "main-character-melancholy",
      name: "The Main Character Melancholy",
      title: "the plot is tragic, the fit is great",
      keywords: ["dramatic", "creative", "self-aware"],
      description:
        "You experience your life with a soundtrack and a slight slow-motion filter. A walk home becomes a montage; a bad day becomes character development. Your emo peak hour is golden hour, filmed from the window of a moving bus.",
      quote: "it's giving emotional damage, beautifully.",
      symbol: "🎬",
      gradient: ["#C084FC", "#5B21B6"],
      buddy: "playlist-sad",
    },
    {
      id: "nostalgic-emo",
      name: "The Nostalgic Emo",
      title: "stuck in the best year",
      keywords: ["nostalgic", "loyal", "sentimental"],
      description:
        "Your emo lives in the past, and honestly, it was a great year. One song from 2014 and you're right back there, feelings and all, with no intention of leaving. Your emo peak hour is the exact minute an old favourite shuffles on.",
      quote: "they don't make feelings like they used to.",
      symbol: "📼",
      gradient: ["#FDBA74", "#9A3412"],
      buddy: "midnight-thinker",
    },
    {
      id: "full-emo",
      name: "The Fully Emo",
      title: "black hoodie, full heart",
      keywords: ["intense", "honest", "dramatic"],
      description:
        "You're not performing it — this is just how you feel, all the time, in high definition. The hoodie, the headphones, the honesty: it's a whole aesthetic and a whole personality. Your emo peak hour is all of them, and you wouldn't have it any other way.",
      quote: "i'm not okay and that's the aesthetic.",
      symbol: "🖤",
      gradient: ["#94A3B8", "#0F172A"],
      buddy: "sunshine",
    },
    {
      id: "midnight-emo-champion",
      name: "The Midnight Emo Champion",
      title: "fine by day, feral by night",
      keywords: ["nocturnal", "intense", "hidden"],
      description:
        "You hold it together beautifully in daylight — then the clock strikes twelve and the whole feeling returns. You're the plot twist in your own story, every single night. Your emo peak hour is 12am to 3am, undefeated, defending your title.",
      quote: "i'm fine. it's just midnight.",
      symbol: "🌙",
      gradient: ["#7C3AED", "#1E1B4B"],
      buddy: "soft-emo",
    },
  ],
  questions: [
    {
      text: "It's 11pm and a sad song comes on. What do you do?",
      isValue: true,
      options: [
        { text: "Skip it — I need my sleep and my peace", scores: { sunshine: 2, "soft-emo": 1 } },
        { text: "Let it play, feel it for a minute, then move on", scores: { "soft-emo": 2, "midnight-thinker": 1 } },
        { text: "Suddenly I'm rethinking a conversation from 2019", scores: { "midnight-thinker": 2, "playlist-sad": 1 } },
        { text: "Add it to the 47-song sad playlist immediately", scores: { "playlist-sad": 2, "main-character-melancholy": 1 } },
      ],
    },
    {
      text: "What does your emo look like on a normal Tuesday?",
      options: [
        { text: "Staring out a bus window like the credits are rolling", scores: { "main-character-melancholy": 2, "nostalgic-emo": 1 } },
        { text: "Replaying a song from 2014 and feeling things", scores: { "nostalgic-emo": 2, "full-emo": 1 } },
        { text: "Black hoodie, headphones, zero eye contact", scores: { "full-emo": 2, "midnight-emo-champion": 1 } },
        { text: "Fine all day, in shambles by 1am", scores: { "midnight-emo-champion": 2, sunshine: 1 } },
      ],
    },
    {
      text: "Your friends would describe your energy as...",
      options: [
        { text: "The human equivalent of a warm lamp", scores: { sunshine: 2, "soft-emo": 1 } },
        { text: "Soft-spoken but secretly deep", scores: { "soft-emo": 2, "midnight-thinker": 1 } },
        { text: "Always thinking three layers deeper", scores: { "midnight-thinker": 2, "playlist-sad": 1 } },
        { text: "A walking sad playlist with good taste", scores: { "playlist-sad": 2, "main-character-melancholy": 1 } },
      ],
    },
    {
      text: "Pick your ideal rainy afternoon.",
      options: [
        { text: "Café window, one coffee, staring into the rain", scores: { "main-character-melancholy": 2, "nostalgic-emo": 1 } },
        { text: "Old photos, old songs, old feelings", scores: { "nostalgic-emo": 2, "full-emo": 1 } },
        { text: "Curtains closed, phone off, soup optional", scores: { "full-emo": 2, "midnight-emo-champion": 1 } },
        { text: "Totally fine until the rain hits, then it's over", scores: { "midnight-emo-champion": 2, sunshine: 1 } },
      ],
    },
    {
      text: "What actually makes you emotional?",
      isValue: true,
      options: [
        { text: "Honestly? Little victories and good news", scores: { sunshine: 2, "soft-emo": 1 } },
        { text: "A kind message when I least expect it", scores: { "soft-emo": 2, "midnight-thinker": 1 } },
        { text: "Realising how much I've changed", scores: { "midnight-thinker": 2, "playlist-sad": 1 } },
        { text: "A bridge in a song that hits way too hard", scores: { "playlist-sad": 2, "main-character-melancholy": 1 } },
      ],
    },
    {
      text: "How do you handle a genuinely bad day?",
      options: [
        { text: "Narrate it like it's my origin story", scores: { "main-character-melancholy": 2, "nostalgic-emo": 1 } },
        { text: "Return to the music that raised me", scores: { "nostalgic-emo": 2, "full-emo": 1 } },
        { text: "Disappear into my room and my thoughts", scores: { "full-emo": 2, "midnight-emo-champion": 1 } },
        { text: "Hold it together until I'm alone at night", scores: { "midnight-emo-champion": 2, sunshine: 1 } },
      ],
    },
    {
      text: "Your camera roll is mostly...",
      options: [
        { text: "Sunsets, friends, and food I was happy about", scores: { sunshine: 2, "soft-emo": 1 } },
        { text: "Sky photos and one blurry selfie I actually like", scores: { "soft-emo": 2, "midnight-thinker": 1 } },
        { text: "Screenshots of quotes I felt a little too much", scores: { "midnight-thinker": 2, "playlist-sad": 1 } },
        { text: "Tickets, lyrics, and blurry concert lights", scores: { "playlist-sad": 2, "main-character-melancholy": 1 } },
      ],
    },
    {
      text: "What's your most undeniable emo habit?",
      isValue: true,
      options: [
        { text: "Walking dramatically in the rain, unbothered", scores: { "main-character-melancholy": 2, "nostalgic-emo": 1 } },
        { text: "Rewatching the same comfort show from 2015", scores: { "nostalgic-emo": 2, "full-emo": 1 } },
        { text: "Writing long paragraphs I never send", scores: { "full-emo": 2, "midnight-emo-champion": 1 } },
        { text: "Feeling totally fine, then crying at midnight", scores: { "midnight-emo-champion": 2, sunshine: 1 } },
      ],
    },
    {
      text: "Someone asks 'are you okay?' Your honest answer is...",
      options: [
        { text: "Yeah, actually — I'm good", scores: { sunshine: 2, "soft-emo": 1 } },
        { text: "Mostly, just a little tired", scores: { "soft-emo": 2, "midnight-thinker": 1 } },
        { text: "Define okay, philosophically", scores: { "midnight-thinker": 2, "playlist-sad": 1 } },
        { text: "The song will explain it", scores: { "playlist-sad": 2, "main-character-melancholy": 1 } },
      ],
    },
    {
      text: "Pick the lyric energy that matches you.",
      options: [
        { text: "I'm the main character and the plot is tragic", scores: { "main-character-melancholy": 2, "nostalgic-emo": 1 } },
        { text: "Nothing hits like a song from 2013", scores: { "nostalgic-emo": 2, "full-emo": 1 } },
        { text: "Leave me alone, but also please stay", scores: { "full-emo": 2, "midnight-emo-champion": 1 } },
        { text: "I'm fine at noon, unwell at 12am", scores: { "midnight-emo-champion": 2, sunshine: 1 } },
      ],
    },
    {
      text: "Which compliment feels most like you?",
      options: [
        { text: "You make everything lighter", scores: { sunshine: 2, "soft-emo": 1 } },
        { text: "You feel things so gently", scores: { "soft-emo": 2, "midnight-thinker": 1 } },
        { text: "You think about things nobody else does", scores: { "midnight-thinker": 2, "playlist-sad": 1 } },
        { text: "Your taste is a whole personality", scores: { "playlist-sad": 2, "main-character-melancholy": 1 } },
      ],
    },
    {
      text: "Last one: be honest, what's your emo peak hour?",
      isValue: true,
      options: [
        { text: "Golden hour, but make it tragic", scores: { "main-character-melancholy": 2, "nostalgic-emo": 1 } },
        { text: "Whatever hour a 2014 song comes on", scores: { "nostalgic-emo": 2, "full-emo": 1 } },
        { text: "Any hour, honestly. It's a lifestyle", scores: { "full-emo": 2, "midnight-emo-champion": 1 } },
        { text: "12am to 3am, without fail", scores: { "midnight-emo-champion": 2, sunshine: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this emo test accurate?",
      answer:
        "It is a fun, for-entertainment quiz — not a psychological assessment and definitely not a label. It's a light way to laugh at your own playlists, not a diagnosis of anything.",
    },
    {
      question: "How many questions is this test, and how long does it take?",
      answer:
        "Twelve multiple-choice questions, and it takes about two minutes. Go with your first instinct — there are no wrong answers, only different flavours of emo.",
    },
    {
      question: "How does the scoring work?",
      answer:
        "Each answer quietly adds points to one or two emo types. The type with the highest total becomes your result, with a few value questions helping to break any ties.",
    },
    {
      question: "What does my result mean?",
      answer:
        "Your result is a playful snapshot of how you process feelings — your level of emo, your vibe, and your peak hour. It's for fun, so enjoy it and don't take it too seriously.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — you can retake it any time, download your result card in four themes, copy your result text, or share it to X and Pinterest.",
    },
  ],
  related: ["stress-test", "superpower-test", "seven-sins-test"],
};
