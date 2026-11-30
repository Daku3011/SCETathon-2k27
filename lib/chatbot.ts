import { event } from "@/data/event";
import { problems, themes, type Problem } from "@/data/problems";
import { evaluationCriteria } from "@/components/evaluation/evaluationData";
import { matchesSearch } from "@/lib/search";

export interface ChatLink {
  label: string;
  href: string;
}

export interface ChatReply {
  title?: string;
  paragraphs: string[];
  bullets?: string[];
  links?: ChatLink[];
  followUps?: string[];
  inScope: boolean;
}

const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "could", "do", "does",
  "for", "from", "get", "give", "have", "how", "i", "in", "is", "it", "list",
  "me", "my", "of", "on", "or", "our", "please", "related", "say", "show",
  "tell", "that", "the", "their", "there", "these", "this", "to", "us", "we",
  "what", "when", "where", "which", "who", "why", "will", "with", "would",
  "you", "your", "about", "any", "all", "info", "information", "details",
  "detail", "explain", "problem", "problems", "statement", "statements",
  "scetathon", "event", "hackathon",
]);

const RUN_SHEET = [
  "29 Jan · 09:30 – 10:45 AM — Squad Check-in & Hardware Setup (Confirmed)",
  "29 Jan · 11:00 AM — Official Kickoff & 24h Clock Starts (Confirmed)",
  "29 Jan · 04:00 PM — Checkpoint 1: Architecture Review (Provisional)",
  "29–30 Jan · 12:00 AM Midnight — Checkpoint 2: Midnight Core Progress (Provisional)",
  "30 Jan · 08:00 AM — Morning Sprint & Code Freeze Prep (Provisional)",
  "30 Jan · 11:00 AM — Code Freeze & Submission Lock (Confirmed)",
  "30 Jan · 12:00 PM – 03:00 PM — Jury Demonstrations & Project Showcase (Provisional)",
  "30 Jan · 04:30 PM — Valedictory & Awards Ceremony (Provisional)",
];

export const STARTER_QUESTIONS = [
  "When is registration & what are the deadlines?",
  "Explain Round 1 & Round 2 format",
  "What are the 3 themes?",
  "Team size & eligibility rules",
  "Judging criteria & weights",
  "Show SC-01 details",
];

