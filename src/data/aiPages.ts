// AI service pages: AI game apps, AI game chatbots, game AI and AI fantasy
// sports. No prices on the website: leads come by call or email. Timelines
// are typical ranges, confirmed per project after a free call.

export type AiSlug = "ai-game-app" | "ai-game-chatbot" | "game-ai" | "ai-fantasy" | "ai-sports-analytics";

type Item = { t: string; d: string };

export type AiChatLine = { from: "user" | "ai"; text: string };

export type AiPageContent = {
  slug: AiSlug;
  path: string;
  /** Short name for nav, cards and headings. */
  name: string;
  short: string;
  /** Card blurb on the homepage and in menus. */
  note: string;
  metaTitle: string;
  metaDesc: string;
  eyebrow: string;
  h1Lead: string;
  h1Accent: string;
  intro: string;
  hero: string;
  heroAlt: string;
  heroPos?: string;
  answer: string;
  /** Live AI demo shown in the hero console. */
  demo: {
    title: string;
    chat: AiChatLine[];
    meters: { label: string; value: number }[];
  };
  /** Words that scroll in the AI capability strip. */
  capabilities: string[];
  highlight: Item & { label: string };
  features: Item[];
  useCases: Item[];
  pipeline: Item[];
  tiers: { name: string; time: string; d: string }[];
  tech: { k: string; v: string }[];
  faqs: { q: string; a: string }[];
  blogKeywords: string[];
};

