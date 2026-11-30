export const event = {
  name: "SCETATHON 2.0",
  tagline: "Ideas · Innovation · Impact",
  college: "Sarvajanik College of Engineering & Technology",
  university: "Sarvajanik University",
  venue: "SCET Campus, Dr. R.K. Desai Marg, Athwalines, Surat, Gujarat 395001",
  city: "Surat",
  email: "scetathon@scet.ac.in",
  phone: "+91 261 2240146",
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/scetsurat_official" },
    { label: "LinkedIn", url: "https://www.linkedin.com/school/sarvajanik-college-of-engineering-&-technology" },
  ] as { label: string; url: string }[],
  site: "https://scetathon-demo.vercel.app",
  form: "",
  round1: "",
  registrationStart: "2026-12-01",
  registrationStartFormatted: "1 December 2026",
  registrationClose: "2026-12-26",
  registrationCloseFormatted: "26 December 2026",
  templateReleaseDate: "1 December 2026",
  round1Format: "5-minute recorded video presentation as per official template",
  round1Window: "5-day submission window",
  round1Deadline: "2027-01-01",
  round1DeadlineFormatted: "1 January 2027",
  round2Date: "2027-01-16",
  round2DateFormatted: "16 January 2027",
  round2Eligibility: "Exclusively for shortlisted squads qualified from Round 1",
  start: "2027-01-29",
  end: "2027-01-30",
  kickoff: "2027-01-29T11:00:00+05:30",
  displayDate: "29–30 January 2027",
  datesFormatted: "29–30 JAN 2027",
  team: [3, 5],
  hours: 24,
  rounds: 2,
  problemCount: 23,
  themeCount: 3,
  themesList: [
    "Smart and Sustainable Campus and Cities",
    "AI for Humanity: Health, Safety & Accessibility",
    "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
  ],
  showResults: false,
  showWinners: false,
  resultsOpen: false,
  winnersOpen: false,
  registrationOpen: false,
  nationalBadge: "24-HOUR NATIONAL-LEVEL HACKATHON",
  // departments: [
  //   {
  //     name: "Computer Engineering",
  //     short: "COMP // ENG",
  //     focus: "Intelligent Systems, AI/ML, Cloud & Embedded Systems",
  //     icon: "💻",
  //   },
  //   {
  //     name: "Chemical Engineering",
  //     short: "CHEM // ENG",
  //     focus: "Sustainable Processes, Green Chemistry, Clean Energy & Sensors",
  //     icon: "🧪",
  //   },
  // ],
  interdisciplinaryHighlight:
    "Spearheaded jointly by all departments at SCET, bridging computational intelligence with real-world material and process engineering.",
  hero: "A 24-hour national student hackathon at SCET, Surat, bridging interdisciplinary engineering & innovations into functional prototypes across 3 impact tracks.",
  intro:
    "SCETATHON 2.0 brings student squads from across the country to Sarvajanik College of Engineering & Technology, Surat. Spearheaded jointly by all the Departments of Engineering, teams collaborate across code and physical systems to turn pressing campus, climate, and industrial challenges into working hardware and software solutions over 24 continuous hours.",
  factsLine: "24 hours · teams of 3–5 · Three Themes",
  prizesNotice: "Awards and category bounties will be announced upon jury confirmation.",
  sponsorsNotice: "Official community and industry partners for the 2027 edition will be published here upon confirmation.",
  colophon: {
    title: "Colophon & Artistic Influences",
    text: "Art directed as a campus poster unfolding into an event programme. Linework draws inspiration from the Mandana tradition of geometric floor and wall art (doubled contours, comb strokes and chalk diamonds on earth ground). Hosted at Sarvajanik College of Engineering & Technology (SCET), Surat.",
    illustratorCredit: "Original breadboard illustration and Mandana linework hand-authored for the SCETATHON 2027 programme.",
  },
  features: [
    ["Real-World Innovation", "Tackle high-impact challenge tracks mapped to urban, industrial, and social needs."],
    ["Cross-Discipline Synergy", "Assemble squads blending software engineering, hardware design, and product thinking."],
    ["Prestigious Recognition", "Present directly to senior tech leaders, venture builders, and academic juries."],
    ["Hands-On Mentorship", "Receive round-the-clock guidance from seasoned industry practitioners and domain researchers."],
  ],
  prizes: [
    { place: "1st Place", amount: null, title: "Champion Squad", tba: true },
    { place: "2nd Place", amount: null, title: "First Runner-Up", tba: true },
    { place: "3rd Place", amount: null, title: "Second Runner-Up", tba: true },
  ] as { place: string; amount: number | null; title?: string; tba?: boolean }[],
  sponsors: [
    ["Title", "To be announced"],
    ["Co-Sponsor", "To be announced"],
    ["Platform", "To be announced"],
    ["Ecosystem", "To be announced"],
  ],
  faq: [
    [
      "Who can join?",
      "Students enrolled in undergraduate, postgraduate, or diploma engineering and polytechnic programmes across recognized colleges and universities.",
    ],
    [
      "How are teams formed?",
      "Squads must have 3 to 5 members. Cross-department and interdisciplinary teams (e.g. software + electronics + design) are encouraged.",
    ],
    [
      "What should we bring?",
      "Valid college ID cards, laptops, chargers, hardware components or sensors needed for your build, and basic personal essentials.",
    ],
    [
      "Is there an entry fee?",
      "No. Participation in SCETATHON is free for all shortlisted teams. Meals, power, campus workspace, and high-speed network are provided.",
    ],
    [
      "How does evaluation work?",
      "Projects are evaluated by panels of academic faculty and senior industry practitioners on innovation, technical depth, prototype completeness, and pitch clarity.",
    ],
    [
      "What if our prototype isn't complete?",
      "Hackathons value working proof-of-concepts, clear architecture, and demonstrable progress. Present your functional core and outline the roadmap.",
    ],
  ] as [string, string][],
  milestones: [
    {
      name: "Registration Opens & Template Release",
      dateLabel: "1 Dec 2026",
      description: "Online registration opens. The official Round 1 presentation template will be released directly on this website.",
      tba: false,
    },
    {
      name: "Registration Closes",
      dateLabel: "26 Dec 2026",
      description: "Final deadline to form a squad of 3–5 members and submit team registration.",
      tba: false,
    },
    {
      name: "Round 1: 5-Min Recorded Video Presentation",
      dateLabel: "5-Day Window · Due 1 Jan 2027",
      description: "Registered squads have a 5-day window to submit a 5-minute recorded video presentation adhering to the official template published on the site, due by 1 January 2027.",
      tba: false,
    },
    {
      name: "Round 2: Hybrid Presentation (Shortlisted Squads)",
      dateLabel: "16 Jan 2027",
      description: "Exclusively for squads shortlisted from Round 1. Hybrid presentation and defense before expert faculty and industry jury.",
      tba: false,
    },
    {
      name: "Grand Finale: 24-Hour Prototype Build",
      dateLabel: "29–30 Jan 2027",
      description: "Final squads assemble at SCET Surat campus for the continuous 24-hour physical prototype sprint, mentor checkpoints, and podium evaluation.",
      tba: false,
    },
  ],
  agenda: [
    ["11:00 AM", "Kickoff & Check-in"],
    ["02:00 PM", "Architecture & Mentor Checkpoint"],
    ["08:00 PM", "Midway Prototype Review"],
    ["12:00 AM", "Midnight Build Sprint"],
    ["08:00 AM", "Final Integration & Testing"],
    ["11:00 AM", "24-Hour Project Freeze"],
    ["12:30 PM", "Jury Demos & Awards"],
  ],
  rules: [
    [
      "Eligibility",
      "Open to bonafide college and university students with valid institutional identification.",
    ],
    [
      "Team Composition",
      "3 to 5 members per squad. Each squad must nominate one primary student contact.",
    ],
    [
      "Originality & Integrity",
      "All code and prototypes developed during the 24 hours must be original work created on site. Open-source tools and public APIs are permitted with clear attribution.",
    ],
    [
      "Hardware Safety",
      "Teams building IoT, robotics, or embedded systems must adhere strictly to SCET campus electrical and lab safety protocols.",
    ],
  ],
  criteria: [
    ["Innovation & Originality", 25],
    ["Technical Depth & Feasibility", 25],
    ["Practical Impact & Usefulness", 20],
    ["Completeness of Working Prototype", 20],
    ["Pitch Clarity & Demonstration", 10],
  ] as [string, number][],
  judging: [
    "Round 1: 5-minute recorded video presentation screening (5-day submission window closing 1 January 2027, as per template released on 1 Dec)",
    "Round 2: Hybrid presentation review on 16 January 2027 (strictly for shortlisted squads qualified from Round 1)",
    "Grand Finale: 24-hour continuous on-campus prototype sprint and live podium evaluation (29–30 January 2027)",
  ],
  crew: [
    ["Patron & Leadership", "Sarvajanik University & SCET Administration"],
    ["Faculty Coordinators", "Departments of Engineering at SCET Surat"],
    ["Student Executive Leads", "Overall Schedule, Technical Ops, and Participant Experience"],
    ["Infrastructure & Network", "Campus WiFi, High-Power Labs, and Venue Logistics"],
  ],
  facultyCoordinators: [
    {
      name: "Prof. (Dr.) Nehal Shah",
      role: "Faculty Coordinator",
      dept: "Electronics & Communication Engineering",
      image: "/nehal_shah.jpg",
    },
    {
      name: "Prof. Jaydeep Gheewala",
      role: "Faculty Coordinator",
      dept: "Computer Engineering",
      image: "/jaydeep_gheewala.jpg",
    },
    {
      name: "Prof. Anand Upadhyay",
      role: "Faculty Coordinator",
      dept: "Chemical Engineering",
      image: "/anand_upadhyay.jpg",
    },
  ] as { name: string; role: string; dept?: string; image?: string }[],
  studentTeam: [
    {
      name: "Jaimin Kalathiya",
      role: "Sponsorship, Finance & Industry Relations Committee Head",
      committee: "Sponsorship & Finance",
    },
    {
      name: "Dharm Kasodariya",
      role: "Technical Committee Head",
      committee: "Technical Operations",
    },
    {
      name: "Siya Bhalala",
      role: "Registration & Outreach Committee Head",
      committee: "Registration & Outreach",
    },
    {
      name: "Dwarkesh Ramani",
      role: "Publicity & Media Committee Head",
      committee: "Publicity & Media",
    },
    {
      name: "Representative (Chemical Engg.)",
      role: "Logistics & Hospitality Committee Head",
      committee: "Logistics & Hospitality",
    },
  ] as { name: string; role: string; committee?: string }[],
  teams: [] as { name: string; track: string }[],
  winners: [] as { name: string; project: string; photo: string }[],
  archive: [
    [
      "novex.jpeg",
      "Team Novex",
      "SCETATHON 1.0 Winner · Computer Engineering · Swach App",
    ],
  ] as [string, string, string][],
  map: "https://maps.google.com/maps?q=Sarvajanik+College+of+Engineering+and+Technology+Surat",
};