function normalizeTokens(text: string): string[] {
  return text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

function formatProblemDetail(p: Problem): ChatReply {
  return {
    title: `${p.code}: ${p.title}`,
    paragraphs: [
      `Theme: ${p.category}`,
      `Brief Description: ${p.description}`,
      `Expected Solution: ${p.expectedSolution.replace(/\n+/g, " — ")}`,
    ],
    bullets: p.outcome.split("\n").filter(Boolean),
    links: [
      {
        label: `Open ${p.code} in Challenge Terminal`,
        href: `/problems?domain=${encodeURIComponent(p.category)}`,
      },
    ],
    followUps: [
      "What are the 3 themes?",
      "Explain Round 1 & Round 2 format",
      "Judging criteria & weights",
    ],
    inScope: true,
  };
}

function scoreProblems(query: string): { problem: Problem; score: number }[] {
  const tokens = normalizeTokens(query);
  if (tokens.length === 0) return [];

  const scored: { problem: Problem; score: number }[] = [];

  for (const p of problems) {
    let score = 0;
    const titleLower = p.title.toLowerCase();
    const themeLower = p.category.toLowerCase();
    const descLower = p.description.toLowerCase();
    const solLower = p.expectedSolution.toLowerCase();
    const outLower = p.outcome.toLowerCase();
    const fullText = `${p.code} ${p.title} ${p.category} ${p.description} ${p.expectedSolution} ${p.outcome}`;

    if (matchesSearch(fullText, query)) {
      score += 12;
    }

    for (const tok of tokens) {
      if (titleLower.includes(tok)) score += 6;
      if (themeLower.includes(tok)) score += 4;
      if (solLower.includes(tok)) score += 3;
      if (descLower.includes(tok)) score += 2;
      if (outLower.includes(tok)) score += 2;
    }

    if (score > 0) {
      scored.push({ problem: p, score });
    }
  }

  return scored.sort((a, b) => b.score - a.score);
}

interface IntentMatch {
  id: string;
  score: number;
  reply: () => ChatReply;
}

function matchEventIntent(q: string): IntentMatch | null {
  const has = (patterns: RegExp[]) =>
    patterns.reduce((acc, re) => acc + (re.test(q) ? 1 : 0), 0);

  const candidates: IntentMatch[] = [
    {
      id: "registration",
      score: has([
        /\bregistrat/i,
        /\bregister\b/i,
        /\bsign\s*up\b/i,
        /\benroll/i,
        /\bapply\b/i,
        /\bportal\b/i,
        /\bform\b/i,
        /\bfee\b|\bfree\b|\bcost\b|\bpay\b|\bcharge/i,
        /\b26\s*dec|\b1\s*dec|\bdecember\b/i,
      ]) * 3,
      reply: () => ({
        title: "Registration & Entry Details",
        paragraphs: [
          `Registrations for ${event.name} open on ${event.registrationStartFormatted} and close on ${event.registrationCloseFormatted}. The direct registration link and the official Round 1 presentation template will go live on this website on ${event.templateReleaseDate}.`,
          "Participation is completely free for all shortlisted teams. Meals, power, campus workspace, and high-speed WiFi are provided during the on-campus finale.",
        ],
        bullets: [
          `Opens & template released: ${event.registrationStartFormatted}`,
          `Registration closes: ${event.registrationCloseFormatted}`,
          `Squad size required: ${event.team[0]} to ${event.team[1]} students`,
          "Entry fee: Free for shortlisted squads",
        ],
        links: [{ label: "View Full Schedule", href: "/timeline" }],
        followUps: [
          "Explain Round 1 & Round 2 format",
          "Team size & eligibility rules",
        ],
        inScope: true,
      }),
    },
    {
      id: "rounds",
      score: has([
        /\bround\s*1\b|\br1\b/i,
        /\bround\s*2\b|\br2\b/i,
        /\brounds?\b|\bselection\b|\bshortlist/i,
        /\bvideo\b|\brecorded\b|\bpitch\b|\bpresentation\b/i,
        /\btemplate\b/i,
        /\b5[-\s]?day|\b5[-\s]?min/i,
        /\b1\s*jan|\b16\s*jan/i,
        /\bhybrid\b/i,
      ]) * 3,
      reply: () => ({
        title: "Selection Rounds & Deadlines",
        paragraphs: [
          `${event.name} follows a three-stage progression: Round 1 (5-minute recorded video presentation), Round 2 (hybrid jury defense for shortlisted squads), and the 24-hour on-campus Grand Finale.`,
        ],
        bullets: [
          `Template Release: ${event.templateReleaseDate} directly on the website.`,
          `Round 1 (${event.round1Window}): Submit a ${event.round1Format}. Submission deadline: ${event.round1DeadlineFormatted}.`,
          `Round 2 (${event.round2DateFormatted}): ${event.round2Eligibility} — live hybrid (online/offline) presentation and defense.`,
          `Grand Finale (${event.displayDate}): 24-hour continuous on-campus prototype sprint at SCET, Surat.`,
        ],
        links: [
          { label: "View Schedule & Timeline", href: "/timeline" },
          { label: "Judging Process", href: "/evaluation" },
        ],
        followUps: [
          "When is registration & what are the deadlines?",
          "Judging criteria & weights",
        ],
        inScope: true,
      }),
    },
    {
      id: "schedule",
      score: has([
        /\brun[-\s]?sheet\b|\bagenda\b|\bschedule\b|\btimeline\b/i,
        /\bkickoff\b|\bcheck[-\s]?in\b|\bmidnight\b|\bcheckpoint\b|\bfreeze\b|\bvaledictory\b|\bawards\b/i,
        /\b29[-\s]?30\b|\b28[-\s]?29\b|\b29\s*jan|\b30\s*jan|\b28\s*jan|\bdates?\b|\bwhen\b|\btime\b|\b24\s*hour/i,
      ]) * 3,
      reply: () => ({
        title: `Event Dates & 24-Hour Run-Sheet (${event.displayDate})`,
        paragraphs: [
          `${event.name} is scheduled for ${event.displayDate} at ${event.college} (SCET), Surat, with kickoff at 11:00 AM IST on 29 January 2027 (24 continuous hours).`,
          "Note: Both the website and promotional poster currently list 29–30 January 2027 (earlier materials referenced 28–29 January 2027 — final date confirmation rests with the organizers).",
        ],
        bullets: RUN_SHEET,
        links: [{ label: "Open Timeline & Run-Sheet", href: "/timeline" }],
        followUps: [
          "Explain Round 1 & Round 2 format",
          "Where is the venue?",
        ],
        inScope: true,
      }),
    },
    {
      id: "team_rules",
      score: has([
        /\bteam\b|\bsquad\b|\bmembers?\b|\bsize\b|\bsolo\b|\bindividual\b|\binterdisciplinary\b|\bcross[-\s]?department/i,
        /\beligib|\bmca\b|\bb\.?tech\b|\bm\.?tech\b|\bdiploma\b|\bcollege\b|\buniversity\b|\bwho can\b/i,
        /\bbring\b|\blaptop\b|\bfood\b|\bmeals?\b|\bwifi\b|\bnetwork\b|\baccommodation\b/i,
        /\brules?\b|\bguideline|\bsafety\b|\boriginal|\bopen[-\s]?source|\bmanual\b/i,
      ]) * 3,
      reply: () => ({
        title: "Team Size, Eligibility & Field Manual",
        paragraphs: [
          `Teams must have ${event.team[0]} to ${event.team[1]} members. Cross-department and interdisciplinary squads (e.g. software + electronics + chemical/design) are strongly encouraged.`,
          "Students enrolled in undergraduate (B.Tech), postgraduate (M.Tech, MCA, Integrated MCA), or diploma engineering programmes across recognized colleges and universities are eligible with valid institutional ID.",
        ],
        bullets: [
          "What to bring: Valid college ID cards, laptops, chargers, hardware components/sensors needed for your build, and personal essentials.",
          "Provided on campus: Meals, power, workspace in SCET labs, and high-speed campus WiFi.",
          "Originality: All code and prototypes built during the 24 hours must be original work created on site (open-source tools and public APIs allowed with attribution).",
          "Hardware Safety: IoT, robotics, and embedded builds must follow SCET electrical and lab safety protocols.",
        ],
        links: [{ label: "Read Field Manual & Rules", href: "/guidelines" }],
        followUps: [
          "When is registration & what are the deadlines?",
          "Judging criteria & weights",
        ],
        inScope: true,
      }),
    },
    {
      id: "judging",
      score: has([
        /\bjudg/i,
        /\bevaluat/i,
        /\bcriteri/i,
        /\bweight|\bmarks?\b|\bscore|\bpoints?\b|\brubric\b/i,
        /\bjury\b|\bprototype\b.*\bcomplete/i,
      ]) * 3,
      reply: () => ({
        title: "Evaluation Criteria & Judging Process",
        paragraphs: [
          "Projects are evaluated by panels of academic faculty and senior industry practitioners across five weighted criteria totaling 100%.",
          "What if a prototype isn't 100% finished? Hackathons value working proof-of-concepts, clear architecture, and demonstrable progress — present your functional core and explain the roadmap.",
        ],
        bullets: evaluationCriteria.map(
          (c) => `${c.title} — ${c.weight}%: ${c.description}`
        ),
        links: [{ label: "Open Interactive Evaluation Rubric", href: "/evaluation" }],
        followUps: [
          "Explain Round 1 & Round 2 format",
          "Team size & eligibility rules",
        ],
        inScope: true,
      }),
    },
    {
      id: "themes",
      score: has([
        /\bthemes?\b/i,
        /\btracks?\b/i,
        /\bhow many problem/i,
        /\ball problem/i,
        /\blist.*problem/i,
        /\bsmart.*campus\b/i,
        /\bai for humanity\b/i,
        /\bindustry 5\.?0\b/i,
      ]) * 3,
      reply: () => ({
        title: "Three Official Themes (23 Problem Statements)",
        paragraphs: [
          "Students from all engineering disciplines and MCA come together across three official themes (currently 23 problem statements):",
        ],
        bullets: themes.map((t) => {
          const count = problems.filter((p) => p.category === t.name).length;
          const codes = problems
            .filter((p) => p.category === t.name)
            .map((p) => p.code)
            .join(", ");
          return `${t.name} (${count} problems: ${codes}) — ${t.description}`;
        }),
        links: [{ label: "Browse All Problem Statements", href: "/problems" }],
        followUps: [
          "Show SC-01 details",
          "Show AH-01 details",
          "Show IN-01 details",
        ],
        inScope: true,
      }),
    },
    {
      id: "venue",
      score: has([
        /\bvenue\b|\blocation\b|\baddress\b|\bwhere\b|\bmap\b|\bdirections?\b|\bcampus\b|\bathwalines\b|\bsurat\b|\bgujarat\b/i,
      ]) * 3,
      reply: () => ({
        title: "Venue & Campus Location",
        paragraphs: [
          `${event.name} is hosted at ${event.college} (${event.university}), ${event.venue}.`,
        ],
        bullets: [
          `Campus: ${event.college}`,
          `University: ${event.university}`,
          `Address: ${event.venue}`,
        ],
        links: [
          { label: "About & Campus Map", href: "/about#contact" },
          { label: "Open Google Maps", href: event.map },
        ],
        followUps: [
          "Who are the organizers & coordinators?",
          "When is registration & what are the deadlines?",
        ],
        inScope: true,
      }),
    },
    {
      id: "organizers",
      score: has([
        /\borganiz|\bcommittee\b|\bcoordinat|\bfaculty\b|\bstudent.*team|\bleads?\b|\bhead\b/i,
        /\bcontact\b|\bemail\b|\bphone\b|\bcall\b|\binstagram\b|\blinkedin\b|\bsocial/i,
        /\bnehal\b|\bjaydeep\b|\banand\b|\bjaimin\b|\bdharm\b|\bsiya\b|\bdwarkesh\b/i,
      ]) * 3,
      reply: () => ({
        title: "Organizing Committee & Contact",
        paragraphs: [
          `${event.name} is organized jointly by all Departments of Engineering at ${event.college}, Surat.`,
          `Direct email: ${event.email} · Campus phone: ${event.phone}`,
        ],
        bullets: [
          ...event.facultyCoordinators.map(
            (f) => `Faculty Coordinator: ${f.name} (${f.dept})`
          ),
          ...event.studentTeam.map(
            (s) => `Student Head: ${s.name} — ${s.role}`
          ),
        ],
        links: [{ label: "View Committee & Contact Form", href: "/about" }],
        followUps: [
          "Where is the venue?",
          "What are the 3 themes?",
        ],
        inScope: true,
      }),
    },
    {
      id: "prizes_sponsors_results",
      score: has([
        /\bprize|\breward|\bcash\b|\bwin\b|\bbounty|\bbounties\b|\baward\b/i,
        /\bsponsor|\bpartner/i,
        /\bresult|\bqualified\b|\bwinner|\bpodium\b|\barchive\b|\bnovex\b|\b1\.0\b|\bpast edition/i,
      ]) * 3,
      reply: () => ({
        title: "Prizes, Sponsors, Results & Past Edition",
        paragraphs: [
          `Prizes: ${event.prizesNotice}`,
          `Sponsors: ${event.sponsorsNotice}`,
          `Results & Winners: Qualified teams will be published after Round 1 evaluations conclude, and final 2027 winners will be announced after the closing ceremony on 30 January 2027.`,
          `Past Edition (SCETATHON 1.0): Team Novex won First Place in Computer Engineering with the Swach App.`,
        ],
        links: [
          { label: "Event Partners", href: "/sponsors" },
          { label: "SCETATHON 1.0 Gallery", href: "/gallery" },
        ],
        followUps: [
          "Judging criteria & weights",
          "When is registration & what are the deadlines?",
        ],
        inScope: true,
      }),
    },
    {
      id: "overview",
      score: has([
        /\bwhat is scetathon\b|\babout scetathon\b|\btell me about\b|\boverview\b|\bsummary\b/i,
      ]) * 2,
      reply: () => ({
        title: `${event.name} — ${event.tagline}`,
        paragraphs: [
          event.intro,
          `Key details: ${event.displayDate} at SCET, Surat · 24 continuous hours · Teams of ${event.team[0]}–${event.team[1]} · Three Themes (23 problem statements).`,
        ],
        links: [
          { label: "Explore Problem Statements", href: "/problems" },
          { label: "Schedule & Timeline", href: "/timeline" },
        ],
        followUps: [
          "When is registration & what are the deadlines?",
          "What are the 3 themes?",
          "Explain Round 1 & Round 2 format",
        ],
        inScope: true,
      }),
    },
  ];

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0].score > 0 ? candidates[0] : null;
}

