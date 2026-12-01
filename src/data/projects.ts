export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectEntry {
  slug: string;
  tapeCode: string;
  category: 'game' | 'tool' | 'vr';
  featuredOnHome: boolean;
  title: string;
  tagline: string;
  genre: string;
  team: string;
  role: string;
  timeframe: string;
  platform: string;
  status: string;
  engineAndTools: string[];
  testMetric: string;
  itchUrl?: string;
  githubUrl?: string;
  releasesUrl?: string;
  coverImage: string;
  screenshots: Screenshot[];
  shortSummary: string;
  homeHighlights: string[];
  overview: string;
  contribution: string[];
  proudOf: string[];
  learned: string[];
  aiDisclosure?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'barrowlight',
    tapeCode: 'CH-01',
    category: 'game',
    featuredOnHome: true,
    title: 'Barrowlight',
    tagline: 'Data-driven dark fantasy RPG powered by a custom C# (.NET 10) engine & Raylib pixel client',
    genre: 'Dark Fantasy Text & Pixel RPG',
    team: 'Solo (1 developer)',
    role: 'Engine Architect, Gameplay & Client Programmer',
    timeframe: 'Oct – Nov 2026',
    platform: 'Windows x64 (Download)',
    status: 'Released v1.0',
    engineAndTools: ['C# / .NET 10', 'Raylib', 'Spectre.Console', 'JSON Schema', 'xUnit (~980 tests)', 'GitHub Actions CI'],
    testMetric: '~980 deterministic tests · 3 Acts · 7 Epilogues',
    itchUrl: 'https://phanto-official.itch.io/barrowlight',
    githubUrl: 'https://github.com/phanto17/text-rpg-engine',
    coverImage: '/images/barrowlight/cover.png',
    screenshots: [
      {
        src: '/images/barrowlight/cover.png',
        alt: 'Barrowlight key art and dark fantasy barrow setting',
        caption: 'Barrowlight — dark fantasy atmospheric RPG built on custom C#/.NET 10 engine.',
      },
      {
        src: '/images/barrowlight/shot-1.png',
        alt: 'Barrowlight exploration and dungeon scene in the pixel-art client',
        caption: 'Procedural pixel-art scene rendering with rain/weather and typewriter dialogue log.',
      },
      {
        src: '/images/barrowlight/shot-2.png',
        alt: 'Barrowlight turn-based combat encounter',
        caption: 'Wizardry-style turn-based combat with initiative, resistances, parley, and flee.',
      },
      {
        src: '/images/barrowlight/shot-3.png',
        alt: 'Barrowlight character creation and dungeon atlas view',
        caption: 'Four Callings, Burdens, d20 skill checks, and dungeon atlas (F6).',
      },
    ],
    shortSummary:
      'A single-player dark fantasy RPG built from scratch on my own data-driven C# (.NET 10) engine, shipped with both a Raylib pixel-art desktop client and a Spectre.Console terminal client.',
    homeHighlights: [
      'Custom decoupled Core engine (d20 checks, 3-act progression, turn-based combat, 7 epilogues)',
      'Data-driven JSON content pipeline with auto-generated VS Code JSON Schemas',
      '~980 deterministic tests (100% dice coverage, reachability, 2,000-run boss balance sims) + CI',
    ],
    overview:
      'In Hollin’s Rest, the Barrowlight has gone dark and the graves will not stay shut. Players choose one of four Callings and a Burden, explore forgotten chambers across three acts, navigate dialogue with d20 skill checks, solve puzzles, and fight turn-based encounters across seven branching epilogues.',
    contribution: [
      'Architected a clean multi-head C# (.NET 10) engine separating pure simulation rules (`Core`) from two interchangeable front ends: `RpgEngine.Pixel` (Raylib desktop pixel-art client) and `RpgEngine.CLI` (Spectre.Console terminal UI).',
      'Built a fully data-driven content architecture in `Data/` with exported JSON Schemas for VS Code validation and compile-time reference integrity checks.',
      'Implemented d20 skill checks (advantage/disadvantage), tactical turn-based combat (initiative, AC, crits, status effects, resistances, parley/flee), XP leveling, sanctuary rests, and merchant trading.',
      'Wrote a 2,000-iteration scripted combat balance suite per Calling and boss, plus GitHub Actions CI running Release builds with warnings-as-errors on Windows and Ubuntu.',
    ],
    proudOf: [
      '~980 deterministic automated tests spanning unit rules (100% line/branch coverage on dice & skill checks), full-game CLI playthroughs, headless `PixelGame` tests, graph reachability checks, and chi-square dice fairness.',
      'One shared save model and simulation core driving both a pixel-art Raylib client (with `EventSequencer`, weather, portraits, and `presentation.json`) and a retro terminal client.',
    ],
    learned: [
      'Designing strict engine/presentation boundaries pays off massively when adding a second visual front end (`RpgEngine.Pixel`) without rewriting game logic.',
      'Automated balance simulations (running thousands of scripted boss fights) catch difficulty spikes far earlier than manual playtesting alone.',
    ],
  },
  {
    slug: 'please-take-a-number',
    tapeCode: 'CH-02',
    category: 'game',
    featuredOnHome: true,
    title: 'Please Take a Number',
    tagline: 'First-person psychological horror mystery created for the Official Unity Game Jam 2026',
    genre: 'Psychological Horror / Interactive Fiction',
    team: 'Solo (1 developer)',
    role: 'Game Designer & Unity Programmer',
    timeframe: 'Game Jam (Nov 2026)',
    platform: 'HTML5 (Play in browser)',
    status: 'Released (Game Jam)',
    engineAndTools: ['Unity 6', 'C#', 'Unity Test Framework (431 EditMode tests)', 'WebGL'],
    testMetric: '431 EditMode tests · 4 branching endings',
    itchUrl: 'https://phanto-official.itch.io/please-take-a-number',
    coverImage: '/images/please-take-a-number/cover.png',
    screenshots: [
      {
        src: '/images/please-take-a-number/cover.png',
        alt: 'Please Take a Number cover image showing ticket 007',
        caption: 'Official Unity Game Jam 2026 ("Lucky Number" theme) — ticket #007.',
      },
      {
        src: '/images/please-take-a-number/shot-1.png',
        alt: 'Waiting room counter and seating area',
        caption: 'Slow-burn waiting-room atmosphere — observe patrons as the counter ticks upward.',
      },
      {
        src: '/images/please-take-a-number/shot-2.png',
        alt: 'Inspecting paper receipts and waiting room clues',
        caption: 'Diegetic inspection of paper receipts and ticket #007.',
      },
      {
        src: '/images/please-take-a-number/shot-3.png',
        alt: 'Branching dialogue interaction with waiting-room patron',
        caption: 'Choice-driven patron conversations affecting how you resolve your number.',
      },
      {
        src: '/images/please-take-a-number/shot-4.png',
        alt: 'Office shredder and waiting room climax',
        caption: 'Keep #007, trade tickets with another patron, or walk to the office shredder.',
      },
    ],
    shortSummary:
      'A concise ~10-minute first-person psychological horror mystery built solo in Unity 6 for the Official Unity Game Jam 2026 ("Lucky Number"), featuring four endings and 431 EditMode tests.',
    homeHighlights: [
      'Official Unity Game Jam 2026 entry built around slow-burn dread without jump scares',
      'First-person interaction, diegetic ticket/receipt inspection, and 4 branching endings',
      'Backed by 431 EditMode tests verifying narrative state, choices, and WebGL stability',
    ],
    overview:
      'You hold ticket #007 in a quiet, unsettling waiting room where everyone insists that number is lucky — yet nobody will explain why. Over roughly ten minutes, players talk to fellow patrons, inspect paper receipts, watch the counter tick upward, and decide whether to keep #007, trade tickets, or head to the office shredder.',
    contribution: [
      'Designed and built the complete solo game in Unity 6 for WebGL within the Official Unity Game Jam 2026 timeframe.',
      'Implemented first-person exploration/interaction (`E`), dialogue choices (`1/2/3` or click), ticket inspection (`Tab`), and accessibility/pause settings (`P`: audio volume, mouse sensitivity, reduced flashing).',
      'Structured branching narrative state and ending conditions deterministically so every decision path could be verified automatically.',
      'Built and verified 431 EditMode unit tests alongside hands-on WebGL playtesting.',
    ],
    proudOf: [
      'Achieving 431 EditMode tests even under tight game-jam constraints, keeping narrative state transitions bug-free across all 4 endings.',
      'Delivering psychological tension purely through pacing, waiting-room sound design, and player curiosity rather than chases or cheap jump scares.',
    ],
    learned: [
      'Scoped, self-contained WebGL experiences benefit hugely from upfront accessibility controls (sensitivity, volume, reduced flashing) and immediate cursor-lock onboarding.',
      'Testing dialogue and state machines in EditMode catches unreachable branches before building WebGL.',
    ],
    aiDisclosure:
      'Transparent itch.io disclosure: C# systems were generated and edited with AI coding agents (Claude Code, Google Antigravity, OpenAI Codex) under my architecture, review, 431 EditMode tests, and playtesting; 53 of 81 SFX via ElevenLabs and 28 synthesized in Python.',
  },
  {
    slug: 'cinderhold',
    tapeCode: 'CH-03',
    category: 'game',
    featuredOnHome: true,
    title: 'Cinderhold',
    tagline: 'Top-down 2D dungeon crawler with riposte combat, relics, pure-C# AI and 300-seed level verification',
    genre: '2D Action Dungeon Crawler / Roguelite',
    team: 'Solo (1 developer)',
    role: 'Gameplay & Systems Programmer',
    timeframe: 'Oct – Nov 2026',
    platform: 'HTML5 (Play in browser)',
    status: 'Released v1.0.0',
    engineAndTools: ['Unity 6', 'C#', 'ScriptableObjects', 'URP 2D Lights', 'Unity Test Framework (160 tests)', 'WebGL'],
    testMetric: '110 EditMode + 50 PlayMode tests · 300-seed verifier',
    itchUrl: 'https://phanto-official.itch.io/cinderhold',
    coverImage: '/images/cinderhold/cover.jpg',
    screenshots: [
      {
        src: '/images/cinderhold/cover.jpg',
        alt: 'Cinderhold title art: a knight on a cliff above the burning keep',
        caption: 'Cinderhold 1.0 — top-down 2D dungeon crawler built solo in Unity 6.',
      },
      {
        src: '/images/cinderhold/shot-1.png',
        alt: 'The knight landing a critical riposte on a slime beside a rat and a spider in the Ash Gate',
        caption: 'Dodging through an incoming blow primes a riposte: the next strike lands as a gold CRIT!',
      },
      {
        src: '/images/cinderhold/shot-2.png',
        alt: 'Drowned Vault room with a chest, a Cinder Shrine, a key and a padlocked gate',
        caption: 'Keys, padlocked gates, chests and Blood Pact shrines on seeded floors the 300-seed verifier keeps solvable.',
      },
      {
        src: '/images/cinderhold/shot-3.png',
        alt: 'A wraith, a cultist and armoured slimes surrounding the knight, with a red flame-wave telegraph',
        caption: 'Wraiths, armoured slimes and a cultist whose flame wave is telegraphed on the floor before it fires.',
      },
      {
        src: '/images/cinderhold/shot-4.png',
        alt: 'Enraged Cinderclaw in the Crucible with three Kilnfall seals branded on the floor',
        caption: 'Cinderclaw enrages at half health and brands three seals on the floor before each Kilnfall eruption.',
      },
      {
        src: '/images/cinderhold/shot-5.png',
        alt: 'Escape screen listing run time, kills, damage dealt, evades, crits and relics',
        caption: 'Escaping the keep ends the run with its statistics: time, kills, damage, evades, crits and relics.',
      },
    ],
    shortSummary:
      'A top-down 2D dungeon crawler in Unity 6: read the telegraph, dodge through the blow and riposte for a critical. Relics, shrines, traps and seeded floors lead to Cinderclaw, built on pure-C# enemy AI, data-driven ScriptableObjects and a 300-seed fairness verifier.',
    homeHighlights: [
      'Pure-C# enemy state machine running seven enemy types and a two-phase boss from EnemyDefinition data',
      'Seeded room stitching on Floors 1–2 guarded by a 300-seed flood-fill solvability check',
      '110 EditMode + 50 PlayMode tests covering combat, relics, hazards, saves & collisions',
    ],
    overview:
      'Read the telegraph, dodge through the blow, and turn it into a critical riposte. Swear an Expedition that retries from your latest checkpoint or an Iron Oath that ends at your first death, then descend through the Ash Gate and the Drowned Vault — relics from Cinder Shrines, chests, spike traps and explosive barrels on two seeded floors — before breaking Cinderclaw’s seal in the Crucible and escaping the keep.',
    contribution: [
      'Built the data-driven `WeaponData`, `EnemyDefinition` and `RelicData` ScriptableObject architecture over a pure-C# enemy state machine (Idle, Patrol, Chase, Attack, Flee).',
      'Implemented seeded room stitching for Floors 1–2 and wrote an automated 300-seed flood-fill fairness verifier guaranteeing keys and exits are never stranded.',
      'Implemented the combat loop — telegraphed swings, i-frame dodge, riposte criticals, hit-stop and knockback — with Keyboard & Mouse and full Gamepad bindings.',
      'Added the 1.0 roguelite layer: six relics, Blood Pact shrines, chests, spike traps, chainable explosive barrels, three new enemy archetypes and Cinderclaw’s enraged second phase.',
      'Built the fog-of-war minimap, relic bar and run statistics, plus an original two-theme score synthesised in code with combat layers.',
      'Maintained 110 EditMode + 50 PlayMode tests verifying combat, i-frame windows, relics, hazards, oath checkpoints, wall collisions and save persistence.',
    ],
    proudOf: [
      'Catching impossible dungeon layouts automatically via the 300-seed flood-fill verifier before any WebGL build goes out.',
      'Turning defence into offence: evading a hit opens a 2.5 s riposte window, so every dodge is also an attack decision.',
      'Cinderclaw is data, not code: the boss runs on the same attacker and state machine as a slime, with its enrage phase layered on top.',
    ],
    learned: [
      'Separating enemy decision-making into a pure-C# state brain makes AI behavior trivial to unit-test without scene setup.',
      'Keeping rules in pure models (HealthPool, SpikeTrapModel, MinimapModel) behind thin MonoBehaviours let the 1.0 features arrive with fast EditMode tests.',
      'Telegraphed attacks and crisp i-frame feedback make 2D top-down combat feel fair even on browser WebGL framerates.',
    ],
    aiDisclosure:
      'Transparent itch.io disclosure: designed and directed by Tymoteusz Jaskólski; most code authored with Claude Code under my architecture, design rules, code/test review and WebGL playtesting. The title illustration is AI-generated; tiles, fonts and SFX are CC0 Kenney assets alongside original pixel art, and the score is original.',
  },
  {
    slug: 'push-comes-to-shove',
    tapeCode: 'CH-04',
    category: 'game',
    featuredOnHome: true,
    title: 'Push Comes to Shove',
    tagline: 'Deterministic isometric turn-based tactics with live board-copy push outcome forecasting',
    genre: 'Turn-Based Isometric Tactics / Puzzle',
    team: 'Solo (1 developer)',
    role: 'Gameplay & Tactics Engine Programmer',
    timeframe: 'Mar 2026 – v0.6.0',
    platform: 'HTML5 (Play in browser)',
    status: 'In Development (Playable v0.6.0)',
    engineAndTools: ['Unity 6', 'C#', 'Input System', 'BFS & State Simulation', '72 EditMode tests', 'WebGL'],
    testMetric: '72 EditMode tests · Zero-RNG Push Forecast',
    itchUrl: 'https://phanto-official.itch.io/push-comes-to-shove',
    coverImage: '/images/push-comes-to-shove/cover.png',
    screenshots: [
      {
        src: '/images/push-comes-to-shove/cover.png',
        alt: 'Push Comes to Shove cover showing isometric tactics board',
        caption: 'Push Comes to Shove — deterministic isometric tactics inspired by Into the Breach.',
      },
      {
        src: '/images/push-comes-to-shove/shot-1.png',
        alt: 'Squad deployment phase on isometric board',
        caption: 'Deploy your squad across five ASCII-authored isometric boards.',
      },
      {
        src: '/images/push-comes-to-shove/shot-2.png',
        alt: 'Attack push forecast showing collision and pit knockout preview',
        caption: 'Board-copy simulation (Attack.SimulatePushes & UnitForecast) previews exact collisions.',
      },
      {
        src: '/images/push-comes-to-shove/shot-3.png',
        alt: 'Piercing ranger shot pushing multiple foes in a line',
        caption: 'Distinct unit push & counter rules (Soldier, Archer, Ranger, Orc Brute).',
      },
      {
        src: '/images/push-comes-to-shove/shot-4.png',
        alt: 'Enemy intent resolution step by step',
        caption: 'Fixed damage with zero RNG — read enemy intents and chain wall/pit collisions.',
      },
      {
        src: '/images/push-comes-to-shove/shot-5.png',
        alt: 'Level progression and tactical board layout',
        caption: 'Five hand-authored tactical puzzles verified for solvability via 72 EditMode tests.',
      },
    ],
    shortSummary:
      'A deterministic isometric turn-based tactics prototype in Unity 6 with zero RNG, ASCII-authored boards, and a live board-copy forecast showing push chains, collisions, and pit knockouts before committing.',
    homeHighlights: [
      'Board-copy simulation (`Attack.SimulatePushes` & `UnitForecast`) previewing every push & counter',
      'Isometric grid turn engine with BFS pathing, State-pattern modes, and Unity Input System',
      '72 EditMode tests guarding push chains, retaliation, unit weaknesses, and level solvability',
    ],
    overview:
      'Deploy your squad on an isometric grid and outmaneuver enemies across five hand-authored tactical boards where damage is fixed and every outcome is deterministic. Shove foes into rocks or allies for collision damage, knock them straight into pits for instant KOs, and exploit piercing weaknesses against Orc Brutes.',
    contribution: [
      'Built the isometric grid turn engine (`TurnManager`, unit placement, BFS movement range, State-pattern interaction modes) and migrated input to the Unity Input System.',
      'Implemented board-copy tactical forecasting (`Attack.SimulatePushes` & `UnitForecast`) so hovering a target previews landing tiles, collision damage, pit KOs, and counter tags before committing.',
      'Created an ASCII board authoring pipeline supporting deployment zones, pit hazards, rock cover, and ScriptableObject-driven unit/level data.',
      'Backed core mechanics with 72 EditMode tests checking BFS pathfinding, multi-unit push chains, retaliation, piercing weaknesses (+50% dmg), and guaranteed level solvability.',
    ],
    proudOf: [
      'Clean separation between the simulated board-copy preview (`SimulatePushes`) and actual turn execution — zero divergence between previewed and actual outcomes.',
      'Rapid iteration of 5 levels using readable ASCII board definitions verified automatically by solvability tests.',
    ],
    learned: [
      'Tactical games feel dramatically sharper when players have 100% deterministic forecasts rather than hidden probability math.',
      'Modeling grid mutations over immutable/copied board states simplifies both UI previews and unit testing.',
    ],
    aiDisclosure:
      'Transparent itch.io disclosure: Designed and specified by Tymoteusz Jaskólski (evolved from my Turn-Based Tactics Prototype); most code written with Claude Code under my direction, review, 72 EditMode tests, and WebGL playtesting (Kenney/Sanctum Pixel/cynicmusic assets).',
  },
  {
    slug: 'horde-hours',
    tapeCode: 'CH-05',
    category: 'game',
    featuredOnHome: true,
    title: 'Horde Hours',
    tagline: '3D survivors-like featuring a 10-minute SpawnDirector, object pooling & 175-enemy benchmark',
    genre: '3D Action / Survivors-like',
    team: 'Solo (1 developer)',
    role: 'Gameplay & Performance Programmer',
    timeframe: 'Live v0.4.0 (2026)',
    platform: 'HTML5 (Play in browser)',
    status: 'In Development (Playable v0.4.0)',
    engineAndTools: ['Unity 6', 'C#', 'NavMesh Steering', 'Object Pooling', '58 EditMode tests', 'WebGL'],
    testMetric: '58 EditMode tests · 175-enemy 8:00 load benchmark',
    itchUrl: 'https://phanto-official.itch.io/horde-hours',
    coverImage: '/images/horde-hours/cover.png',
    screenshots: [
      {
        src: '/images/horde-hours/cover.png',
        alt: 'Horde Hours cover art',
        caption: 'Horde Hours — solo 3D survivors-like in Unity 6.',
      },
      {
        src: '/images/horde-hours/shot-1.png',
        alt: 'Horde Hours auto-firing weapons and enemy waves',
        caption: 'Six auto-firing weapons (Axe, Fireball, Lightning Strike, Galactic Aura, Static Field, Whip).',
      },
      {
        src: '/images/horde-hours/shot-2.png',
        alt: 'Horde Hours dense wave combat with stacked damage numbers',
        caption: 'Pooled enemies, projectiles, VFX, and stacked damage popups with accelerating XP magnets.',
      },
      {
        src: '/images/horde-hours/shot-3.png',
        alt: 'Horde Hours level-up upgrade drafting UI',
        caption: 'Level-up upgrade drafting combining 5-level weapons and passive items.',
      },
      {
        src: '/images/horde-hours/shot-4.png',
        alt: 'Horde Hours late-game elite and Horde Lord wave',
        caption: '10-minute SpawnDirector curve culminating in gold elites (5:00) and the Horde Lord (9:00).',
      },
    ],
    shortSummary:
      'A solo 3D survivors-like built in Unity 6 for WebGL, driven by a pure-C# 10-minute SpawnDirector, full object pooling, staggered NavMesh AI roles, and a 175-enemy load benchmark.',
    homeHighlights: [
      'Pure-C# 10-minute `SpawnDirector` pacing 4 distinct enemy roles (rush, orbit, kite, tank) + bosses',
      'Object pooling across enemies, projectiles, VFX, and stacked damage numbers for WebGL smoothness',
      '58 EditMode tests + automated 175-enemy 8:00-minute load benchmark & save/continue support',
    ],
    overview:
      'Survive a ten-minute night against escalating waves of monsters. Weapons fire automatically while you focus on positioning, dodging four distinct enemy AI roles, vacuuming accelerating XP gems, and drafting weapon and passive upgrades before facing gold elites at 5:00 and the Horde Lord at 9:00.',
    contribution: [
      'Engineered a pure-C# 10-minute `SpawnDirector` curve orchestrating four distinct enemy steering behaviors (rush, orbit, kite, tank) plus timed elite and boss encounters.',
      'Implemented object pooling for enemies, projectiles, VFX, and damage popups alongside staggered NavMesh updates to keep frame times stable in WebGL.',
      'Built a game-feel pass including low-HP heartbeat vignette, stacked damage numbers, accelerating XP magnets, Save & Quit (`Continue`), and a Screen Effects accessibility toggle.',
      'Verified pacing and runtime stability with 58 EditMode tests and a 175-enemy 8:00 load benchmark.',
    ],
    proudOf: [
      'Keeping 175 concurrent 3D NavMesh enemies, auto-weapons, and popups running smoothly inside a WebGL browser build.',
      'Using a pure-C# `SpawnDirector` so wave curves and enemy budgets can be validated deterministically in EditMode tests.',
    ],
    learned: [
      'Staggering AI steering updates and pooling damage popups eliminates WebGL GC spikes during dense late-game hordes.',
      'Adding Save & Quit + audio/screen-effects toggles early dramatically improves player retention during 10-minute runs.',
    ],
    aiDisclosure:
      'Transparent itch.io disclosure: Design & code by Tymoteusz Jaskólski (v0.2.0–v0.4.0 systems built with Claude Code under my direction and playtesting; Asset Store & CC0 audio/models; AI-generated icons).',
  },
  {
    slug: 'eternity-keeper',
    tapeCode: 'CH-06',
    category: 'tool',
    featuredOnHome: false,
    title: 'Eternity Keeper (v1.2.0)',
    tagline: 'Pillars of Eternity save editor & character importer/exporter revived from abandoned v0.21a to v1.2.0',
    genre: 'Game Tooling / Open-Source Desktop Application',
    team: 'Fork & Overhaul (Maintainer & Lead Developer; original v0.21a by Fyorl)',
    role: 'Maintainer & Lead Developer (v0.21a → v1.2.0)',
    timeframe: 'Jul – Nov 2026 (112 commits)',
    platform: 'Windows 10/11 x64 (Installer & Portable ZIP)',
    status: 'Released v1.2.0 (499 total downloads)',
    engineAndTools: ['Java', 'Maven / pom.xml', 'Reverse-Engineered Binary/Save Format', '223 Main + 105 Test Java Files'],
    testMetric: '112 commits · 5 releases · 499 downloads · 105 test files',
    githubUrl: 'https://github.com/phanto17/eternity-keeper',
    releasesUrl: 'https://github.com/phanto17/eternity-keeper/releases',
    coverImage: '/images/eternity-keeper/inventory.png',
    screenshots: [
      {
        src: '/images/eternity-keeper/inventory.png',
        alt: 'Eternity Keeper Inventory tab showing party equipment and shared stash',
        caption: 'Inventory tab — equipment around character portraits, weapon sets, and shared stash.',
      },
      {
        src: '/images/eternity-keeper/character.png',
        alt: 'Eternity Keeper Character sheet editor',
        caption: 'Character tab — attributes, skills, class/culture/background bonuses, and portraits.',
      },
      {
        src: '/images/eternity-keeper/abilities.png',
        alt: 'Eternity Keeper Abilities, talents and wizard grimoire editor',
        caption: 'Abilities tab — class/race abilities, talent grants, and 4-spells-per-level grimoires.',
      },
      {
        src: '/images/eternity-keeper/stronghold.png',
        alt: 'Eternity Keeper Stronghold upgrades and roster management',
        caption: 'Stronghold tab — Caed Nua upgrades, Prestige/Security calculation, hirelings, and prisoners.',
      },
    ],
    shortSummary:
      'Took over an abandoned Pillars of Eternity save editor (last updated at v0.21a) and refactored its save model, serialization safety, and feature set through 5 public releases to v1.2.0 with ~500 downloads.',
    homeHighlights: [
      '112 commits refactoring legacy serialization onto a unified, tree-aware save model',
      'Atomic `.savegame` replacement, automatic rotating backups, session Undo/Redo & save diffing',
      '499 downloads across 5 GitHub Releases; verified on Pillars of Eternity v3.9.5 & synced to v3.10.0',
    ],
    overview:
      'Eternity Keeper is a desktop save editor and character/loadout porter for Pillars of Eternity (Steam, GOG, and Epic). Forked from Fyorl’s long-stalled v0.21a codebase, I modernized and hardened the editor over 112 commits into full release v1.2.0 — supporting character attributes, inventory, abilities, wizard grimoires, stronghold state, companion resurrection, `.chr`/`.loadout` export/import, global Ctrl+F search, and plain-English save comparison.',
    contribution: [
      'Maintained the fork from initial beta builds (`v1.0.0-beta`) through five releases up to **`v1.2.0`** (Nov 2026), reaching **499 total downloads** and 5 GitHub stars.',
      'Refactored legacy packet/sub-component mutation paths (`findPacketById` / `findSubComponent`) onto a single authoritative save model that preserves object tree invariants and derives list capacities/leading counts cleanly on write.',
      'Implemented **atomic `.savegame` & `.chr` replacement** (write to sibling temp file, create backup, then move into place) so interrupted writes never corrupt player saves.',
      'Added full playthrough ID isolation and stash preservation when importing a `.chr` watcher into another save, companion resurrection (including personal quest restoration), save comparison, and serializer sync with *Pillars of Eternity* v3.9.5 / v3.10.0.',
    ],
    proudOf: [
      'Shipping a reliable desktop tool used by real RPG players (~500 downloads across 5 releases) with zero data-loss regressions thanks to atomic saves and backups.',
      'Maintaining strict architectural invariants documented alongside 105 Java test files across a 223-file legacy codebase.',
    ],
    learned: [
      'Working effectively in legacy codebases: writing invariants and tests around fragile binary/object serialization before removing old mirror paths.',
      'Real users find subtle edge cases (like playthrough IDs bleeding into autosaves on character import) — defensive tooling and automatic backups are non-negotiable.',
    ],
  },
  {
    slug: 'garden-sim-vr',
    tapeCode: 'CH-07',
    category: 'vr',
    featuredOnHome: false,
    title: 'Garden Simulator VR',
    tagline: 'VR gardening & trade simulation in Unity URP — inventory, shopkeeper economy, seed/mushroom growth & pests',
    genre: 'VR Simulation (Team Project)',
    team: '5-person team (Unity 2022.3 LTS / OpenXR)',
    role: 'Gameplay & Economy Programmer (Inventory, Vendor, Growth & Pests)',
    timeframe: 'Jun – Jul 2026',
    platform: 'PC VR / OpenXR (Unity 2022.3.52f1)',
    status: 'Team Prototype Completed',
    engineAndTools: ['Unity 2022.3.52f1 (URP)', 'XR Interaction Toolkit 3.0.3', 'OpenXR 1.13.0', 'C#', 'ScriptableObjects'],
    testMetric: 'Modular Economy + Growth + Pest Systems in VR',
    coverImage: '/images/garden-sim-vr/architecture.svg',
    screenshots: [],
    shortSummary:
      'Built the VR player inventory, physical vendor & crate-deposit trade loop, seed/fruit/wild-mushroom growth systems, pest infestation hazard, and XR interaction fixes in a 5-person Unity VR project.',
    homeHighlights: [
      'ScriptableObject `ItemDefinition` & `ShopCatalog` driving `Inventory`, `Vendor`, and `ShopPanelUI`',
      'Physics-overlap `CrateDeposit`, `TrashCan` cleanup, and grab-to-collect (`CollectOnGrab`) XR flow',
      'Multi-stage `PlantGrowth`, `WildMushroomSpawner`, and timed `PestInfestation` clearing loop',
    ],
    overview:
      'Garden Simulator VR is a five-person Unity VR project built on URP, OpenXR, and XR Interaction Toolkit 3.0.3. Players buy seeds from a physical merchant, plant and water crops in GrowBoxes, defend growing plants from bug swarms, harvest fruits and wild meadow mushrooms, and deposit produce into crates to earn coins.',
    contribution: [
      'Engineered the complete **ScriptableObject economy & inventory layer**: `ItemDefinition`, `ShopCatalog`, `Inventory` (singleton store with coin balance and `OnChanged` event-driven UI), `InventoryPanelUI`, `ShopPanelUI`, and `ShopRowUI`.',
      'Implemented the **VR Shopkeeper & Crate Trade Loop**: `Vendor` (`XRBaseInteractable` trade toggle, optional `autoCloseDistance`, physical counter seed spawning via `purchaseSpawnPoint`), `CrateDeposit` (physics `Physics.OverlapBox` scan ignoring held items + deferred-destroy double-deposit guard), `CollectOnGrab`, and `TrashCan` for dead plant disposal.',
      'Built and extended the **seed, fruit, and wild mushroom growth systems**: `PlantGrowth` (multi-stage coroutine with `GrowthCondition` gating, progress ring UI, and physics-freeze fix during underground-to-surface emergence), `PlantingSocket`, `PlantStage`, `FruitCluster` / `FruitGrab`, and `WildMushroomSpawner` (raycasted terrain placement, minimum spacing, and steady population replenishment).',
      'Implemented the **Pest Infestation system** (`PestInfestation` + `BugSwarmVisual`): probability rolls after watering, world-space countdown ring & `Clear Bugs` XR button, and replacement with a `deadPrefab` aligned to root collider bounds if neglected.',
    ],
    proudOf: [
      'Replacing fragile `OnTriggerEnter`/`OnTriggerExit` crate tracking with an explicit `Physics.OverlapBox` scan on deposit that filters out items still held by `XRGrabInteractable.isSelected`.',
      'Fixing subtle Unity VR physics glitches — e.g., freezing non-kinematic Rigidbodies during scripted `PlantGrowth` stage transitions so gravity never caused plants to sink into pots.',
    ],
    learned: [
      'In VR, physical interactions (grabbing, dropping into crates, poking world-space UI) break traditional flat-screen trigger assumptions — checking `XRGrabInteractable.isSelected` prevents duplicate pickups and accidental deposits.',
      'Event-driven ScriptableObject inventories make it easy for multiple teammates’ harvest and planting scripts to plug into one shared economy.',
    ],
  },
];

export const HOME_PROJECTS = PROJECTS.filter((p) => p.featuredOnHome);
export const ALL_PROJECT_MAP = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));