export const navigation = [
  ["Programme", "#programme"],
  ["Problems", "#problems"],
  ["Gallery", "#gallery"],
  ["Register", "#register"],
];

export const drawerSecondaryNav = [
  ["Rules", "/guidelines"],
  ["Evaluation", "/evaluation"],
  ["FAQ", "#faq"],
  ["Contact", "/about#contact"],
];

export const publicationFlags = {
  results: event.showResults || event.resultsOpen,
  winners: event.showWinners || event.winnersOpen,
} as const;

export function isPublishedRoute(pathname: string) {
  if (pathname === "/results") return publicationFlags.results;
  if (pathname === "/winners") return publicationFlags.winners;
  return true;
}

export const copy = {
  textScetSURAT: "SCET / SURAT",
  textScetathon2027: "SCETATHON 2.0 / 2027",
  textAboutSCETATHON: "About SCETATHON",
  textHowJudgingWorks: "How judging works",
  textScetathonARCHIVE: "SCETATHON / ARCHIVE",
  text2026Gallery: "SCETATHON 1.0 / past edition",
  textGuidelinesRules: "Guidelines & rules",
  textProblemStatements: "Problem statements",
  textQualifiedTeams: "Qualified teams",
  textWinners: "Winners",
  textEventPartners: "Event partners",
  textEventTimeline: "Event timeline",
  textFaq: "FAQ",
  textProgramme: "Programme",
  textScetCrest: "Sarvajanik College of Engineering & Technology Crest",
  textEventLogo: "SCETATHON 2.0 Official Wordmark",
  textSkipToContent: "Skip to content",
  textMenu: "Menu",
  textClose: "Close",
  textBackToTop: "Back to top",
  textExploreProblems: "Explore problems",
  textRegister: "Register",
  textRegistrationPreview: "Registration preview",
  textRoundDetailsTBA: "Round details · To be announced",
  tbaDefaultRevealText: "The organizers will publish round dates and submission deadlines here.",
  textClearFilters: "Clear filters",
  textComingSoon: "Coming soon",
  textComingSOON: "COMING SOON",
  textAwaitingAnnouncement: "Awaiting Announcement",
  textNoMatchingChallenges: "No matching challenges found.",
  textChooseThisProblem: "Choose this problem",
  textProposedGuidelinesFor2027OrganizersWillConfirm:
    "The 2027 guidelines establish rules for participation, ethics, and project demonstration.",
  textRuleSections: "Rule sections",
  textProposedWEIGHTS: "EVALUATION CRITERIA & WEIGHTS",
  textStep0: "PHASE 0",
  textQualifiedTeamsWillAppearAfterRound1:
    "The organizers will publish qualified teams here once Round 1 evaluations conclude.",
  textFindATeam: "Find a team",
  textTrack: "Track",
  textLoadingTeams: "Loading teams…",
  textQualifiedTeam: "Qualified team",
  textNoMatchingTeams: "No matching teams found.",
  textThe2027PodiumAndTeamGalleryWill:
    "The 2027 podium and winning projects gallery will be published here after the closing ceremony.",
  textPlace: "PLACE ",
  textIsAConstituentCollegeOfSarvajanikUniversity:
    " is a constituent college of Sarvajanik University in Surat established in 1995. ",
  textOrganizingTeam: "Organizing Committee",
  textOrganizingROLE: "ROLE",
  textContactTheOrganizers: "Contact the Organizers",
  textYourName: "Your Name",
  textEmail: "Email",
  textMessage: "Message",
  textOpenEmailDraft: "Send Message",
  textScetCampusMap: "SCET Campus Map",
  textIllustrativeChallengesForThe2027EditionFinal:
    "Explore challenge statements across smart campus operations, climate resilience, and student community tooling.",
  textSearchProblemStatements: "Search Problem Statements",
  textSearchByTitleTopicOrKeyword: "Search by title, domain, or keyword…",
  textPs: "PS-",
  textNoMatchingChallengesTryAnotherKeywordOr:
    "No matching challenges found. Try another search keyword.",
  textFullChallengeBrief: "Full Challenge Brief",
  textCategory: "Domain",
  textDifficulty: "Complexity Level",
  textRegistration: "REGISTRATION // SCETATHON 2.0",
  textRegistrationOpensSoon: "Registration Opens 1 Dec · Closes 26 Dec",
  textTheOfficialFormAndDeadlineWillAppear:
    "SCETATHON 2.0 registration opens on 1 December 2026 and closes on 26 December 2026. The official presentation template will be released directly on this website on 1 December. Registered teams will have a 5-day window to submit their 5-minute recorded video presentation by 1 January 2027. Round 2 hybrid presentations (strictly for shortlisted squads from Round 1) will take place on 16 January 2027.",
  textGotIt: "Understood",
};
