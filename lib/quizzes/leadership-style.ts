import type { QuizConfig } from "../types";

export const leadershipStyleQuiz: QuizConfig = {
  slug: "leadership-style-test",
  name: "Leadership Style Test",
  badge: "Work & Learning",
  category: "Work & Learning",
  h1: "What's Your Leadership Style?",
  tagline: "12 questions to see how you lead when the room is looking at you.",
  cardHook: "Everyone has a default mode. What's yours when it counts?",
  symbol: "🧭",
  gradient: ["#22D3EE", "#155E75"],
  metaTitle: "Leadership Style Test: What's Your Leadership Style?",
  metaDescription:
    "Take this free 12-question leadership style test to see if you're a visionary, a coach or a commander. Fast, fun and built for sharing with your team.",
  characters: [
    {
      id: "visionary",
      name: "The Visionary",
      title: "sees the version that doesn't exist yet",
      keywords: ["big-picture", "inspiring", "bold"],
      description:
        "You don't lead from the spreadsheet — you lead from the future you can already picture. People catch your energy because you make the next chapter sound genuinely worth the work. Your challenge is remembering that everyone needs a map, not just a horizon.",
      quote: "follow me. i know a shortcut.",
      symbol: "🔭",
      gradient: ["#22D3EE", "#0E7490"],
      buddy: "strategic",
    },
    {
      id: "coach",
      name: "The Coach",
      title: "your growth is the point",
      keywords: ["patient", "developmental", "warm"],
      description:
        "You measure a win by who someone becomes, not just what they deliver. You ask the question that makes people think, then give them room to answer it. People leave conversations with you feeling more capable than when they arrived.",
      quote: "you're closer than you think.",
      symbol: "🌱",
      gradient: ["#34D399", "#047857"],
      buddy: "democratic",
    },
    {
      id: "democratic",
      name: "The Democrat",
      title: "everyone gets a vote",
      keywords: ["fair", "collaborative", "listening"],
      description:
        "You feel physically uncomfortable making a big call without hearing the room first. You believe the best answer usually lives somewhere between everyone's ideas, and you're happy to be the one who finds it. Your team feels owned by the plan, because they helped build it.",
      quote: "what do you all think?",
      symbol: "🗳️",
      gradient: ["#38BDF8", "#075985"],
      buddy: "coach",
    },
    {
      id: "servant",
      name: "The Servant Leader",
      title: "here to carry, not to be carried",
      keywords: ["humble", "supportive", "steady"],
      description:
        "You lead by getting the obstacles out of the way, not by standing on a stage. You ask what people need to do their best work and then quietly make it happen. Your name might not be on the slide, but everyone knows who kept the lights on.",
      quote: "tell me what you need to do your best.",
      symbol: "🤝",
      gradient: ["#5EEAD4", "#115E59"],
      buddy: "affiliative",
    },
    {
      id: "pacesetter",
      name: "The Pace-Setter",
      title: "high bar, higher speed",
      keywords: ["driven", "exacting", "fast"],
      description:
        "You set the pace by doing it first and doing it well. You'd never ask someone to run faster than you're willing to run yourself, and it shows. People either rise to your standard or quietly step aside — sometimes both in the same week.",
      quote: "keep up. you'll surprise yourself.",
      symbol: "⚡",
      gradient: ["#60A5FA", "#1E40AF"],
      buddy: "commanding",
    },
    {
      id: "commanding",
      name: "The Commander",
      title: "decisions, not discussions",
      keywords: ["decisive", "direct", "focused"],
      description:
        "When everything is on fire, you're the calm voice giving clear orders. You don't need consensus to move, and you'd rather correct course at speed than stall at the start. People always know where they stand with you, even when it's uncomfortable.",
      quote: "here's the call. let's move.",
      symbol: "🎯",
      gradient: ["#F87171", "#991B1B"],
      buddy: "pacesetter",
    },
    {
      id: "affiliative",
      name: "The Connector",
      title: "people first, always",
      keywords: ["empathetic", "harmonising", "loyal"],
      description:
        "You lead through trust, and you build it one honest conversation at a time. You notice who's quiet, who's struggling and who needs a win, often before they say a word. For you, a team that feels safe will always outperform a team that feels watched.",
      quote: "we're better when everyone's okay.",
      symbol: "🫶",
      gradient: ["#F9A8D4", "#9D174D"],
      buddy: "servant",
    },
    {
      id: "strategic",
      name: "The Strategist",
      title: "three moves ahead",
      keywords: ["analytical", "patient", "precise"],
      description:
        "You see the board, not just the next square. You're comfortable with silence, slow decisions and questions nobody asked yet, because you know clarity is cheaper than chaos. When the plan finally lands, it looks obvious — that's the point.",
      quote: "let's play the long game.",
      symbol: "♟️",
      gradient: ["#A5B4FC", "#3730A3"],
      buddy: "visionary",
    },
  ],
  questions: [
    {
      text: "Your team is stuck on a problem. What's your instinct?",
      isValue: true,
      options: [
        { text: "Paint the bigger picture so the problem shrinks", scores: { visionary: 2, strategic: 1 } },
        { text: "Ask each person what they'd try if they weren't afraid", scores: { coach: 2, democratic: 1 } },
        { text: "Put it to the group and let everyone weigh in", scores: { democratic: 2, coach: 1 } },
        { text: "Clear the blockers so they can actually work", scores: { servant: 2, affiliative: 1 } },
      ],
    },
    {
      text: "You're handed a brand-new project. First move?",
      options: [
        { text: "Set up a kickoff so everyone owns a piece", scores: { democratic: 2, coach: 1 } },
        { text: "Ask the team what support they need from me", scores: { servant: 2, affiliative: 1 } },
        { text: "Set a fast standard and start shipping", scores: { pacesetter: 2, commanding: 1 } },
        { text: "Define the goal, the deadline and who does what", scores: { commanding: 2, pacesetter: 1 } },
      ],
    },
    {
      text: "How do you handle a team member who keeps missing the mark?",
      options: [
        { text: "Raise the bar and show them what good looks like", scores: { pacesetter: 2, commanding: 1 } },
        { text: "Have the direct conversation and set a clear deadline", scores: { commanding: 2, pacesetter: 1 } },
        { text: "Check in on them first — something might be off", scores: { affiliative: 2, servant: 1 } },
        { text: "Look at the system around them before blaming them", scores: { strategic: 2, visionary: 1 } },
      ],
    },
    {
      text: "What does a good leader actually do?",
      options: [
        { text: "Makes people feel safe enough to be honest", scores: { affiliative: 2, servant: 1 } },
        { text: "Places the right people in the right positions", scores: { strategic: 2, visionary: 1 } },
        { text: "Gives everyone something worth believing in", scores: { visionary: 2, strategic: 1 } },
        { text: "Helps people outgrow who they were yesterday", scores: { coach: 2, democratic: 1 } },
      ],
    },
    {
      text: "Which compliment would mean the most to you?",
      isValue: true,
      options: [
        { text: "You saw it before anyone else did", scores: { visionary: 2, strategic: 1 } },
        { text: "I'm better because you pushed me", scores: { coach: 2, democratic: 1 } },
        { text: "You actually listen before deciding", scores: { democratic: 2, coach: 1 } },
        { text: "You made this easier for all of us", scores: { servant: 2, affiliative: 1 } },
      ],
    },
    {
      text: "Your team is burned out. You...",
      options: [
        { text: "Open the floor and let people say what's unsustainable", scores: { democratic: 2, coach: 1 } },
        { text: "Take the load off them before asking for more", scores: { servant: 2, affiliative: 1 } },
        { text: "Reset the goals so the pace is human again", scores: { pacesetter: 2, commanding: 1 } },
        { text: "Cut the noise and protect the one thing that matters", scores: { commanding: 2, pacesetter: 1 } },
      ],
    },
    {
      text: "In a meeting, you're most likely to...",
      options: [
        { text: "Push for a decision before the meeting ends", scores: { pacesetter: 2, commanding: 1 } },
        { text: "Cut off the tangent and get back on track", scores: { commanding: 2, pacesetter: 1 } },
        { text: "Notice who hasn't spoken and bring them in", scores: { affiliative: 2, servant: 1 } },
        { text: "Ask what happens if we're wrong", scores: { strategic: 2, visionary: 1 } },
      ],
    },
    {
      text: "What's the hardest part of leading?",
      isValue: true,
      options: [
        { text: "Having to disappoint someone you care about", scores: { affiliative: 2, servant: 1 } },
        { text: "Making the call when the data isn't complete", scores: { strategic: 2, visionary: 1 } },
        { text: "Keeping the vision alive when the day-to-day is loud", scores: { visionary: 2, strategic: 1 } },
        { text: "Watching someone not take the chance you gave them", scores: { coach: 2, democratic: 1 } },
      ],
    },
    {
      text: "You inherit a team that's lost trust in leadership. Where do you start?",
      options: [
        { text: "Give them a clear, honest picture of where we're going", scores: { visionary: 2, strategic: 1 } },
        { text: "Meet everyone one-on-one and actually listen", scores: { coach: 2, democratic: 1 } },
        { text: "Let them co-design what changes first", scores: { democratic: 2, coach: 1 } },
        { text: "Fix the most obvious daily pain before saying anything", scores: { servant: 2, affiliative: 1 } },
      ],
    },
    {
      text: "A big opportunity appears with a tight deadline. You...",
      options: [
        { text: "Gather quick input, then commit together", scores: { democratic: 2, coach: 1 } },
        { text: "Ask who has capacity and protect the rest", scores: { servant: 2, affiliative: 1 } },
        { text: "Move fast, set milestones, lead from the front", scores: { pacesetter: 2, commanding: 1 } },
        { text: "Make the call now and adjust after", scores: { commanding: 2, pacesetter: 1 } },
      ],
    },
    {
      text: "How do you celebrate a win?",
      options: [
        { text: "Point at the number, then raise the target", scores: { pacesetter: 2, commanding: 1 } },
        { text: "Acknowledge the result and get back to work", scores: { commanding: 2, pacesetter: 1 } },
        { text: "Make sure every single person feels seen", scores: { affiliative: 2, servant: 1 } },
        { text: "Ask what we learned for the next one", scores: { strategic: 2, visionary: 1 } },
      ],
    },
    {
      text: "What kind of leader do you want to be remembered as?",
      isValue: true,
      options: [
        { text: "The one who made people feel like they belonged", scores: { affiliative: 2, servant: 1 } },
        { text: "The one who built something that lasted", scores: { strategic: 2, visionary: 1 } },
        { text: "The one who made people believe bigger", scores: { visionary: 2, strategic: 1 } },
        { text: "The one who grew people, not just results", scores: { coach: 2, democratic: 1 } },
      ],
    },
  ],
  faq: [
    {
      question: "Is this leadership style test accurate?",
      answer:
        "It's a playful reflection tool, not a scientific assessment or a workplace evaluation. There's no single 'correct' way to lead, and this quiz won't decide your career — it's just a fun mirror for your instincts.",
    },
    {
      question: "How many questions is it, and how long does it take?",
      answer:
        "Twelve multiple-choice questions and about two minutes. Go with your gut rather than the answer you think a manager should pick.",
    },
    {
      question: "How is my leadership style scored?",
      answer:
        "Every option adds points to one or two styles, with your strongest match worth double. The style with the most points wins, and a few value questions break any ties before we show your match percentage.",
    },
    {
      question: "What does 'The Visionary' actually mean?",
      answer:
        "Each result is a leadership vibe, not a job description. The Visionary leads through a compelling picture of the future; other results focus on people, pace or precision. You might recognise pieces of several in yourself.",
    },
    {
      question: "Can I retake the test or share my result?",
      answer:
        "Absolutely — retake it whenever you like, download your result card in four themes, copy the text, or share it to X and Pinterest. Sending it to your team is a genuinely fun way to start a conversation.",
    },
  ],
  related: ["work-style-test", "decision-making-style-test", "communication-style-test"],
};
