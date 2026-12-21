// ================================================================
//  EDIT THIS FILE to personalise the surprise.
//  Everything she will read or see lives here. No other file needs
//  to be touched. Use {name} and {age} where you want them filled in.
// ================================================================

const config = {
  // ---------- The basics ----------
<<<<<<< HEAD
  herName: "Menadi",
  yourName: "Kevin",
=======
  herName: "Sara",
  yourName: "Alex",
>>>>>>> 1ae7413d2ea6a1413eb3d487cef34222e43e13f5
  pageTitle: "Something for you, Sara", // text on the browser tab

  // Her date of birth (used for her age and the "it's today" check)
  birthday: { day: 14, month: 2, year: 2000 },

  // Optional lock. Leave "" to let her open it any time.
  // Format: "YYYY-MM-DDTHH:mm:ss" in her local time, e.g. "2027-02-14T00:00:00"
  // Tip: add ?preview to the page URL to bypass the lock while you test.
  unlockDate: "",

  // When your story started. Powers the live "together for..." counter.
  togetherSince: "2023-03-14T18:30:00",

  // Optional background music. Put the file in the /public folder
  // and write its path here, e.g. "/music.mp3". Leave "" for no music.
  music: "",

  // ---------- Opening gift screen ----------
  gate: {
    title: "Something is waiting for you",
    button: "Open your gift",
    lockedTitle: "Not quite yet",
    lockedText: "Come back when the clock reaches zero.",
  },

  // ---------- Hero ----------
  hero: {
    title: "Happy birthday, {name}",
    ageLine: "{age} looks wonderful on you.",
    cue: "Scroll down, there is more",
  },

  // ---------- Together counter ----------
  together: {
    before: "Since the day we started, I have been lucky for",
    after: "and I would happily do every one of them again.",
  },

  // ---------- Letter ----------
  letter: {
    title: "A letter for you",
    paragraphs: [
      "Dear {name}, I tried to find the perfect way to say this, and then realised there isn't one. So here it is, plainly: you make my days better just by being in them.",
      "Thank you for your patience on my bad days, for your laugh on the good ones, and for the way you make ordinary evenings feel like something worth remembering.",
      "This year, I hope the world is as kind to you as you are to everyone around you.",
    ],
    signoff: "Always yours,",
  },

  // ---------- Memories (photos go in /public/photos) ----------
  memories: {
    title: "Our moments",
    items: [
      { date: "2023-03-14", title: "The day we met", text: "I still remember what you wore.", photo: "/photos/1.jpg" },
      { date: "2023-06-02", title: "Our first trip", text: "Wrong turns, right company.", photo: "/photos/2.jpg" },
      { date: "2023-12-24", title: "That winter night", text: "Cold hands, warm hearts.", photo: "/photos/3.jpg" },
      { date: "2024-05-10", title: "Your big win", text: "I was so proud I couldn't stop smiling.", photo: "/photos/4.jpg" },
      { date: "2025-02-14", title: "A quiet Sunday", text: "Nothing special. Everything perfect.", photo: "/photos/5.jpg" },
      { date: "2026-08-20", title: "Just us", text: "My favourite kind of day.", photo: "/photos/6.jpg" },
    ],
  },

  // ---------- Reasons (tap the card to draw the next one) ----------
  reasons: {
    title: "Why I love you",
    hint: "Tap the card for the next reason",
    items: [
      "You laugh with your whole face.",
      "You remember the small things I forgot I said.",
      "You make every place feel like home.",
      "You are brave in ways you don't notice.",
      "You are the first person I want to tell everything.",
      "Your kindness is not a performance. It's just who you are.",
      "You make me want to be better, gently.",
      "Because it's you. It was always going to be you.",
    ],
  },

  // ---------- Cake ----------
  cake: {
    title: "Make a wish",
    candles: 5,
    prompt: "Close your eyes, make a wish, then tap each flame. Or just blow.",
    blowButton: "Blow them out",
    micButton: "Use my breath",
    micListening: "Listening... blow!",
    wishLine: "I hope every single wish comes true.",
  },

  // ---------- Final surprise (unlocks after the candles are out) ----------
  finale: {
    lockedText: "Blow out the candles to unlock your last surprise.",
    title: "One last thing",
    message:
      "Your real gift is waiting for you in person. Until then, these are yours to redeem whenever you like.",
    vouchers: [
      { title: "One dinner, anywhere you choose", details: "No budget talk. Valid forever." },
      { title: "A full day planned by me", details: "You just show up and smile." },
      { title: "Unlimited hugs", details: "Redeemable on demand, no notice needed." },
    ],
    replay: "Light the candles again",
    footer: "Made with love by {you}",
  },
};

export default config;