export const AI_PAGES: AiPageContent[] = [
  {
    slug: "ai-game-app",
    path: "/services/ai-game-app-development",
    name: "AI game app development",
    short: "AI game",
    note: "Mobile and web games that learn each player: smart opponents, adaptive levels, AI rewards.",
    metaTitle: "AI Game App Development Company | AI-Powered Mobile Games",
    metaDesc:
      "Build an AI-powered game app: adaptive difficulty, smart AI opponents, personalised rewards, AI chat and anti-cheat. Android, iOS and web. Free call and estimate.",
    eyebrow: "AI game app development",
    h1Lead: "Game apps that",
    h1Accent: "learn every player.",
    intro:
      "We build mobile and web games with AI inside: opponents that adapt, levels that tune themselves, rewards that fit each player and an AI assistant that keeps them playing.",
    hero: "/img/lights.webp",
    heroAlt: "Stadium floodlights glowing at night",
    answer:
      "An AI game app uses machine learning and large language models to adapt gameplay, opponents, content and rewards to each player in real time. A focused AI game MVP usually takes 8 to 14 weeks. Book a free call and get a written plan.",
    demo: {
      title: "Player model · live",
      chat: [
        { from: "user", text: "Level 12 is too hard, I keep losing." },
        { from: "ai", text: "Lowering bot aggression by 15% and adding a shield power-up for your next run. You've got this." },
      ],
      meters: [
        { label: "Churn risk", value: 18 },
        { label: "Skill match", value: 86 },
        { label: "Reward fit", value: 92 },
      ],
    },

    capabilities: ["Adaptive difficulty", "AI opponents", "Player modelling", "Personalised rewards", "LLM game master", "Procedural levels", "Anti-cheat", "Churn prediction"],
    highlight: {
      label: "Adaptive engine",
      t: "Every session tuned to the player.",
      d: "A player model scores skill, mood and churn risk after every round, then tunes difficulty, matchmaking and rewards so new players stay and pros stay challenged.",
    },
    features: [
      { t: "Smart AI opponents", d: "Bots that learn from real matches and play like humans at every skill level." },
      { t: "AI game master", d: "An LLM that narrates, gives hints, creates quests and reacts to what the player does." },
      { t: "Procedural content", d: "New levels, maps, puzzles and challenges generated and checked by AI." },
      { t: "Personalised offers", d: "Rewards, bundles and events picked for each player, not one offer for all." },
      { t: "Anti-cheat & fraud", d: "Models that flag bots, multi-accounts and unusual win patterns." },
      { t: "Live ops analytics", d: "AI dashboards that predict churn and tell you what to fix next." },
    ],
    useCases: [
      { t: "Casual & puzzle games", d: "Auto-tuned levels and hints that cut early drop-off." },
      { t: "Multiplayer & battle games", d: "Skill-based matchmaking and AI fill-in players for empty lobbies." },
      { t: "Sports & fantasy games", d: "AI team advice, match predictions and player insights." },
      { t: "Trivia & quiz games", d: "AI-written questions by topic and level, checked before they go live." },
    ],
    pipeline: [
      { t: "Collect", d: "Game events, sessions and outcomes stream into your data store." },
      { t: "Learn", d: "Models learn player skill, style and churn risk from that data." },
      { t: "Decide", d: "Rules plus AI choose difficulty, opponents and rewards in milliseconds." },
      { t: "Play", d: "The app applies it live and the loop learns from the result." },
    ],
    tiers: [
      { name: "AI feature add-on", time: "4–8 weeks", d: "Add one AI feature such as an AI assistant or adaptive difficulty to your existing game." },
      { name: "AI game MVP", time: "8–14 weeks", d: "A new game with AI opponents, adaptive levels, analytics and an admin panel." },
      { name: "Full AI platform", time: "14+ weeks", d: "Multiplayer, AI matchmaking, live ops, personalisation and anti-cheat at scale." },
      { name: "Model care", time: "After launch", d: "Retraining, prompt tuning, cost control and new AI features as you grow." },
    ],
    tech: [
      { k: "Game engines", v: "Unity, Unreal, Godot and Flutter or React Native for lighter casual games." },
      { k: "AI models", v: "Unity ML-Agents and reinforcement learning for bots, plus GPT, Claude, Gemini or open models such as Llama for language features." },
      { k: "Data & ML", v: "Python, PyTorch and TensorFlow, with event pipelines on AWS or Google Cloud." },
      { k: "Safety", v: "Content filters, rate limits and human review so AI output stays on-brand and age-appropriate." },
    ],
    faqs: [
      { q: "How much does AI game app development cost?", a: "It depends on the game type, the AI features, the platforms and the model usage you expect. Every project is different, so we share a free, written estimate after a short call or email about your idea." },
      { q: "What AI features can you add to a mobile game?", a: "Adaptive difficulty, AI opponents, skill-based matchmaking, an LLM game master or chat assistant, procedural levels, personalised rewards, churn prediction and anti-cheat." },
      { q: "Can you add AI to my existing game?", a: "Yes. We can plug AI features into a live Unity, Unreal or mobile game through an API without a full rebuild." },
      { q: "How long does it take to build an AI game app?", a: "Usually 4 to 8 weeks for one AI feature in an existing game and 8 to 14 weeks for a new AI game MVP." },
      { q: "Will AI model costs get expensive as players grow?", a: "We design for cost from day one: caching, smaller models for simple tasks, on-device models where possible and usage limits, so AI cost grows slower than your player base." },
    ],
    blogKeywords: ["ai", "gamification", "retention"],
  },
  {
    slug: "ai-game-chatbot",
    path: "/services/ai-game-chatbot-development",
    name: "AI game chatbot",
    short: "AI chatbot",
    note: "An AI assistant inside your game or fantasy app for tips, support and fan chat, 24/7.",
    metaTitle: "AI Game Chatbot Development | AI Chat Assistant for Gaming Apps",
    metaDesc:
      "Build an AI chatbot for your game, fantasy or sports app: player tips, team advice, live match chat, 24/7 support and multi-language replies. Free call and estimate.",
    eyebrow: "AI game chatbot development",
    h1Lead: "An AI chatbot your players",
    h1Accent: "actually talk to.",
    intro:
      "A smart assistant inside your game, fantasy or sports app that answers rules, gives tips, talks about the live match and solves support tickets, in your brand voice, day and night.",
    hero: "/img/team.webp",
    heroAlt: "Our development team working together at their desks",
    heroPos: "center",
    answer:
      "An AI game chatbot is an in-app assistant built on a large language model and connected to your game data, so it can answer rules, give personal tips, chat about live matches and handle support. A chatbot for an existing app usually goes live in 4 to 8 weeks. Book a free call and get a written plan.",
    demo: {
      title: "In-app assistant · online",
      chat: [
        { from: "user", text: "Who should I pick as captain tonight?" },
        { from: "ai", text: "Your top-order opener has 3 fifties in his last 4 games at this ground. Strong captain pick, and 61% of top teams chose him." },
      ],
      meters: [
        { label: "Answered by AI", value: 84 },
        { label: "Reply accuracy", value: 95 },
        { label: "Player rating", value: 91 },
      ],
    },

    capabilities: ["Rules & how-to-play", "Team and game tips", "Live match chat", "24/7 support", "Multi-language", "Voice chat", "Wallet & KYC help", "Human hand-off"],
    highlight: {
      label: "Grounded answers",
      t: "Trained on your game, not the internet.",
      d: "The bot reads your rules, FAQs, player stats and the user's own account through secure tools (RAG), so it answers with real data and says so when it doesn't know.",
    },
    features: [
      { t: "Tips & advice", d: "Team picks, strategy and build tips using live stats and the player's history." },
      { t: "Support that solves", d: "Deposit, withdrawal, KYC and contest questions answered from the account data." },
      { t: "Live match chat", d: "Talk about the game as it happens: scores, key moments and fantasy points." },
      { t: "Any language", d: "English, Hindi, Arabic, Spanish and more, with replies in the player's language." },
      { t: "Voice & text", d: "Type or talk. Speech-to-text and natural voice replies on request." },
      { t: "Human hand-off", d: "Hard or sensitive cases go to your team with the full chat attached." },
    ],
    useCases: [
      { t: "Fantasy sports apps", d: "Captain picks, player form, rules and contest help." },
      { t: "Mobile games", d: "Hints, quests, lore and in-game character chat." },
      { t: "Sports & live score apps", d: "Ask about any match, player or record in plain words." },
      { t: "Gaming communities", d: "Discord, Telegram and WhatsApp bots that moderate and answer." },
    ],
    pipeline: [
      { t: "Ask", d: "The player types or speaks a question inside the app." },
      { t: "Retrieve", d: "The bot pulls the right rules, stats and account data securely." },
      { t: "Reason", d: "An LLM writes a short answer in your brand voice with guardrails." },
      { t: "Reply", d: "The answer appears in about a second, and the team sees analytics." },
    ],
    tiers: [
      { name: "Support bot", time: "3–5 weeks", d: "FAQ, rules and account help trained on your docs, with hand-off to your team." },
      { name: "Game assistant", time: "4–8 weeks", d: "Tips and advice using live stats and player history, inside your app." },
      { name: "Full AI companion", time: "8–12 weeks", d: "Voice, multi-language, live match chat, community bots and analytics." },
      { name: "Bot care", time: "After launch", d: "Answer reviews, prompt tuning, new knowledge and cost monitoring." },
    ],
    tech: [
      { k: "Language models", v: "GPT, Claude, Gemini or open models such as Llama and Mistral, picked per task for quality and cost." },
      { k: "Knowledge (RAG)", v: "Vector search over your rules, FAQs and stats, plus secure tool calls into your backend for account data." },
      { k: "Channels", v: "In-app chat for Android, iOS and web, plus WhatsApp, Telegram and Discord." },
      { k: "Guardrails", v: "Moderation, PII masking, responsible-gaming rules and logs so every answer can be audited." },
    ],
    faqs: [
      { q: "How much does it cost to build an AI chatbot for a game?", a: "It depends on what the bot must do, the channels, languages and the number of chats you expect. Every project is different, so we share a free, written estimate after a short call or email about your idea." },
      { q: "Can the chatbot use my game's live data?", a: "Yes. We connect it to your rules, stats and the player's own account through secure APIs, so answers use real, current data." },
      { q: "Will the AI give wrong answers?", a: "We ground every answer in your data, block topics you don't want, and make the bot say when it isn't sure and pass the chat to a human. We also review answer logs after launch." },
      { q: "Which languages does the chatbot support?", a: "Most major languages, including English, Hindi, Arabic, Spanish, French and Portuguese. Players get replies in the language they write in." },
      { q: "Can you add a chatbot to my existing app?", a: "Yes. The bot runs as a separate service with a chat widget or SDK, so it fits into your existing Android, iOS or web app." },
    ],
    blogKeywords: ["ai", "push notification", "retention"],
  },
  {
    slug: "game-ai",
    path: "/services/game-ai-development",
    name: "Game AI development",
    short: "Game AI",
    note: "Smart NPCs, AI bots, procedural worlds and AI testing for Unity and Unreal games.",
    metaTitle: "Game AI Development Services | Smart NPCs, Bots & Procedural AI",
    metaDesc:
      "Game AI development for Unity and Unreal: smart NPCs, reinforcement-learning bots, LLM-driven characters, procedural content, AI playtesting and anti-cheat.",
    eyebrow: "Game AI development",
    h1Lead: "Game AI that makes worlds",
    h1Accent: "feel alive.",
    intro:
      "NPCs that think, bots that play like people, worlds that build themselves and AI testers that find bugs before your players do. Built for Unity, Unreal and custom engines.",
    hero: "/img/hero.webp",
    heroAlt: "Fan following a live match on a phone",
    answer:
      "Game AI is the logic that makes characters, opponents and worlds behave intelligently, using behaviour trees, pathfinding, reinforcement learning and large language models. Adding a focused game AI system usually takes 6 to 12 weeks. Book a free call and get a written plan.",
    demo: {
      title: "NPC brain · thinking",
      chat: [
        { from: "user", text: "Player is low on health and hiding behind the wall." },
        { from: "ai", text: "Switching to flank. Teammate holds the door, I circle left and call for backup." },
      ],
      meters: [
        { label: "Aggression", value: 64 },
        { label: "Teamwork", value: 88 },
        { label: "Human-likeness", value: 90 },
      ],
    },

    capabilities: ["Behaviour trees", "Pathfinding", "Reinforcement learning", "LLM characters", "Procedural generation", "AI playtesting", "Matchmaking", "Anti-cheat"],
    highlight: {
      label: "Smart NPCs",
      t: "Characters that plan, team up and talk back.",
      d: "We mix classic game AI (behaviour trees, utility AI, navmesh) with machine learning and LLM dialogue, so characters act smart without hurting frame rate.",
    },
    features: [
      { t: "AI bots & opponents", d: "Reinforcement-learning bots that play like real people at set skill levels." },
      { t: "LLM characters", d: "NPCs with memory and personality that talk naturally and stay in the story." },
      { t: "Procedural worlds", d: "Maps, dungeons, quests and items generated by rules and AI." },
      { t: "AI playtesting", d: "Agents that play thousands of runs to find bugs and balance issues." },
      { t: "Matchmaking", d: "Skill and behaviour models that build fair, fun matches." },
      { t: "Anti-cheat", d: "Detect aimbots, speed hacks and bot farms from gameplay patterns." },
    ],
    useCases: [
      { t: "Action & shooter games", d: "Squad AI, cover use, flanking and tactical bots." },
      { t: "Sports games", d: "AI players that read the play, pass, defend and score." },
      { t: "RPG & story games", d: "Talking characters, dynamic quests and living towns." },
      { t: "Strategy & card games", d: "AI opponents with real strategy at every difficulty." },
    ],
    pipeline: [
      { t: "Design", d: "We define how each character should think, act and react." },
      { t: "Build", d: "Behaviour trees and utility AI for control, ML for the smart parts." },
      { t: "Train", d: "Bots learn by playing millions of simulated matches." },
      { t: "Tune", d: "Playtests and metrics set difficulty, fun and frame budget." },
    ],
    tiers: [
      { name: "AI system add-on", time: "6–12 weeks", d: "One system such as NPC AI, bots or matchmaking for your existing game." },
      { name: "AI characters", time: "8–14 weeks", d: "LLM-driven talking NPCs with memory, voice and safety filters." },
      { name: "Full game AI", time: "14+ weeks", d: "Bots, NPCs, procedural content, playtesting agents and anti-cheat together." },
      { name: "Co-development", time: "Ongoing", d: "Our AI engineers join your studio team as a dedicated squad." },
    ],
    tech: [
      { k: "Engines", v: "Unity (ML-Agents, Sentis), Unreal (Behaviour Trees, EQS, Learning Agents) and custom C++ or C# engines." },
      { k: "Machine learning", v: "Reinforcement and imitation learning in PyTorch, exported to ONNX for fast on-device inference." },
      { k: "Language & voice", v: "GPT, Claude, Gemini or local open models for dialogue, with text-to-speech and lip-sync." },
      { k: "Performance", v: "Frame-budgeted AI, level of detail for agents and server-side AI for multiplayer." },
    ],
    faqs: [
      { q: "How much does game AI development cost?", a: "It depends on the engine, the number of AI systems, how smart they need to be and your platforms. Every project is different, so we share a free, written estimate after a short call or email about your game." },
      { q: "What is the difference between game AI and generative AI?", a: "Game AI controls how characters and opponents behave, using behaviour trees, pathfinding and learning. Generative AI creates content such as dialogue, quests or art. Most modern games use both, and we build both." },
      { q: "Do you work with Unity and Unreal?", a: "Yes. We build AI in Unity with ML-Agents and Sentis, in Unreal with behaviour trees and Learning Agents, and in custom engines." },
      { q: "Will AI NPCs slow down my game?", a: "No if it is designed well. We give AI a frame budget, run heavy models on the server or in the cloud and use small on-device models only where they fit." },
      { q: "Can you join our studio's existing team?", a: "Yes. Our AI engineers can work as an extension of your studio, in your tools, repos and sprint process." },
    ],
    blogKeywords: ["ai", "scale", "tech stack"],
  },
  {
    slug: "ai-fantasy",
    path: "/services/ai-fantasy-sports-app-development",
    name: "AI fantasy sports app",
    short: "AI fantasy",
    note: "AI team builder, player projections and win probability for fantasy apps.",
    metaTitle: "AI Fantasy Sports App Development | AI Team Builder & Predictions",
    metaDesc:
      "Build an AI fantasy sports app: AI team builder, player projections, captain picks, win probability, AI chat assistant and fraud detection. Free call and estimate.",
    eyebrow: "AI fantasy sports app development",
    h1Lead: "Fantasy apps with an",
    h1Accent: "AI coach inside.",
    intro:
      "AI team builder, player projections, captain picks, live win probability and an AI assistant that explains every pick, for cricket, football, basketball and every sport we build.",
    hero: "/img/sports/cricket.webp",
    heroAlt: "Cricket batter playing a shot in a floodlit stadium",
    heroPos: "60% center",
    answer:
      "An AI fantasy sports app uses machine learning on player stats, form, venue and matchups to suggest teams, project points and show win probability, plus an AI chat assistant. Adding AI to a fantasy app usually takes 4 to 8 weeks; a new AI fantasy app takes 10 to 16 weeks. Book a free call and get a written plan.",
    demo: {
      title: "AI team builder · match ready",
      chat: [
        { from: "user", text: "Build me a balanced team for tonight's match." },
        { from: "ai", text: "Done. 4 batters, 3 all-rounders, 3 bowlers, 1 keeper. Projected 412 points, captain in top form." },
      ],
      meters: [
        { label: "Projected points", value: 82 },
        { label: "Win probability", value: 67 },
        { label: "Team balance", value: 94 },
      ],
    },

    capabilities: ["AI team builder", "Player projections", "Captain picks", "Win probability", "AI chat coach", "Injury & lineup alerts", "Fraud detection", "Personalised contests"],
    highlight: {
      label: "AI team builder",
      t: "One tap to a smart team.",
      d: "Models score every player on form, venue, opponent and role, then build teams within your credit and squad rules, with a short reason for every pick.",
    },
    features: [
      { t: "Player projections", d: "Expected fantasy points per player, updated as lineups and weather change." },
      { t: "Captain picks", d: "Captain and vice-captain suggestions with ownership and risk." },
      { t: "Live win probability", d: "Real-time chances for each team and contest rank during the match." },
      { t: "AI chat coach", d: "Ask why a player is picked, or who to swap, in plain words." },
      { t: "Fraud & collusion", d: "Spot multi-accounts, bots and team copying across contests." },
      { t: "Smart contests", d: "Contest and notification picks matched to each user's style." },
    ],
    useCases: [
      { t: "Daily fantasy", d: "AI teams and projections for every match slate." },
      { t: "Season-long leagues", d: "Draft help, trade grades and waiver suggestions." },
      { t: "Free-to-play games", d: "AI hints that keep new players playing and learning." },
      { t: "Pick'em & prediction", d: "AI probabilities and insights for every pick." },
    ],
    pipeline: [
      { t: "Data", d: "Licensed stats, lineups and live feeds flow into the platform." },
      { t: "Model", d: "ML models project points and outcomes for each player." },
      { t: "Build", d: "An optimiser builds teams within credit and role rules." },
      { t: "Explain", d: "An LLM writes a short, human reason for every pick." },
    ],
    tiers: [
      { name: "AI add-on", time: "4–8 weeks", d: "AI team builder and projections added to your existing fantasy app." },
      { name: "AI fantasy MVP", time: "10–16 weeks", d: "A new fantasy app with AI team builder, projections and an admin panel." },
      { name: "AI platform", time: "16+ weeks", d: "Multi-sport AI, chat coach, live win probability and fraud models." },
      { name: "Model care", time: "After launch", d: "Season retraining, accuracy reports and new sports and leagues." },
    ],
    tech: [
      { k: "Sports data", v: "Licensed feeds such as Sportradar, Sportmonks, Entity Sport or Roanuz for stats, lineups and live events." },
      { k: "Models", v: "Gradient boosting and neural models in Python for projections, plus an optimiser for team building." },
      { k: "AI assistant", v: "GPT, Claude or Gemini connected to your stats with RAG, so answers use real numbers." },
      { k: "Fair play", v: "AI picks are shown as suggestions, not guarantees, with responsible-gaming rules for each market." },
    ],
    faqs: [
      { q: "How much does it cost to build an AI fantasy sports app?", a: "It depends on the sports, the AI features, the data feed and whether we add AI to your app or build a new one. Every project is different, so we share a free, written estimate after a short call or email." },
      { q: "How accurate are AI fantasy predictions?", a: "AI improves picks but can't guarantee results, because sport is unpredictable. We back-test models on past seasons, show accuracy reports and present picks as suggestions." },
      { q: "Can you add an AI team builder to my existing fantasy app?", a: "Yes. The AI runs as a separate service with an API, so we can add it to your current app in about 4 to 8 weeks." },
      { q: "Which sports does the AI support?", a: "Cricket, football, basketball, baseball, hockey and kabaddi, and any sport with a reliable stats feed." },
      { q: "Is AI allowed in fantasy sports apps?", a: "AI suggestions are generally fine, but rules on prizes and promotions differ by market. We check the rules for your country or state before launch." },
    ],
    blogKeywords: ["ai", "fantasy cricket", "scoring engine"],
  },
  {
    slug: "ai-sports-analytics",
    path: "/services/ai-sports-analytics-development",
    name: "AI sports analytics",
    short: "AI analytics",
    note: "Computer vision that tracks every player from match video: speed, heatmaps, highlights.",
    metaTitle: "AI Sports Analytics Software Development | Computer Vision Tracking",
    metaDesc:
      "Build AI sports analytics: computer vision player tracking from video, speed and distance, heatmaps, auto highlights and match predictions for clubs, leagues and media.",
    eyebrow: "AI sports analytics development",
    h1Lead: "AI that watches",
    h1Accent: "every second of the match.",
    intro:
      "Computer vision that tracks every player and the ball from ordinary match video, then turns it into speed, heatmaps, tactics, auto highlights and predictions for clubs, leagues, coaches and media apps.",
    hero: "/img/sports/hockey.webp",
    heroAlt: "Two ice hockey players battling for the puck under arena lights",
    answer:
      "AI sports analytics uses computer vision and machine learning to detect and track players and the ball in match video, then measures speed, distance, positions and events automatically. A first tracking and dashboard product usually takes 10 to 16 weeks. Book a free call and get a written plan.",
    demo: {
      title: "AI Vision · tracking",
      chat: [],
      meters: [
        { label: "Detection confidence", value: 97 },
        { label: "Tracking stability", value: 93 },
      ],
    },
    capabilities: ["Player tracking", "Ball tracking", "Pose estimation", "Speed & distance", "Heatmaps", "Auto highlights", "Tactical analysis", "Match prediction"],
    highlight: {
      label: "Computer vision",
      t: "From plain video to pro-level data.",
      d: "Detection, tracking and pose models follow every player frame by frame, so you get broadcast-style stats without wearables or sensors.",
    },
    features: [
      { t: "Player & ball tracking", d: "Detect and follow every player, the ball or puck through the whole match." },
      { t: "Speed & workload", d: "Top speed, sprints, distance and load for each player." },
      { t: "Heatmaps & passing", d: "Where players spend time and how the ball moves between them." },
      { t: "Auto highlights", d: "Goals, wickets and big moments clipped and tagged in minutes." },
      { t: "Pose & technique", d: "Body pose analysis for batting, shooting and bowling technique." },
      { t: "Predictions", d: "Win probability and player form models trained on tracked data." },
    ],
    useCases: [
      { t: "Clubs & academies", d: "Scouting, training load and match review for coaches." },
      { t: "Leagues & federations", d: "Official stats and highlights for every game, not just TV games." },
      { t: "Media & live score apps", d: "Rich stats, graphics and auto clips for fans." },
      { t: "Fantasy & prediction apps", d: "Better projections from tracking-level data." },
    ],
    pipeline: [
      { t: "Capture", d: "Match video from broadcast, a phone or a fixed camera." },
      { t: "Detect", d: "Vision models find players, ball and field lines in each frame." },
      { t: "Track", d: "Each player keeps one ID across the match, even in crowds." },
      { t: "Insight", d: "Stats, heatmaps, clips and predictions land in your dashboard." },
    ],
    tiers: [
      { name: "Vision pilot", time: "6–10 weeks", d: "Tracking for one sport and one camera setup, with a simple stats dashboard." },
      { name: "Analytics platform", time: "10–16 weeks", d: "Tracking, heatmaps, highlights, coach dashboard and APIs." },
      { name: "Media & fan product", time: "16+ weeks", d: "Live stats for apps and broadcasts, auto clips and prediction models." },
      { name: "Model care", time: "After launch", d: "Retraining for new venues, cameras and sports as you grow." },
    ],
    tech: [
      { k: "Vision models", v: "YOLO-family detectors, multi-object tracking and pose estimation, fine-tuned for your sport." },
      { k: "Video pipeline", v: "GPU processing on AWS or Google Cloud, live streams or uploaded match files." },
      { k: "Analytics", v: "Python, PyTorch and time-series stores, with dashboards on web and mobile." },
      { k: "Data rules", v: "Consent, privacy and league data rules checked for each market before launch." },
    ],
    faqs: [
      { q: "How much does AI sports analytics software cost?", a: "It depends on the sport, camera setup, live or recorded video and the stats you need. Every project is different, so we share a free, written estimate after a short call or email." },
      { q: "Do players need wearables or sensors?", a: "No. Computer vision works from ordinary video. A stable, wide camera angle gives the best accuracy." },
      { q: "Which sports can AI track?", a: "Football, cricket, basketball, hockey, kabaddi, tennis and most team sports. We fine-tune the models for each sport and venue." },
      { q: "Can it work on live video?", a: "Yes. With GPU servers the system can track live streams with a few seconds of delay, or process recorded matches after the game." },
      { q: "Can tracking data feed my fantasy or live score app?", a: "Yes. We expose the stats through an API, so your fantasy, prediction or live score app can use them." },
    ],
    blogKeywords: ["ai", "data api", "statistics"],
  },
];

export const AI_PAGE_BY_SLUG: Record<AiSlug, AiPageContent> = Object.fromEntries(
  AI_PAGES.map((p) => [p.slug, p]),
) as Record<AiSlug, AiPageContent>;
