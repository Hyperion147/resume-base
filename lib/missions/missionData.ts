// ============================================================
// CodeYatra – Mission Definitions (JSON-driven)
// All themes are India-specific 🇮🇳
// ============================================================

import type { Mission } from "@/types/mission";

export const MISSIONS: Mission[] = [
  // ──────────────────────────────────────────────────────────
  // MISSION 1 – Cricket Scoreboard
  // ──────────────────────────────────────────────────────────
  {
    id: "mission-01",
    title: "Build the Cricket Scoreboard",
    subtitle: "India vs Australia – score it in HTML!",
    difficulty: "rookie",
    storyEmoji: "🏏",
    story: `
Arjun is the scorer for his school cricket team, but the chalk
scoreboard got rained on during the match. The whole stadium is
waiting — can you code a digital scoreboard before the next over?

Your job: create an HTML page that shows India's score, wickets,
and overs. Make it bold, make it proud!
    `.trim(),
    context: "School cricket match – Kendriya Vidyalaya, Pune",
    objectives: [
      "Add a <h1> with 'Cricket Scoreboard'",
      "Show the batting team name inside a <h2>",
      "Display score in format '287/4' inside a <p>",
      "Show overs remaining inside another <p>",
      "Wrap everything in a <div> with id='scoreboard'",
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Cricket Scoreboard</title>
  <style>
    body {
      font-family: 'Segoe UI', sans-serif;
      background: #0a2342;
      color: white;
      display: flex;
      justify-content: center;
      padding: 40px;
    }
    #scoreboard {
      background: #1a3a5c;
      border: 3px solid #f59e0b;
      border-radius: 16px;
      padding: 32px 48px;
      text-align: center;
      min-width: 340px;
    }
    /* Add your styles here */
  </style>
</head>
<body>

  <!-- 🏏 Build your scoreboard below! -->
  <div id="scoreboard">
    <!-- Your code goes here -->
  </div>

</body>
</html>`,
    validationRules: [
      {
        id: "has-h1",
        description: "Page has an <h1> heading",
        pattern: "<h1[^>]*>.*cricket.*scoreboard.*</h1>",
        flags: "i",
        points: 15,
        hint: "Try: <h1>Cricket Scoreboard</h1>",
      },
      {
        id: "has-h2-team",
        description: "Has a <h2> with team name",
        pattern: "<h2[^>]*>.+</h2>",
        flags: "i",
        points: 15,
        hint: "Add a <h2>India</h2> or any team name",
      },
      {
        id: "has-score",
        description: "Score in format runs/wickets (e.g. 287/4)",
        pattern: "<p[^>]*>.*\\d+\\/\\d+.*</p>",
        flags: "i",
        points: 20,
        hint: "Inside a <p> tag, write the score like: 287/4",
      },
      {
        id: "has-overs",
        description: "Shows overs information",
        pattern: "<p[^>]*>.*(over|overs|ov).*</p>",
        flags: "i",
        points: 15,
        hint: "Add a <p>Overs: 45.2</p> or similar",
      },
      {
        id: "has-scoreboard-div",
        description: "Wrapper div with id='scoreboard'",
        pattern: "<div[^>]*id=['\"]scoreboard['\"]",
        flags: "i",
        points: 10,
        hint: "Make sure your div has id=\"scoreboard\"",
      },
    ],
    successRewards: {
      xp: 75,
      badge: "Scoreboard Hero",
      badgeIcon: "🏆",
      unlocks: "mission-02",
    },
    cheatSheetTags: [
      {
        tag: "<h1> to <h6>",
        category: "html",
        description: "Headings – h1 is the biggest, h6 the smallest",
        example: "<h1>India</h1>",
        color: "bg-blue-500",
      },
      {
        tag: "<p>",
        category: "html",
        description: "A paragraph of text",
        example: "<p>Score: 287/4</p>",
        color: "bg-green-500",
      },
      {
        tag: "<div>",
        category: "html",
        description: "A container box – use id= to name it",
        example: '<div id="box">content</div>',
        color: "bg-purple-500",
      },
      {
        tag: "color",
        category: "css",
        description: "Changes text colour",
        example: "color: #f59e0b;",
        color: "bg-yellow-500",
      },
      {
        tag: "font-size",
        category: "css",
        description: "Makes text bigger or smaller",
        example: "font-size: 48px;",
        color: "bg-orange-500",
      },
    ],
    nextMissionId: "mission-02",
    estimatedTime: 12,
  },

  // ──────────────────────────────────────────────────────────
  // MISSION 2 – Chai Shop Menu
  // ──────────────────────────────────────────────────────────
  {
    id: "mission-02",
    title: "Rohan's Chai Shop Menu",
    subtitle: "Style a street-food menu with CSS magic!",
    difficulty: "rookie",
    storyEmoji: "🍵",
    story: `
Rohan uncle's famous chai tapri near Shivaji Park needs a website!
He makes the best cutting chai in the neighbourhood but his nephew
printed the menu in black and white — boring!

Use CSS to bring colour, style, and warmth to his menu. Make it
look so good that customers come back every day.
    `.trim(),
    context: "Street-side chai stall – Shivaji Park, Mumbai",
    objectives: [
      "Set a warm background-color on the <body>",
      "Style the menu title with a custom color and font-size",
      "Add a border or border-radius to the menu items",
      "Use padding on the menu cards",
      "Add a :hover effect on at least one element",
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Rohan's Chai Shop</title>
  <style>
    /* 🍵 Style Rohan's menu here! */

    body {
      /* Add a warm background colour */
    }

    .menu-title {
      /* Make this big and beautiful */
    }

    .menu-item {
      /* Style each item card */
    }

    .menu-item:hover {
      /* Surprise effect on hover! */
    }
  </style>
</head>
<body>

  <h1 class="menu-title">☕ Rohan's Chai Shop</h1>
  <p>Shivaji Park, Mumbai – Est. 1989</p>

  <div class="menu-item">
    <h3>Cutting Chai</h3>
    <p>Strong, sweet, perfect — ₹10</p>
  </div>

  <div class="menu-item">
    <h3>Masala Chai</h3>
    <p>Ginger, cardamom, happiness — ₹15</p>
  </div>

  <div class="menu-item">
    <h3>Elaichi Chai</h3>
    <p>Fragrant and soothing — ₹12</p>
  </div>

</body>
</html>`,
    validationRules: [
      {
        id: "has-bg-color",
        description: "Body has a background-color",
        pattern: "body\\s*\\{[^}]*background(-color)?\\s*:",
        flags: "i",
        points: 20,
        hint: "Inside body { }, add background-color: #fff3e0;",
      },
      {
        id: "has-font-size",
        description: "Menu title has font-size",
        pattern: "\\.menu-title\\s*\\{[^}]*font-size\\s*:",
        flags: "i",
        points: 15,
        hint: "Add font-size: 36px; inside .menu-title { }",
      },
      {
        id: "has-border",
        description: "Menu items have border or border-radius",
        pattern: "\\.menu-item\\s*\\{[^}]*(border|border-radius)\\s*:",
        flags: "i",
        points: 20,
        hint: "Try border-radius: 12px; in .menu-item { }",
      },
      {
        id: "has-padding",
        description: "Menu items have padding",
        pattern: "\\.menu-item\\s*\\{[^}]*padding\\s*:",
        flags: "i",
        points: 15,
        hint: "Add padding: 16px; to .menu-item { }",
      },
      {
        id: "has-hover",
        description: "Has a :hover effect",
        pattern: ":hover\\s*\\{[^}]*.+:",
        flags: "i",
        points: 20,
        hint: "Inside :hover { } add something like background-color: #ffe0b2;",
      },
    ],
    successRewards: {
      xp: 100,
      badge: "CSS Chef",
      badgeIcon: "🍵",
      unlocks: "mission-03",
    },
    cheatSheetTags: [
      {
        tag: "background-color",
        category: "css",
        description: "Sets the background colour of an element",
        example: "background-color: #fff3e0;",
        color: "bg-amber-500",
      },
      {
        tag: "border-radius",
        category: "css",
        description: "Rounds the corners of a box",
        example: "border-radius: 12px;",
        color: "bg-pink-500",
      },
      {
        tag: "padding",
        category: "css",
        description: "Adds space inside an element",
        example: "padding: 16px 24px;",
        color: "bg-teal-500",
      },
      {
        tag: "box-shadow",
        category: "css",
        description: "Adds a shadow under an element",
        example: "box-shadow: 0 4px 12px rgba(0,0,0,0.2);",
        color: "bg-slate-500",
      },
      {
        tag: ":hover",
        category: "css",
        description: "Styles that apply when mouse is over element",
        example: ".btn:hover { background: orange; }",
        color: "bg-red-500",
      },
    ],
    nextMissionId: "mission-03",
    estimatedTime: 15,
  },

  // ──────────────────────────────────────────────────────────
  // MISSION 3 – Festival Invitation
  // ──────────────────────────────────────────────────────────
  {
    id: "mission-03",
    title: "Diwali Party Invitation",
    subtitle: "Create a glowing festival invite with flexbox!",
    difficulty: "warrior",
    storyEmoji: "🪔",
    story: `
Priya is organising her colony's Diwali Mela and needs a digital
invitation card to share on WhatsApp. She wants it to look
bright, festive, and full of diwali spirit!

Use HTML, CSS flexbox, and maybe even a CSS animation to create
a glowing invitation that everyone will want to open.
    `.trim(),
    context: "Diwali Mela – Lajpat Nagar, Delhi",
    objectives: [
      "Create a card container using flexbox (display: flex)",
      "Center the content using justify-content and align-items",
      "Add a gradient background (linear-gradient)",
      "Include event details in an <ul> list",
      "Add a CSS @keyframes animation (glow or pulse effect)",
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Diwali Invitation</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #1a0a2e;
      font-family: 'Segoe UI', sans-serif;
    }

    /* 🪔 Build your invitation card here */
    .card {
      /* Use flexbox, add gradient, make it glow! */
    }

    /* Add your animation */
    @keyframes glow {
      /* What happens in the animation? */
    }

  </style>
</head>
<body>

  <div class="card">
    <h1>🪔 Diwali Mela 2024</h1>
    <p>You are cordially invited!</p>

    <!-- Add event details as a list -->

    <p>Lajpat Nagar, Delhi</p>
  </div>

</body>
</html>`,
    validationRules: [
      {
        id: "has-flex",
        description: "Card uses display: flex",
        pattern: "\\.card\\s*\\{[^}]*display\\s*:\\s*flex",
        flags: "i",
        points: 20,
        hint: "Add display: flex; inside .card { }",
      },
      {
        id: "has-justify",
        description: "Uses justify-content for centering",
        pattern: "justify-content\\s*:",
        flags: "i",
        points: 15,
        hint: "Add justify-content: center; to position items",
      },
      {
        id: "has-gradient",
        description: "Has a linear-gradient background",
        pattern: "linear-gradient\\s*\\(",
        flags: "i",
        points: 25,
        hint: "Try: background: linear-gradient(135deg, #f59e0b, #ef4444);",
      },
      {
        id: "has-ul-list",
        description: "Event details in an <ul> list",
        pattern: "<ul[^>]*>[\\s\\S]*<li[^>]*>",
        flags: "i",
        points: 20,
        hint: "Add a <ul><li>Date: Nov 1</li><li>Time: 6 PM</li></ul>",
      },
      {
        id: "has-keyframes",
        description: "Has a CSS @keyframes animation",
        pattern: "@keyframes\\s+\\w+\\s*\\{[^}]*\\{",
        flags: "i",
        points: 20,
        hint: "Define @keyframes glow { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }",
      },
    ],
    successRewards: {
      xp: 150,
      badge: "Festival Coder",
      badgeIcon: "🪔",
      unlocks: undefined,
    },
    cheatSheetTags: [
      {
        tag: "display: flex",
        category: "css",
        description: "Turns a container into a flexbox layout",
        example: "display: flex;",
        color: "bg-violet-500",
      },
      {
        tag: "justify-content",
        category: "css",
        description: "Aligns flex items along the main axis",
        example: "justify-content: center;",
        color: "bg-fuchsia-500",
      },
      {
        tag: "linear-gradient",
        category: "css",
        description: "Creates a colour gradient background",
        example: "background: linear-gradient(135deg, #f59e0b, #ef4444);",
        color: "bg-orange-500",
      },
      {
        tag: "<ul> / <li>",
        category: "html",
        description: "Unordered list and list items",
        example: "<ul><li>Item one</li></ul>",
        color: "bg-emerald-500",
      },
      {
        tag: "@keyframes",
        category: "css",
        description: "Define animation steps",
        example: "@keyframes pulse { 0%,100% { opacity:1 } 50% { opacity:.5 } }",
        color: "bg-cyan-500",
      },
    ],
    nextMissionId: undefined,
    estimatedTime: 20,
  },
];

export const getMissionById = (id: string): Mission | undefined =>
  MISSIONS.find((m) => m.id === id);

export const getFirstMission = (): Mission => MISSIONS[0];
