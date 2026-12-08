import type { QuizConfig } from "../types";

export const learningStyleQuiz: QuizConfig = {
  slug: "learning-style-test",
  name: "Learning Style Test",
  badge: "Work & Learning",
  category: "Work & Learning",
  h1: "What's Your Learning Style?",
  tagline: "12 questions to find out how your brain actually likes to learn.",
  cardHook: "Lectures, notes or just trying it? Let's see what sticks.",
  symbol: "📚",
  gradient: ["#A3E635", "#3F6212"],
  metaTitle: "Learning Style Test: What's Your Learning Style?",
  metaDescription:
    "Take this free 12-question learning style test to see if you're a visual, auditory or hands-on learner. Quick, fun and easy to share with your study group.",
  characters: [
    {
      id: "visual",
      name: "The Visual Learner",
      title: "show me, don't tell me",
      keywords: ["visual", "pattern-seeking", "observant"],
      description:
        "You remember what you saw, not what you heard: the diagram, the colour-coded slide, the face in the crowd. A good chart does more for you than three paragraphs ever could. You're living proof that a picture really is worth a thousand words.",
      quote: "draw it out for me.",
      symbol: "🖼️",
      gradient: ["#A3E635", "#4D7C0F"],
      buddy: "logical",
    },
    {
      id: "auditory",
      name: "The Listener",
      title: "learns by tuning in",
      keywords: ["listening", "verbal", "attentive"],
      description:
        "You understand things when someone says them out loud, especially if they say it twice. You catch the tone, the rhythm and the bit everyone else missed while they were writing notes. A good podcast can teach you more than a textbook ever will.",
      quote: "say it again, but slower.",
      symbol: "🎧",
      gradient: ["#FBBF24", "#92400E"],
      buddy: "social",
    },
    {
      id: "kinesthetic",
      name: "The Hands-On Learner",
      title: "learn by doing, not watching",
      keywords: ["hands-on", "restless", "practical"],
      description:
        "You need to touch it, build it, break it and put it back together. Sitting still through a lecture costs you more than it teaches you, and you've made peace with that. Your brain switches on the moment your hands do.",
      quote: "let me try it myself.",
      symbol: "🛠️",
      gradient: ["#FB923C", "#9A3412"],
      buddy: "experiential",
    },
    {
      id: "read-write",
      name: "The Note-Taker",
      title: "if i write it, i know it",
      keywords: ["organised", "textual", "precise"],
      description:
        "Your notes are famous — or at least they should be. You think in outlines, lists and neatly labelled sections, and rewriting something is how you make it yours. Hand you a blank page and a good pen and you're genuinely happy.",
      quote: "hold on, let me write that down.",
      symbol: "📝",
      gradient: ["#60A5FA", "#1E40AF"],
      buddy: "solitary",
    },
    {
      id: "logical",
      name: "The Logical Learner",
      title: "give me the why",
      keywords: ["analytical", "systematic", "curious"],
      description:
        "You need to understand the structure before you care about the story. Facts are fine, but the rule behind the facts is what makes it stick. You'll happily take something apart just to see how the pieces fit.",
      quote: "show me the pattern.",
      symbol: "🧩",
      gradient: ["#C084FC", "#6B21A8"],
      buddy: "visual",
    },
    {
      id: "social",
      name: "The Study Buddy",
      title: "better with company",
      keywords: ["collaborative", "chatty", "supportive"],
      description:
        "You learn best in conversation — explaining it, arguing about it, teaching it back to someone. A quiet room can feel like a wall, while a friend with a whiteboard feels like a door. You think out loud, and honestly, it works.",
      quote: "explain it to me and i'll get it.",
      symbol: "👥",
      gradient: ["#F472B6", "#9D174D"],
      buddy: "auditory",
    },
    {
      id: "solitary",
      name: "The Solo Learner",
      title: "quiet room, full focus",
      keywords: ["independent", "focused", "private"],
      description:
        "You need silence, a closed door and a clear stretch of time to really get somewhere. Group work isn't scary, it's just slower than the version in your head. You'd rather sit with a problem alone until it clicks than talk around it.",
      quote: "i'll figure it out alone, thanks.",
      symbol: "🕯️",
      gradient: ["#94A3B8", "#1E293B"],
      buddy: "read-write",
    },
    {
      id: "experiential",
      name: "The Trial-and-Error Learner",
      title: "learns by breaking things",
      keywords: ["experimental", "resilient", "curious"],
      description:
        "You learn by trying, failing, adjusting and trying again. Instructions are a suggestion, and the first attempt is never the real attempt. Every mistake is just data, which is why you get good at things fast — and messy in the meantime.",
      quote: "just let me break it first.",
      symbol: "🔬",
      gradient: ["#2DD4BF", "#115E59"],
      buddy: "kinesthetic",
    },
  ],
  questions: [
    {
      text: "You're learning a new app. How do you start?",
      isValue: true,
      options: [
        { text: "Watch the icons and figure out the layout first", scores: { visual: 2, logical: 1 } },
        { text: "Ask someone to walk me through it out loud", scores: { auditory: 2, social: 1 } },
        { text: "Click everything and see what happens", scores: { kinesthetic: 2, experiential: 1 } },
        { text: "Read the setup guide and take notes", scores: { "read-write": 2, solitary: 1 } },
      ],
    },
    {
      text: "A new topic lands on your desk. Your first instinct?",
      options: [
        { text: "Find something physical to practise with", scores: { kinesthetic: 2, experiential: 1 } },
        { text: "Make an outline before touching the material", scores: { "read-write": 2, solitary: 1 } },
        { text: "Look for the underlying rule or pattern", scores: { logical: 2, visual: 1 } },
        { text: "Find someone to talk it through with", scores: { social: 2, auditory: 1 } },
      ],
    },
    {
      text: "How do you know you've actually understood something?",
      options: [
        { text: "I can explain why it works, not just that it does", scores: { logical: 2, visual: 1 } },
        { text: "I can teach it back to someone else", scores: { social: 2, auditory: 1 } },
        { text: "I can sit with it quietly and rebuild it from scratch", scores: { solitary: 2, "read-write": 1 } },
        { text: "I've tried it in a real situation and it worked", scores: { experiential: 2, kinesthetic: 1 } },
      ],
    },
    {
      text: "Your study space looks like...",
      options: [
        { text: "A closed door, headphones, one drink and zero people", scores: { solitary: 2, "read-write": 1 } },
        { text: "A mess of half-finished experiments", scores: { experiential: 2, kinesthetic: 1 } },
        { text: "Colour-coded notes and diagrams on every wall", scores: { visual: 2, logical: 1 } },
        { text: "A podcast or lecture playing in the background", scores: { auditory: 2, social: 1 } },
      ],
    },
    {
      text: "What actually helps something stick in your memory?",
      isValue: true,
      options: [
        { text: "A diagram, a chart, or a really good colour-coded page", scores: { visual: 2, logical: 1 } },
        { text: "Hearing it said the right way, maybe twice", scores: { auditory: 2, social: 1 } },
        { text: "Doing it with my hands until it's muscle memory", scores: { kinesthetic: 2, experiential: 1 } },
        { text: "Writing it down in my own words", scores: { "read-write": 2, solitary: 1 } },
      ],
    },
    {
      text: "Group project or solo study — what honestly works better?",
      options: [
        { text: "Give me the practical task and let me move", scores: { kinesthetic: 2, experiential: 1 } },
        { text: "Send me the brief and let me write", scores: { "read-write": 2, solitary: 1 } },
        { text: "Give me the data and some quiet to think", scores: { logical: 2, visual: 1 } },
        { text: "Put me with people — talking is how I think", scores: { social: 2, auditory: 1 } },
      ],
    },
    {
      text: "You're stuck on something. What breaks the wall?",
      options: [
        { text: "Take it apart until I find the bit that doesn't fit", scores: { logical: 2, visual: 1 } },
        { text: "Say it out loud to someone, even if they know less", scores: { social: 2, auditory: 1 } },
        { text: "Walk away, sit alone, let it click at my own pace", scores: { solitary: 2, "read-write": 1 } },
        { text: "Try the wrong version a few times until it's right", scores: { experiential: 2, kinesthetic: 1 } },
      ],
    },
    {
      text: "Which comment about your learning feels most true?",
      isValue: true,
      options: [
        { text: "You never needed a study group", scores: { solitary: 2, "read-write": 1 } },
        { text: "You learn everything the hard way", scores: { experiential: 2, kinesthetic: 1 } },
        { text: "You remember faces, screenshots and diagrams", scores: { visual: 2, logical: 1 } },
        { text: "You remember things people said once, years ago", scores: { auditory: 2, social: 1 } },
      ],
    },
    {
      text: "A workshop gives you a manual and a demo. You...",
      options: [
        { text: "Watch the demo closely and screenshot the good bits", scores: { visual: 2, logical: 1 } },
        { text: "Listen to the instructor and ask follow-up questions", scores: { auditory: 2, social: 1 } },
        { text: "Skip to the practice part immediately", scores: { kinesthetic: 2, experiential: 1 } },
        { text: "Annotate the manual and summarise it later", scores: { "read-write": 2, solitary: 1 } },
      ],
    },
    {
      text: "How do you revise for something important?",
      options: [
        { text: "Rehearse it physically, over and over", scores: { kinesthetic: 2, experiential: 1 } },
        { text: "Rewrite my notes smaller and neater", scores: { "read-write": 2, solitary: 1 } },
        { text: "Make a system, a flowchart, a set of rules", scores: { logical: 2, visual: 1 } },
        { text: "Quiz a friend and let them quiz me back", scores: { social: 2, auditory: 1 } },
      ],
    },
    {
      text: "What's your biggest study frustration?",
      options: [
        { text: "When something is taught without a reason", scores: { logical: 2, visual: 1 } },
        { text: "When I have to learn in total silence", scores: { social: 2, auditory: 1 } },
        { text: "When people talk while I'm trying to think", scores: { solitary: 2, "read-write": 1 } },
        { text: "When there's no chance to practise", scores: { experiential: 2, kinesthetic: 1 } },
      ],
    },
    {
      text: "Which compliment would you most want as a learner?",
      isValue: true,
      options: [
        { text: "You're so self-directed", scores: { solitary: 2, "read-write": 1 } },
        { text: "You're not afraid to get it wrong", scores: { experiential: 2, kinesthetic: 1 } },
        { text: "You notice things other people miss", scores: { visual: 2, logical: 1 } },
        { text: "You really listen", scores: { auditory: 2, social: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this learning style test scientifically accurate?",
      answer:
        "Not really — it's a fun, simplified take on study habits, not an official educational or psychological assessment. Most people use a mix of styles depending on the subject, so treat your result as inspiration, not a rule.",
    },
    {
      question: "How many questions is it, and how long does it take?",
      answer:
        "Twelve quick multiple-choice questions, about two minutes. Answer for how you actually study, not how you think you should.",
    },
    {
      question: "How is my learning style scored?",
      answer:
        "Each option adds points to one or two styles, with your strongest match worth double. The style with the most points wins, and a few value questions settle any ties before your match percentage appears.",
    },
    {
      question: "What does 'The Visual Learner' actually mean?",
      answer:
        "Each result is a study vibe, not a fixed ability. The Visual Learner picks things up through images, layouts and diagrams; other results lean on listening, doing, notes or discussion. Plenty of people are a blend of two or three.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Yes — retake it as often as you like, download your result card in four themes, copy the text, or share it to X and Pinterest. It's a fun one to compare with your study group.",
    },
  ],
  related: ["work-style-test", "leadership-style-test", "decision-making-style-test"],
};