export function answerEventQuestion(rawQuery: string): ChatReply {
  const query = rawQuery.trim();
  if (!query) {
    return {
      title: "SCETATHON 2.0 Site Helper",
      paragraphs: [
        "Ask me anything about SCETATHON 2.0 — problem statements, themes, registration dates, Round 1 & Round 2, the 24-hour schedule, team rules, judging criteria, venue, or organizers.",
      ],
      followUps: STARTER_QUESTIONS,
      inScope: true,
    };
  }

  // 1. Greetings / Help
  if (/^(hi|hello|hey|namaste|hola|help|what can you do|start|menu|who are you)[!?. ]*$/i.test(query)) {
    return {
      title: "SCETATHON 2.0 Site Helper",
      paragraphs: [
        "Hi! I'm the SCETATHON 2.0 event assistant. I can answer questions strictly related to SCETATHON 2.0 at SCET, Surat — including any of the 23 problem statements (SC-01 to IN-08), the 3 themes, registration, Round 1/2 format, rules, judging weights, venue, and organizers.",
      ],
      followUps: STARTER_QUESTIONS,
      inScope: true,
    };
  }

  // 2. Direct Problem Code Lookup (e.g. SC-01, AH 03, in07)
  const codeMatch = query.match(/\b(sc|ah|in)[-\s]?0?(\d{1,2})\b/i);
  if (codeMatch) {
    const prefix = codeMatch[1].toUpperCase();
    const num = parseInt(codeMatch[2], 10);
    const normalized = `${prefix}-${String(num).padStart(2, "0")}`;
    const found = problems.find((p) => p.code === normalized);
    if (found) {
      return formatProblemDetail(found);
    }
    return {
      title: `Problem Code ${normalized} Not Found`,
      paragraphs: [
        `There is no problem statement with code ${normalized}. The 23 official SCETATHON 2.0 codes are SC-01 to SC-08 (Smart Campus & Cities), AH-01 to AH-07 (AI for Humanity), and IN-01 to IN-08 (Industry 5.0).`,
      ],
      links: [{ label: "Browse All 23 Problems", href: "/problems" }],
      followUps: ["Show SC-01 details", "Show AH-01 details", "Show IN-01 details"],
      inScope: true,
    };
  }

  // 3. Score both event intents and problem-statement topic matches
  const bestIntent = matchEventIntent(query);
  const problemMatches = scoreProblems(query);
  const topProblemScore = problemMatches[0]?.score ?? 0;

  // If user clearly asks about a specific problem topic (and no stronger non-theme intent wins)
  const isProblemSearch =
    topProblemScore >= 6 ||
    (topProblemScore >= 3 && (!bestIntent || bestIntent.id === "themes" || bestIntent.score <= 3));

  // Explicit intent like registration/rounds/venue/judging/rules wins unless problem match is very specific
  if (bestIntent && bestIntent.score >= 3 && !(topProblemScore >= 8 && bestIntent.id === "themes")) {
    return bestIntent.reply();
  }

  if (isProblemSearch && problemMatches.length > 0) {
    const topMatches = problemMatches.slice(0, 4);
    if (topMatches.length === 1 || topMatches[0].score >= (topMatches[1]?.score ?? 0) + 6) {
      return formatProblemDetail(topMatches[0].problem);
    }
    return {
      title: `Matching Problem Statements (${topMatches.length} shown)`,
      paragraphs: [
        "Here are the SCETATHON 2.0 problem statements matching your query. Ask me with any code (for example, \"Show SC-01 details\") to read its full Brief Description, Expected Solution, and Expected Outcome.",
      ],
      bullets: topMatches.map(
        ({ problem }) =>
          `${problem.code}: ${problem.title} (${problem.category})`
      ),
      links: [{ label: "Search in Challenge Terminal", href: "/problems" }],
      followUps: topMatches.map(({ problem }) => `Show ${problem.code} details`),
      inScope: true,
    };
  }

  if (bestIntent) {
    return bestIntent.reply();
  }

  // 4. Out-of-scope / non-event guardrail
  return {
    title: "SCETATHON 2.0 Event Scope Only",
    paragraphs: [
      "I can only answer questions related to SCETATHON 2.0 (29–30 January 2027 at SCET, Surat) — such as problem statements, themes, registration, Round 1 & Round 2, the 24-hour schedule, team rules, judging criteria, venue, and organizers.",
      "Try asking one of the event questions below or mention a problem code like SC-01, AH-04, or IN-03.",
    ],
    followUps: STARTER_QUESTIONS,
    inScope: false,
  };
}
