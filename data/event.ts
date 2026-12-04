import { registrationOpen, registrationUrl } from "./registration";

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
  site: "https://scetathon.com",
  form: registrationUrl,
  round1: "",
  registrationStart: "2026-12-01",
  registrationStartFormatted: "1 December 2026",
  registrationClose: "2026-12-26",
  registrationCloseFormatted: "26 December 2026",
  templateReleaseDate: "1 December 2026",
  round1Template: "/SCETATHON%202.0%20Idea%20submission%20Template.pptx",
  round1TemplateFilename: "SCETATHON 2.0 Idea submission Template.pptx",
  round1Format: "PDF exported from the official template containing an up-to-5-minute video link",
  round1Window: "Upload PDF on portal by 11:59 PM on 1 January 2027",
  round1Deadline: "2027-01-01",
  round1DeadlineFormatted: "1 January 2027 (11:59 PM)",
  round2Date: "2027-01-16",
  round2DateFormatted: "16 January 2027",
  round2ResultsDateFormatted: "18 January 2027",
  round2Eligibility: "Shortlisted squads (8 min presentation + 7 min Q&A, online / at SCET)",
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
  registrationOpen,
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
  prizesNotice:
    "Three prizes in each of the three themes: First prize ₹15,000, Second prize ₹10,000, and Third prize ₹5,000. Participation certificates for all teams completing the 24-hour event.",
  sponsorsNotice:
    "",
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
    { place: "1st Place", amount: 15000, title: "First Prize (Per Theme)", tba: false },
    { place: "2nd Place", amount: 10000, title: "Second Prize (Per Theme)", tba: false },
    { place: "3rd Place", amount: 5000, title: "Third Prize (Per Theme)", tba: false },
  ] as { place: string; amount: number | null; title?: string; tba?: boolean }[],
  confirmedSponsors: [
    {
      name: "Super Sandwich Co.",
      tier: "Food Partner",
      logo: "/sponsors/SuperSandwich.jpeg",
      bg: "#2b6e35",
    },
    {
      name: "Coffee King",
      tier: "Food Partner",
      logo: "/sponsors/CoffeeKing.jpeg",
      bg: "#ffffff",
    },
  ] as {
    name: string;
    tier: string;
    logo: string;
    bg?: string;
    website?: string;
  }[],
  sponsors: [
    ["Title", "To be announced"],
    ["Co-Sponsor", "To be announced"],
    ["Platform", "To be announced"],
    ["Ecosystem", "To be announced"],
  ],
  faq: [
    [
      "Who can join?",
      "Students from all engineering disciplines and MCA across colleges, branches, and specializations with valid institutional identification.",
    ],
    [
      "How are teams formed?",
      "Teams must have 3 to 5 members. Teams can include students from different colleges, branches, and specializations.",
    ],
    [
      "What should we bring?",
      "Report by 10:00 AM on 29 January with your team ID card and laptop, chargers, hardware components or sensors needed for your build, and personal essentials.",
    ],
    [
      "Is there an entry fee?",
      "Registration is free. A fee of ₹750 per team is payable by finalist teams after Round 2. During the 24-hour event, power, Wi-Fi, a workspace, and refreshments are provided.",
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
      name: "Event Launch · SCETATHON 2.0 is open",
      dateLabel: "1 Dec 2026",
      description: "SCETATHON 2.0 is open to students from all engineering disciplines and MCA across three themes. Read the problem statements and rules, form your team, and register by 26 December 2026.",
      tba: false,
    },
    {
      name: "Registration · Register your team",
      dateLabel: "1–26 Dec 2026",
      description: "Form a team of 3–5 members (students from different colleges, branches, and specializations are welcome), choose a problem statement, and register by 26 December 2026.",
      tba: false,
    },
    {
      name: "Round 1 · Idea video submission",
      dateLabel: "By 1 Jan 2027 · 11:59 PM",
      description: "Prepare your idea using the official template, record a video of up to 5 minutes, put the video link and save as a PDF, and upload only the PDF on the portal by 11:59 PM on 1 January 2027. Shortlisted teams will be informed by email.",
      tba: false,
    },
    {
      name: "Round 2 · Presentation",
      dateLabel: "16 Jan 2027 (Results 18 Jan)",
      description: "Shortlisted teams present to the jury online / at SCET (8 minutes to present + 7 minutes for questions). Teams selected for the final event will be announced on 18 January 2027.",
      tba: false,
    },
    {
      name: "Event · 24 hours of building",
      dateLabel: "29–30 Jan 2027",
      description: "Selected teams build and demonstrate their solutions over 24 hours at SCET. Report by 10:00 AM on 29 January with your team ID card and laptop.",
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
      "Open to students of all engineering disciplines and MCA from recognized colleges and institutions. Every participant must hold a valid college ID card and carry it during all rounds. Faculty members, mentors, and organizing committee members cannot take part as team members.",
    ],
    [
      "Team Composition",
      "A team must have 3–5 members (one participant per team only), with one designated team leader. Cross-college, cross-branch, and interdisciplinary teams are allowed and encouraged. Team members cannot be changed after Round 1 unless approved in writing.",
    ],
    [
      "Originality & Integrity",
      "Ideas and solutions must be original and the team’s own work; copied or plagiarized ideas will be disqualified. Code, circuits, or prototypes must be built during the 24 hours with a Git repository started at the beginning of the event.",
    ],
    [
      "Hardware Safety",
      "Hardware projects must follow lab safety rules. Mains-voltage setups must be isolated and approved by the organizers before use; low-voltage setups are preferred.",
    ],
  ],
  guidelineSections: [
    {
      title: "Eligibility",
      items: [
        "Open to students of all engineering disciplines and MCA from recognized colleges and institutions.",
        "Every participant must hold a valid college ID card and carry it during all rounds.",
        "Faculty members, mentors, and organizing committee members cannot take part as team members.",
      ],
    },
    {
      title: "Team Composition",
      items: [
        "A team must have 3–5 members. A participant can belong to only one team.",
        "Each team names one team leader, who is the point of contact for all communication.",
        "Students from different colleges are allowed to form a team.",
        "Students from different branches and specializations can form a team. Interdisciplinary teams are encouraged.",
        "Team members cannot be changed after Round 1 unless the organizers approve a written request.",
      ],
    },
    {
      title: "Registration",
      items: [
        "Registration is on the official Unstop portal, from 1 December to 26 December 2026. Registrations after the deadline will not be accepted.",
        "Each team registers once, through its team leader, with the details of all members (name, college, branch, year, email, and phone).",
        "Registration is free. A fee of ₹750 per team is payable by finalist teams after Round 2.",
        "All information must be correct. False or incomplete information can lead to disqualification.",
      ],
    },
    {
      title: "Problem Statements",
      items: [
        "Each team chooses one problem statement from the published list and quotes its ID and title in the submission.",
        "A team may submit for only one problem statement.",
        "The expected solution type and expected outcomes in each statement are the basis for judging. Teams should address them.",
      ],
    },
    {
      title: "Round 1: Idea Video Submission (by 1 January 2027)",
      items: [
        "Prepare your idea using the official template. You may add slides, but every point in the template must be covered.",
        "Explain the idea precisely, using points, diagrams, infographics, pictures, or flowcharts instead of long paragraphs.",
        "Record a video presentation of up to 5 minutes that covers every point in the template.",
        "Upload the video to YouTube or Google Drive as “Unlisted” or “Anyone with the link can view.” Check that the link opens without a login, and place it on Slide 8 of your PDF.",
        "Delete the “Important Instructions” slide, save the presentation as a PDF, and upload only the PDF on the portal. PowerPoint, Word, and other formats will not be accepted.",
        "Declare any AI tools, open-source code, or prior work you used to prepare the idea.",
        "Submit before the deadline. Late submissions will not be considered, and a submission cannot be changed after the deadline.",
      ],
    },
    {
      title: "Round 2: Presentation (16 January 2027)",
      items: [
        "Only shortlisted teams take part. They will be informed by email, and teams must confirm participation by the date given in the email.",
        "All team members should attend. Each team gets 8 minutes to present and 7 minutes for questions.",
        "The presentation must match the idea submitted in Round 1. Improvements are welcome, but a completely different idea is not allowed.",
        "The jury’s selection of finalist teams for the 24-hour event is final.",
      ],
    },
    {
      title: "The 24-Hour Event (29–30 January 2027)",
      items: [
        "Teams must enter via Gate-4 and report at the registration desk by 10:00 AM with valid college ID cards for check-in and lab assignment. Teams that do not report by the announced time may lose their place.",
        "The solution must be built during the 24 hours. Research, designs, diagrams, and ideas prepared earlier are allowed, but code, circuits, or prototypes built before the event are not. Organizers may conduct code validation to verify work was developed within the 24-hour window.",
        "Open-source libraries, public datasets, APIs and AI tools may be used. Every external resource must be declared during the final demo.",
        "Teams should keep their code in a Git repository started at the beginning of the event so that commit history shows work done during the hackathon.",
        "Teams are strongly encouraged to bring their own laptops (campus lab computers are available if needed) along with specialized sensors, components, adapters, and cables. The organizers provide power, Wi-Fi, workspace, mechanical tools, standard electrical kits (breadboards, microcontrollers, DSOs), and refreshments. Requests for special equipment must be made in advance.",
        "Hardware projects must follow lab safety rules. Mains-voltage setups must be isolated and approved by the organizers before use. Low-voltage setups are preferred.",
        "Faculty and industry mentors are available during the sprint for guidance; cross-team collaboration during the competition is not permitted.",
        "Teams must stay on the premises during the event, and each team must have at least one member present at its workspace at all times.",
        "A mid-point check and a final demo will take place. Each team will demonstrate a working version of its solution. Submit the final code, report or demo link before the cut-off time announced at the event.",
      ],
    },
    {
      title: "Final Deliverables",
      intro: "Every finalist team completing the 24-hour sprint should prepare:",
      items: [
        "Working Prototype (MVP): Functional hardware, software, or integrated system demonstrating the core user and technical workflow.",
        "Final Pitch Deck (5–7 slides): Covering problem statement & context, proposed solution & technical approach, live demo / user flow, target users & practical impact, feasibility, and future scope.",
        "Source Code & Project Files: Git repository started at kickoff (or project archive) with clear folder structure and a README containing setup instructions.",
      ],
    },
    {
      title: "Judging Criterion",
      intro: "Round 1 and Round 2 ideas are judged on:",
      items: [
        "Understanding of the problem",
        "Innovation and uniqueness",
        "Technical soundness",
        "Feasibility within 24 hours",
        "Expected impact and fit with the theme",
        "Team readiness and mix of skills",
      ],
      note: "At the final event, judges will focus on the working demo, how well it meets the expected outcomes of the chosen problem statement, technical quality, innovation, impact, and clarity of presentation.",
    },
    {
      title: "Prizes and Certificates",
      intro: "There are three prizes in each of the three themes:",
      items: [
        "First prize: ₹15,000",
        "Second prize: ₹10,000",
        "Third prize: ₹5,000",
        "Winners are chosen separately within each theme.",
        "Participation certificates will be given to all teams that complete the 24-hour event.",
      ],
    },
    {
      title: "Originality & Intellectual Property",
      items: [
        "Ideas and solutions must be original and the team’s own work. Copied or plagiarized ideas will be disqualified.",
        "Participants retain full ownership of intellectual property rights to their projects.",
      ],
    },
    {
      title: "Code of Conduct",
      items: [
        "Treat participants, mentors, judges, volunteers and staff with respect. Harassment or discrimination of any kind will not be tolerated.",
        "Follow campus rules and the instructions of the organizers. Take care of college property, equipment, and the venue.",
        "Any attempt to cheat, copy another team’s work, damage another team’s work, or mislead the judges will lead to immediate disqualification.",
      ],
    },
    {
      title: "Disqualification",
      items: [
        "A team may be disqualified for plagiarism, false information, breaking the code of conduct, missing deadlines, or any other breach of these rules. Disqualified teams are not eligible for prizes or certificates.",
      ],
    },
    {
      title: "General",
      items: [
        "All communication will be by email and on the official website and portal. Teams should check them regularly.",
        "There is no TA/DA provided for participants attending the offline hackathon.",
        "Participants consent to event photographs, videos, and project highlights being used for official SCETATHON documentation and promotional archives.",
        "The organizers may change the schedule, rules, or format if needed and will inform teams in time.",
        "The decision of the organizing committee and the jury is final and binding.",
      ],
    },
  ] as { title: string; intro?: string; items: string[]; note?: string }[],
  criteria: [
    ["Innovation & Originality", 25],
    ["Technical Depth & Feasibility", 25],
    ["Practical Impact & Usefulness", 20],
    ["Completeness of Working Prototype", 20],
    ["Pitch Clarity & Demonstration", 10],
  ] as [string, number][],
  judging: [
    "Round 1: Prepare your idea using the official template, record up to a 5-minute video, embed the video link in the file, and upload only the PDF on the portal by 11:59 PM on 1 January 2027 (shortlisted teams informed by email)",
    "Round 2: Jury presentation on 16 January 2027 online / at SCET (8 minutes presentation + 7 minutes Q&A; assesses idea, technical approach, and 24-hour feasibility). Final teams announced on 18 January 2027",
    "Grand Finale: 24 hours of building on 29–30 January 2027 at SCET (report by 10:00 AM on 29 January with team ID card and laptop)",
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
  /**
   * SCETATHON 1.0 (Inaugural Edition · 6–7 March 2026) Verified Archives & Patrons
   */
  pastEdition: {
    title: "SCETATHON 1.0 (2026)",
    dates: "6–7 March 2026",
    stats: [
      { label: "Duration", value: "24 Hours" },
      { label: "Problem Statements", value: "8 Briefs" },
      { label: "Engineering Tracks", value: "3 Branches" },
      { label: "Podium Teams", value: "7 Winners" },
    ],
    confirmedSponsors: [
    {
      name: "Super Sandwich Co.",
      tier: "Food Partner",
      logo: "/sponsors/SuperSandwich.jpeg",
      bg: "#2b6e35",
    },
    {
      name: "Coffee King",
      tier: "Food Partner",
      logo: "/sponsors/CoffeeKing.jpeg",
      bg: "#ffffff",
    },
  ] as {
    name: string;
    tier: string;
    logo: string;
    bg?: string;
    website?: string;
  }[],
  sponsors: [
      {
        name: "AM/NS India",
        tier: "Platinum / Co-Sponsor (2026)",
        logo: "/sponsors/amns.png",
        website: "https://www.amns.in/",
      },
      {
        name: "Luthra Group",
        tier: "Title / Support Sponsor (2026)",
        logo: "/sponsors/luthra.jpeg",
        website: "https://www.luthraindia.com/",
      },
    ],
  },
  archiveSnaps: [
    {
      id: "novex-winners",
      src: "/archive/novex.jpeg",
      alt: "Team Novex — 1st Place Computer Engineering at SCETATHON 2026",
      title: "Team Novex · 1st Place",
      teamId: "SCET2026-121",
      projectTitle: "Swach App",
      problemStatement: "Swachh Campus 360",
      members: [
        "Patil Aditya Bhagwan",
        "Shruti Gajjar",
        "Fenil Shilodere",
        "Utssavi Hiren Manjawala",
      ],
      caption:
        "1st Place in Computer Engineering for Swach App (Swachh Campus 360) at SCETATHON 1.0.",
      category: "Computer Engineering",
      edition: "SCETATHON 1.0 · MARCH 2026",
      isDummy: false,
      objectPosition: "center",
    },
    {
      id: "nullpointers-winners",
      src: "/archive/nullpointers.jpeg",
      alt: "Team Null Pointers — 2nd Place Computer Engineering at SCETATHON 2026",
      title: "Team Null Pointers · 2nd Place",
      teamId: "SCET2026-096",
      projectTitle: "ParkMatrix",
      problemStatement: "Smart Campus Parking System",
      members: [
        "Thevar Prem Vijayasamy",
        "Shlok Praveen Shorewala",
        "Patel Prince Gulabbhai",
        "Kapadia Vedant Devangkumar",
      ],
      caption:
        "2nd Place in Computer Engineering for ParkMatrix (Smart Campus Parking System) at SCETATHON 1.0.",
      category: "Computer Engineering",
      edition: "SCETATHON 1.0 · MARCH 2026",
      isDummy: false,
      objectPosition: "center",
    },
    {
      id: "evolv-winners",
      src: "/archive/evolv.jpeg",
      alt: "Team Evolv — 3rd Place Computer Engineering at SCETATHON 2026",
      title: "Team Evolv · 3rd Place",
      teamId: "SCET2026-018",
      projectTitle: "CampusVerse",
      problemStatement: "Virtual Campus Explorer",
      members: [
        "Bhavya Ladumor",
        "Smit Vyas",
        "Dhwanil Doshi",
        "Khushi Patel",
        "Siya Bhalala",
      ],
      caption:
        "3rd Place in Computer Engineering for CampusVerse (Virtual Campus Explorer) at SCETATHON 1.0.",
      category: "Computer Engineering",
      edition: "SCETATHON 1.0 · MARCH 2026",
      isDummy: false,
      objectPosition: "center",
    },
    {
      id: "techtitans-winners",
      src: "/archive/techtitans.jpeg",
      alt: "Tech Titans — 3rd Place Computer Engineering at SCETATHON 2026",
      title: "Tech Titans · 3rd Place",
      teamId: "SCET2026-062",
      projectTitle: "SmartAttend",
      problemStatement: "Smart Attendance Tracking System",
      members: [
        "Poojan Jariwala",
        "Kailash Sirvi",
        "Rudra Mistry",
        "Mayank Sonawane",
      ],
      caption:
        "3rd Place in Computer Engineering for SmartAttend (Smart Attendance Tracking System) at SCETATHON 1.0.",
      category: "Computer Engineering",
      edition: "SCETATHON 1.0 · MARCH 2026",
      isDummy: false,
      objectPosition: "center",
    },
    {
      id: "powerrangers-winners",
      src: "/archive/powerrangers.jpeg",
      alt: "Power Rangers — 1st Place Electrical Engineering at SCETATHON 2026",
      title: "Power Rangers · 1st Place",
      teamId: "SCET2026-017",
      projectTitle: "AutoLumia",
      problemStatement: "Automatic Classroom Power Management",
      members: [
        "Yash Amit Jinwala",
        "Bhavya Tharakan",
        "Vansh Patel",
        "Kalyaan Snehal Kapadia",
        "Vishwa Patel",
      ],
      caption:
        "1st Place in Electrical Engineering for AutoLumia (Automatic Classroom Power Management) at SCETATHON 1.0.",
      category: "Electrical Engineering",
      edition: "SCETATHON 1.0 · MARCH 2026",
      isDummy: false,
      objectPosition: "center",
    },
    {
      id: "pentavolt-winners",
      src: "/archive/pentavolt.jpeg",
      alt: "PentaVolt — 2nd Place Electrical Engineering at SCETATHON 2026",
      title: "PentaVolt · 2nd Place",
      teamId: "SCET2026-113",
      projectTitle: "GreenGrid Home",
      problemStatement: "Sustainable Resource Management",
      members: [
        "Harshita Mundhra",
        "Pranjal Rathod",
        "Zeel Vandra",
        "Dharmi Hirani",
        "Hasti Kevadiya",
      ],
      caption:
        "2nd Place in Electrical Engineering for GreenGrid Home (Sustainable Resource Management) at SCETATHON 1.0.",
      category: "Electrical Engineering",
      edition: "SCETATHON 1.0 · MARCH 2026",
      isDummy: false,
      objectPosition: "center",
    },
    {
      id: "apexactuators-winners",
      src: "/archive/apexactuators.jpeg",
      alt: "Apex Actuators — 1st Place Mechanical Engineering at SCETATHON 2026",
      title: "Apex Actuators · 1st Place",
      teamId: "SCET2026-003",
      projectTitle: "ROTARY HIVE A.S.R.S",
      problemStatement: "Automated Multi-Level Vertical Two-Wheeler Parking System",
      members: ["Archan Sharma", "Md. Amaan Surati", "Devam Parekh"],
      caption:
        "1st Place in Mechanical Engineering for ROTARY HIVE A.S.R.S (Vertical Two-Wheeler Parking System) at SCETATHON 1.0.",
      category: "Mechanical Engineering",
      edition: "SCETATHON 1.0 · MARCH 2026",
      isDummy: false,
      objectPosition: "center",
    },
  ] as {
    id: string;
    src: string;
    alt: string;
    title: string;
    teamId: string;
    projectTitle: string;
    problemStatement: string;
    members: string[];
    caption: string;
    category: "Computer Engineering" | "Electrical Engineering" | "Mechanical Engineering";
    edition: string;
    isDummy: boolean;
    objectPosition?: "center" | "top" | "bottom";
  }[],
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
    "SCETATHON 2.0 registration is open from 1 December 2026 to 26 December 2026 for teams of 3–5 members (all engineering disciplines and MCA). For Round 1, prepare your idea using the official template, record a video of up to 5 minutes, put the video link in the file, save as PDF, and upload only the PDF on the portal by 11:59 PM on 1 January 2027. Round 2 presentations take place on 16 January 2027 (8 min present + 7 min Q&A), with final teams announced on 18 January 2027.",
  textGotIt: "Understood",
};
