/**
 * SCETATHON 2.0 — Problem Statements & Themes
 *
 * Official Hackathon Themes:
 *   1. Smart and Sustainable Campus and Cities (8 Challenges: SC-01 to SC-08)
 *   2. AI for Humanity: Health, Safety & Accessibility (7 Challenges: AH-01 to AH-07)
 *   3. Industry 5.0: Intelligent Manufacturing & Resource Innovation (8 Challenges: IN-01 to IN-08)
 *
 * Verbatim copy from official faculty problem statement distribution.
 * Sarvajanik College of Engineering & Technology (SCET), Surat.
 */

export interface ThemeDef {
  id: string;
  code: string;
  name: string;
  short: string;
  color: "lime" | "coral" | "lilac";
  accentHex: string;
  bgHex: string;
  borderHex: string;
  description: string;
  domains: string[];
}

export const themes: ThemeDef[] = [
  {
    id: "01",
    code: "TRACK-A",
    name: "Smart and Sustainable Campus and Cities",
    short: "Smart Campus & Cities",
    color: "lime",
    accentHex: "#D8FF50",
    bgHex: "rgba(216, 255, 80, 0.05)",
    borderHex: "rgba(216, 255, 80, 0.25)",
    description: "Campus and city systems that save resources, improve services and make daily life more efficient.",
    domains: ["IoT & Edge Telemetry", "Water & Energy Conservation", "Smart Sanitation & AI", "Campus Logistics & Parking", "Remote Labs & Edge SLMs"],
  },
  {
    id: "02",
    code: "TRACK-B",
    name: "AI for Humanity: Health, Safety & Accessibility",
    short: "AI for Humanity",
    color: "coral",
    accentHex: "#FF7358",
    bgHex: "rgba(255, 115, 88, 0.05)",
    borderHex: "rgba(255, 115, 88, 0.25)",
    description: "Technology that protects people, widens access to care and includes everyone.",
    domains: ["Assistive Navigation & Vision", "Medicine Safety & Elderly Care", "Student Well-Being & Mental Health", "Industrial PPE Compliance", "IoT Cold-Chain & Multi-Agent AI"],
  },
  {
    id: "03",
    code: "TRACK-C",
    name: "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
    short: "Industry 5.0",
    color: "lilac",
    accentHex: "#C9C5FD",
    bgHex: "rgba(201, 197, 253, 0.05)",
    borderHex: "rgba(201, 197, 253, 0.25)",
    description: "Human-centric, intelligent and sustainable solutions for industry and resource use.",
    domains: ["Fleet Telematics & AMR Robotics", "Chemical Separation & COD Reduction", "Transformer Predictive AI & DGA", "Low-Latency Industrial Mesh", "License-Free HMI & EDA AI Agents"],
  },
];

export interface Problem {
  id: string;
  code: string;
  title: string;
  category: string;
  description: string;
  expectedSolution: string;
  outcome: string;
  slug: string;
}

export const problems: Problem[] = [
  {
    id: "SC-01",
    code: "SC-01",
    title: "Intelligent Campus Water and Energy Management System",
    category: "Smart and Sustainable Campus and Cities",
    description:
      "Campuses lose large amounts of water and electricity to leaking taps, overflowing tanks, unnecessary pump operation, and fans or ACs left running in empty rooms. Administrators have little real-time visibility of consumption across buildings and water lines. The challenge is to build a low-cost IoT (or simulated-sensor) system that monitors water and energy use across a campus and flags waste as it happens.",
    expectedSolution:
      "Hardware prototype, Software / Mobile / Web application, AI / ML-based solution, IoT / Embedded system\n\nAn IoT hardware prototype (or simulated sensor network) that measures tank level, flow rate and pressure on each water line and room-level energy use or occupancy, with a web/mobile dashboard. AI/ML-based anomaly detection and automated pump or line control are welcome additions.",
    outcome:
      "Working prototype that monitors tank levels, line-wise flow and pressure, and detects leakage and overflow\nDetection of energy waste, such as fans or ACs running in unoccupied rooms\nGenerate log of daily consumption for water and energy and compute hourly average.\nLive dashboard on computer and mobile, with alerts to maintenance staff if consumption exceeds.\nEstimate of the water and electricity that can be saved",
    slug: "sc-01-intelligent-campus-water-and-energy-management-system",
  },
  {
    id: "SC-02",
    code: "SC-02",
    title: "i-Swachh SCET: Integrated Hygiene and Campus Sanitation Management System",
    category: "Smart and Sustainable Campus and Cities",
    description:
      "SCET’s 40,000+ sq. m campus serves roughly 3,000 students and staff every day. Administrators cannot see whether a toilet block or classroom was cleaned as scheduled, there is no digital audit trail for contractors and workers, complaints are verbal and go untracked, and staff and room lists quickly become outdated. The challenge is to digitise the whole sanitation lifecycle (planning, capturing, reporting and feedback) in a web and mobile solution that admins can configure and that lets students and staff act as “hygiene auditors”.",
    expectedSolution:
      "Software / Mobile / Web application\n\nA web admin dashboard, mobile app and backend API in which admins define resources, cleaning frequencies, workers and contractors, and users raise and track complaints. The system should sync with college user data, simulated through a JSON import.",
    outcome:
      "Working web and mobile prototype covering planning, cleaning capture, reporting and feedback\nAdmin-configurable resources and schedules, with a digital audit trail of contractor and worker performance\nComplaint and feedback loop with resolution tracking\nDemo of importing 50 mock staff records from a JSON file into the user database\nDocumentation (system architecture, user manual, API contract) and a Git repository with visible commit history",
    slug: "sc-02-i-swachh-scet-integrated-hygiene-and-campus-sanitation-management-system",
  },
  {
    id: "SC-03",
    code: "SC-03",
    title: "Next-Generation Digital Ecosystem and CMS for SCET",
    category: "Smart and Sustainable Campus and Cities",
    description:
      "The current institute website works like a static notice board. Updates to syllabi, exam schedules and results need developer help, information for programmes such as B.Tech, M.Tech, MCA and Integrated MCA is siloed or hard to navigate on mobile, and there is little interactivity for students and staff. The challenge is to build a responsive, platform-agnostic (PWA) content management system designed for an engineering college.",
    expectedSolution:
      "Software / Mobile / Web application, AI / ML-based solution\n\nA web platform with a public portal, a secure admin dashboard and a student/faculty database. It needs role-based access (Super Admin, Department Admin, Clerk), an updates manager for syllabi, exam schedules and rules, roll-number-based result publishing from CSV/Excel, and separate content for UG, M.Tech, MCA (2-year) and Integrated MCA (5-year).",
    outcome:
      "Working responsive prototype with public portal and admin dashboard\nSearchable student directory (by enrolment number, department and year) and faculty directory, with Excel upload to a dummy database\nSecure result upload and search by roll number\nER diagram, admin workflow guide with screenshots, deployment steps, and a Git repository with commit history",
    slug: "sc-03-next-generation-digital-ecosystem-and-cms-for-scet",
  },
  {
    id: "SC-04",
    code: "SC-04",
    title: "Intelligent Campus Parking and Vehicle Management System",
    category: "Smart and Sustainable Campus and Cities",
    description:
      "Roughly 3,000 students plus staff bring mostly two-wheelers and a growing number of cars to campus, creating a bottleneck between 8:00 and 10:30 AM. Without designated slots or live tracking, space is used poorly, the administration has no live occupancy data, security cannot quickly trace the owner of a wrongly parked vehicle, and manual verification at the gate causes queues. The challenge is to digitise vehicle registration, entry/exit and occupancy, with a privacy-preserving “owner lookup” feature for administrators.",
    expectedSolution:
      "Software / Mobile / Web application, AI / ML-based solution\n\nA mobile/web application with a digital parking pass (QR code or ID card) for students, faculty, staff and guests, an admin approval step, zone-wise capacity, check-in/check-out by QR scan or number plate recognition, a real-time availability counter, and an admin-only vehicle owner lookup.",
    outcome:
      "Working prototype with a user interface for registration and digital pass, and a guard/admin interface for scanning, live occupancy and owner search\nDatabase schema linking users, vehicles and daily logs\nSolution note covering scalability for 3,000 users and edge cases such as guests or a one-day change of vehicle\nOwner contact details visible only to verified admin and security users",
    slug: "sc-04-intelligent-campus-parking-and-vehicle-management-system",
  },
  {
    id: "SC-05",
    code: "SC-05",
    title: "Campus Energy Watch: Real-Time Detection of Energy Loss and Power Theft",
    category: "Smart and Sustainable Campus and Cities",
    description:
      "A large share of electricity in distribution networks is lost to technical losses, metering errors and unauthorised tapping. Campuses, housing societies and small industrial estates see the same problem at a smaller scale. Sub-meters show how much each building uses but not where energy is lost between the main incomer and the end loads, and losses are usually noticed only at monthly billing. The challenge is to design a low-cost, real-time monitoring system for a small radial feeder (one incomer and 3–4 branch loads) that measures voltage, current, power and energy at each point, compares incomer energy with the sum of branch energies, raises an alert when the mismatch exceeds expected technical loss, and identifies the branch most likely responsible.",
    expectedSolution:
      "Hardware prototype, Software / Mobile / Web application, IoT / Embedded system\n\nA hardware metering prototype with a web/mobile dashboard and anomaly-detection logic (threshold-based or lightweight ML), demonstrated on a bench-scale feeder with lamp or heater loads and a staged “theft”. A low-voltage or properly isolated, safe setup is required.",
    outcome:
      "Working metering nodes at the incomer and at each branch of a bench-scale feeder\nLive dashboard showing real-time energy balance, loss trend and alerts\nDetection of a staged theft or meter-bypass event within a few minutes, with the faulty branch identified\nCost per node and scaling to a full campus or city network\nEvaluated on measurement accuracy, speed of detection, correct localisation, cost and scalability",
    slug: "sc-05-campus-energy-watch-real-time-detection-of-energy-loss-and-power-theft",
  },
  {
    id: "SC-06",
    code: "SC-06",
    title: "Shared Remote Hardware Lab for Campuses: Open-Source Remote Access to Embedded Boards and Lab Equipment",
    category: "Smart and Sustainable Campus and Cities",
    description:
      "Embedded, IoT and electronics labs need many development boards, sensors and instruments, which are costly, often sit idle outside lab hours, and are available only to students who are physically present. Smaller colleges and institutions often cannot afford a full set at all, and students working from home or a hostel cannot practise on real hardware. The challenge is to build an open-source, ready-to-install remote lab that lets a campus put its boards online and share them with students, faculty and partner institutions, so that each board serves many users and expensive equipment is bought once and used far more.",
    expectedSolution:
      "Hardware prototype, Software / Mobile / Web application, IoT / Embedded system\n\nAn installable software and hardware package (for example on a Raspberry Pi or Linux host) with a unified web interface. Users book a time slot and then flash firmware, watch a live camera feed of the board, toggle and read GPIO, use serial interfaces (UART, SPI, I2C) and view basic logic-analyser traces. Admins register boards, manage bookings and see usage.",
    outcome:
      "Web portal where students log in, see available boards, and book a time slot, with fair-use limits so one user cannot hold a board for too long\nRemote firmware flashing, GPIO toggling, serial terminal access and a live video stream of the target board\nDisplay of basic logic signal captures\nSafe, isolated sessions: the board is reset to a known state between users, and a faulty program cannot damage the hardware or affect other users\nAdmin dashboard showing board status, bookings and utilisation, so that equipment use across the campus and with partner institutions can be tracked\nSimple installation so another institution can set up its own node and join the shared pool\nEstimate of the equipment cost saved compared with giving every student or lab their own board",
    slug: "sc-06-shared-remote-hardware-lab-for-campuses-open-source-remote-access-to-embedded-boards-and-lab-equipment",
  },
  {
    id: "SC-07",
    code: "SC-07",
    title: "Small Language Models for Edge-Level AI Security Threat Modelling in IoT Systems",
    category: "Smart and Sustainable Campus and Cities",
    description:
      "As AI and connected devices spread through campuses, homes, factories and cities, security has become a major concern. Threat modelling, which means identifying what can go wrong, how it could be attacked and what to do about it, is most useful close to the device where data is generated. Edge and IoT devices are too limited to run a full Large Language Model, and sending all their data to a server all the time is costly, slow and a privacy risk. The challenge is to use compact Small Language Models (SLMs), quantised or distilled to fit constrained hardware, so that an IoT gateway or edge device can analyse its own logs, network metadata and configuration, spot threats locally, and escalate to the cloud only when something suspicious is found.",
    expectedSolution:
      "Hardware prototype, AI / ML-based solution, IoT / Embedded system\n\nA prototype in which one or more IoT nodes connect to an edge gateway (such as a Raspberry Pi-class board) running a quantised SLM. The SLM classifies events, maps them to a threat-modelling framework such as STRIDE or MITRE ATT&CK, and explains each finding in plain language. A web dashboard shows alerts and reports.",
    outcome:
      "Working edge prototype running a small language model on constrained hardware, with measured memory use, latency and accuracy\nDetection of at least three attack types in a simulated testbed, such as spoofing, traffic flooding, unauthorised configuration or firmware change, and data tampering\nAutomatically generated threat report in plain language, mapped to STRIDE or MITRE ATT&CK categories\nComparison of data sent to the cloud with and without local analysis\nShort note on the model’s own security risks, such as prompt injection and model tampering, and how the design limits them",
    slug: "sc-07-small-language-models-for-edge-level-ai-security-threat-modelling-in-iot-systems",
  },
  {
    id: "SC-08",
    code: "SC-08",
    title: "Smart Sanitation Monitoring System for Public Spaces Using AI and IoT",
    category: "Smart and Sustainable Campus and Cities",
    description:
      "Keeping public places such as educational institutions, railway and bus stations, hospitals and parks clean is a major challenge, and problems such as spitting, garbage build-up and overflowing dustbins usually go unnoticed until someone complains. The challenge is to combine AI-based image processing, smart sensors and IoT communication to identify these sanitation problems automatically, without anyone reporting them, and to give authorities a centralised view so they can act in time.",
    expectedSolution:
      "Hardware prototype, AI / ML-based solution, IoT / Embedded system\n\nA hardware prototype that pairs cameras and low-cost sensors (for example bin fill-level or gas sensors) with an AI/ML model running on an edge device, and sends detection events over IoT communication to a centralised monitoring dashboard.",
    outcome:
      "Working prototype that detects at least two sanitation issues, such as spitting, garbage build-up or overflowing bins, from live camera or sensor input\nAutomatic alerts, with the location and type of each issue, sent to the responsible authority\nCentralised dashboard showing live sanitation conditions, with a map or zone-wise view of problem hotspots\nReported detection accuracy, false-alarm rate and detection delay, measured on a small test dataset or live demo\nAI model running on an edge device (for example Raspberry Pi or Jetson class), with reported processing speed and power use",
    slug: "sc-08-smart-sanitation-monitoring-system-for-public-spaces-using-ai-and-iot",
  },
  {
    id: "AH-01",
    code: "AH-01",
    title: "AI-Powered Platform for Medicine Safety, Healthcare Access and Elderly Care",
    category: "AI for Humanity: Health, Safety & Accessibility",
    description:
      "Millions of seniors and rural patients struggle to follow prescriptions correctly. Handwritten prescriptions are hard to read, doses are missed or combined unsafely, and fake or expired medicines reach patients with no easy way to verify them. Distance, language barriers and low digital literacy make doctor access difficult, health records are scattered, and caregivers living elsewhere learn about missed doses or emergencies too late. The challenge is to build an affordable, inclusive AI platform that helps patients manage medicines safely, reach doctors remotely and keep caregivers informed, while protecting health data.",
    expectedSolution:
      "Software / Mobile / Web application\n\nA software/mobile/web application that works offline or on low bandwidth and on basic smartphones, with a voice-first, large-text, multilingual interface. Suggested features: medication reminders, fake and expired medicine detection, prescription OCR with simplified explanations, teleconsultation and clinic referral, consent-based health records aligned with ABDM/ABHA and the DPDP Act, and caregiver alerts.",
    outcome:
      "Working prototype with at least three core features, such as medication reminders, prescription OCR with simple explanations, and fake or expired medicine verification\nVoice-first, multilingual interface usable on basic smartphones and low bandwidth\nCaregiver alert system for missed doses or abnormal vitals, with a low false-alarm rate\nSecure, consent-based health record sharing",
    slug: "ah-01-ai-powered-platform-for-medicine-safety-healthcare-access-and-elderly-care",
  },
  {
    id: "AH-02",
    code: "AH-02",
    title: "AI-Powered Student Stress Monitoring and Well-being Support System",
    category: "AI for Humanity: Health, Safety & Accessibility",
    description:
      "Students often show signs of stress long before they seek help. The challenge is to use voluntary mood check-ins, workload information, sleep self-reports and stress questionnaires to identify patterns linked to elevated stress, and to recommend personalised well-being activities while protecting privacy.",
    expectedSolution:
      "Software / Mobile / Web application, AI / ML-based solution\n\nA software/mobile/web application with AI-based assistants for mental well-being, available through text and voice in Gujarati, Hindi and English.",
    outcome:
      "Early identification of concerning changes in self-reported mood, stress and well-being, encouraging timely help-seeking\nPersonalised self-help resources, relaxation, mindfulness and stress-management suggestions\nSafe connection to verified counselling services and crisis-support resources\nPrivacy-preserving insights so users can track their well-being over time\nWorking AI prototype integrating text analysis, trend visualisation, recommendations and support navigation",
    slug: "ah-02-ai-powered-student-stress-monitoring-and-well-being-support-system",
  },
  {
    id: "AH-03",
    code: "AH-03",
    title: "Elderly Emergency Wearable with Fall Detection and Mobile Alert System",
    category: "AI for Humanity: Health, Safety & Accessibility",
    description:
      "Elderly people living alone are at serious risk during medical emergencies or falls when they cannot reach a phone. The challenge is to design a compact, lightweight wearable (wristwatch or neck pendant) with an SOS button, a quick-call button and accelerometer-based fall detection. On a trigger, it must connect over Wi-Fi and publish alerts through MQTT to a caregiver’s Android/iOS app, with an optional local Wi-Fi siren or speaker to alert neighbours.",
    expectedSolution:
      "Hardware prototype, Software / Mobile / Web application, IoT / Embedded system\n\nA wearable hardware prototype with an Android/iOS companion app and an optional smart siren unit.",
    outcome:
      "Wearable that detects sudden falls and button presses\nInstant MQTT alerts over Wi-Fi\nAndroid/iOS app for device configuration and push notifications to caregivers\nOptional siren unit for local neighbour alerts",
    slug: "ah-03-elderly-emergency-wearable-with-fall-detection-and-mobile-alert-system",
  },
  {
    id: "AH-04",
    code: "AH-04",
    title: "Real-Time Edge AI Industrial Safety and PPE Compliance Monitoring System",
    category: "AI for Humanity: Health, Safety & Accessibility",
    description:
      "Shop floors, construction sites and chemical plants face serious hazards when workers skip mandatory protective equipment (helmets, vests, gloves, goggles) or enter restricted zones, and manual CCTV monitoring suffers from fatigue and delay. The challenge is to build a lightweight, real-time computer-vision system, able to run on edge devices or standard camera feeds, that detects PPE violations and restricted-area intrusions and raises instant alerts.",
    expectedSolution:
      "Software / Mobile / Web application, AI / ML-based solution\n\nA software/AI application running on edge devices or ordinary camera feeds, with visual/audio alerts or MQTT notifications and a monitoring dashboard.",
    outcome:
      "Accurate real-time detection of missing helmets, vests or zone breaches from live webcam or CCTV streams\nViolation snapshots logged with timestamps\nInstant alerts on a monitoring dashboard",
    slug: "ah-04-real-time-edge-ai-industrial-safety-and-ppe-compliance-monitoring-system",
  },
  {
    id: "AH-05",
    code: "AH-05",
    title: "Low-Power IoT Cold-Chain and Perishable Goods Spoilage Prediction System",
    category: "AI for Humanity: Health, Safety & Accessibility",
    description:
      "Clinics storing vaccines and medicines, and local warehouses storing fruit, vegetables or dairy, suffer heavy losses when refrigerator compressors fail silently at night or during power fluctuations. Simple temperature alarms often fire too late. The challenge is to build a battery-backed wireless monitoring node that tracks temperature, humidity, door-open events and gas/ethylene levels, estimates remaining shelf life, and sends escalating alerts before spoilage occurs.",
    expectedSolution:
      "Hardware prototype, Software / Mobile / Web application, IoT / Embedded system\n\nA hardware sensor prototype with a mobile/web dashboard and SMS/WhatsApp/app alerts.",
    outcome:
      "Battery-backed sensor node measuring temperature, humidity, door events and gas levels\nDashboard showing real-time storage conditions, door-open logs and shelf-life estimation\nEscalating alerts when thresholds are breached, ahead of spoilage",
    slug: "ah-05-low-power-iot-cold-chain-and-perishable-goods-spoilage-prediction-system",
  },
  {
    id: "AH-06",
    code: "AH-06",
    title: "AI-Driven Autocracy: Simulating and Safeguarding a Government Run by Autonomous Agents",
    category: "AI for Humanity: Health, Safety & Accessibility",
    description:
      "Imagine a future where autonomous AI agents run a country: setting policy, allocating budgets, administering justice, policing and delivering public services, with no elected human in the loop. It may be fast and efficient, but who is accountable when it gets things wrong, and who can switch it off? The challenge is to build a simulation or prototype of a nation, or of a few government bodies (a ministry, municipal body, tax office, welfare department or court system), run entirely by autonomous agents. Teams should show what happens when power concentrates in the system, then design the safeguards that keep it answerable to citizens.",
    expectedSolution:
      "Software / Mobile / Web application, AI / ML-based solution\n\nA software multi-agent simulation in which agents play distinct government roles, with a web dashboard for decisions and citizen outcomes. Agents may be LLM-based, rule-based or reinforcement-learning agents.",
    outcome:
      "Multi-agent simulation with agents playing distinct government roles\nDashboard showing decisions and citizen outcomes: welfare, fairness, trust and resource use\nAt least two failure or abuse scenarios, such as bias, corruption, agent collusion, a rogue agent or manipulation of information\nSafeguards such as audit trails, human override, checks and balances between agents, and a way for citizens to appeal decisions",
    slug: "ah-06-ai-driven-autocracy-simulating-and-safeguarding-a-government-run-by-autonomous-agents",
  },
  {
    id: "AH-07",
    code: "AH-07",
    title: "Vision Assist: Wearable and Mobile Navigation Aid for the Visually Impaired",
    category: "AI for Humanity: Health, Safety & Accessibility",
    description:
      "A visually impaired person, and often an elderly person, faces many limitations in moving around and daily tasks, and frequently depends on a supporting individual. Obstacles are hard to detect, medicine labels, currency notes and signs are hard to read, indoor spaces are hard to navigate, and most instructions are available only in English or through complex phone menus. The challenge is to build a wearable or mobile aid that detects obstacles and reads out the surroundings and printed text in a simple, hands-free, voice-first way, in local Indian languages such as Gujarati and Hindi, so that the person can move freely and complete tasks independently.",
    expectedSolution:
      "Hardware prototype, Software / Mobile / Web application, AI / ML-based solution\n\nA low-cost, portable assistive device or app that combines sensing hardware with computer vision, speech-to-text and text-to-speech, working offline where possible. Feasible approaches include a camera with depth sensing, CNN-based object recognition, text recognition (OCR), GPS/IMU navigation, and speech or haptic feedback.",
    outcome:
      "Low-cost, portable assistive device or app that improves independent mobility\nReal-time obstacle warnings through speech or haptic feedback\nSpoken description of the environment, and recognition of objects such as currency notes\nReading of printed text aloud, such as medicine strips, labels and expiry dates\nVoice output in local languages such as Gujarati and Hindi, with simple hands-free operation (one large button or a wake word) suited to low digital literacy\nNavigation support for getting from one place to another, including basic offline operation\nEmergency assistance, such as sending an alert with the user’s location to a caregiver",
    slug: "ah-07-vision-assist-wearable-and-mobile-navigation-aid-for-the-visually-impaired",
  },
  {
    id: "IN-01",
    code: "IN-01",
    title: "Hybrid Mining Vehicle Tracking System",
    category: "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
    description:
      "Mining operators need to know where their vehicles are and what they are doing. The challenge is to develop a hybrid tracking system that supports both IoT-based and non-IoT-based mechanisms, using GPS, wireless communication and a centralised monitoring platform. It should track locations, monitor movement, record vehicle status, identify unauthorised movement and raise alerts for predefined conditions, improving fleet utilisation, efficiency, resource management and vehicle safety.",
    expectedSolution:
      "Hardware prototype, IoT / Embedded system, Robotics / Automation\n\nA hardware prototype (IoT/embedded system) with GPS and wireless communication, connected to a centralised monitoring platform.",
    outcome:
      "Working hardware demonstration of vehicle tracking\nLocation, movement and vehicle-status monitoring on a central platform\nAlerts for unauthorised movement and other predefined conditions",
    slug: "in-01-hybrid-mining-vehicle-tracking-system",
  },
  {
    id: "IN-02",
    code: "IN-02",
    title: "Removal of Ionic Dyes from Water",
    category: "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
    description:
      "Textile and dyeing industries release wastewater with high concentrations of ionic dyes, which are soluble, chemically stable and resistant to biodegradation. They harm aquatic ecosystems, reduce light penetration in water bodies and may pose health risks. Conventional treatment is costly and creates secondary waste. The challenge is to explore an efficient, sustainable method for removing ionic dyes through solvent-based separation or solvent substitution.",
    expectedSolution:
      "Hardware prototype\n\nA lab-scale prototype or experimental setup for solvent-based dye removal, studied against process parameters.",
    outcome:
      "High removal efficiency for dyes such as methylene blue, methyl orange, malachite green and eosin yellow\nStudy of how surfactant concentration, solvent type, initial dye concentration and solvent-to-water ratio affect removal\nMeasured reduction in Chemical Oxygen Demand (COD)\nAssessment of recovering and reusing the extracted dyes and solvents\nOptimum operating conditions for an economical and potentially scalable treatment technique",
    slug: "in-02-removal-of-ionic-dyes-from-water",
  },
  {
    id: "IN-03",
    code: "IN-03",
    title: "TransfoCare AI: Health Index and Early Fault Warning for Power Transformers",
    category: "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
    description:
      "Transformers are among the costliest assets in utilities and industry, and an unexpected failure means long outages, fire risk and heavy losses. Dissolved Gas Analysis (DGA) of transformer oil gives early warning of developing faults, but interpreting it still relies on experts and manual methods such as the IEC gas-ratio method and the Duval Triangle. The challenge is to build an AI-assisted decision-support tool that takes DGA results (H₂, CH₄, C₂H₆, C₂H₄, C₂H₂) and classifies the likely fault type, computes a Health Index (Good, Fair, Poor, Critical), flags worsening trends from past samples, and recommends a maintenance action in plain language.",
    expectedSolution:
      "Software / Mobile / Web application, AI / ML-based solution\n\nA web application with a trained ML model (for example scikit-learn or XGBoost), cross-checked against at least one conventional method (Duval Triangle or IEC ratio). Public datasets are available from IEEE DataPort.",
    outcome:
      "Trained fault-classification model, with accuracy reported on unseen test data and on the IEC TC 10 benchmark data\nWorking web app where users enter or upload DGA results and see fault type, Health Index, trend chart and recommended action\nExplainability showing which gases or ratios drove each diagnosis\nComparison of AI results with the Duval Triangle or IEC ratio method",
    slug: "in-03-transfocare-ai-health-index-and-early-fault-warning-for-power-transformers",
  },
  {
    id: "IN-04",
    code: "IN-04",
    title: "Autonomous Mobile Robot (AMR) for Shop-Floor Material Transport Using ROS 2 and SLAM",
    category: "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
    description:
      "Manual material movement across assembly lines is slow, error-prone and creates bottlenecks. Industries need a low-cost, flexible robot that navigates dynamic shop floors without magnetic tapes or fixed tracks. The challenge is to build a prototype AMR using ROS 2, LiDAR and SLAM that autonomously carries goods from a pickup station to a drop-off zone while avoiding moving obstacles.",
    expectedSolution:
      "Hardware prototype, Robotics / Automation, Simulation / Design\n\nA hardware prototype (or a Gazebo simulation paired with a scaled hardware robot) built on ROS 2, LiDAR and SLAM.",
    outcome:
      "Mapping of an indoor floor plan\nOptimal path planning and real-time obstacle avoidance\nTransport of small payloads between predefined waypoints",
    slug: "in-04-autonomous-mobile-robot-amr-for-shop-floor-material-transport-using-ros-2-and-slam",
  },
  {
    id: "IN-05",
    code: "IN-05",
    title: "Low-Latency Zigbee-to-Wi-Fi Industrial Wireless Control Switch over MQTT",
    category: "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
    description:
      "Long control wires across large factory floors for machine operations, alerts or line-stop triggers are expensive and hard to maintain. The challenge is to build a rugged wireless industrial switch node that communicates over Zigbee to a central gateway, which bridges the data over Wi-Fi to an MQTT server. Each node needs at least three push buttons, three status LEDs and one RGB LED for multi-state feedback controlled remotely by the server. Teams are encouraged not to use ESP32 microcontrollers.",
    expectedSolution:
      "Hardware prototype, IoT / Embedded system\n\nA hardware prototype with a Zigbee end node, a Zigbee-to-Wi-Fi gateway and a basic dashboard.",
    outcome:
      "Zigbee end node with 3 buttons, 3 status LEDs and 1 RGB LED\nGateway communicating reliably with an MQTT broker\nDashboard to monitor button presses and control LED states",
    slug: "in-05-low-latency-zigbee-to-wi-fi-industrial-wireless-control-switch-over-mqtt",
  },
  {
    id: "IN-06",
    code: "IN-06",
    title: "License-Free Industrial HMI on STM32 Microcontrollers Using LVGL",
    category: "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
    description:
      "Many embedded HMI projects depend on ESP32 or proprietary GUI tools such as TouchGFX, which can cause vendor lock-in, hardware limits or licensing complications in commercial industrial products. The challenge is to develop a clean, open-source, license-free HMI reference platform on STM32 microcontrollers using the LVGL graphics library, with smooth touch widgets, hardware peripheral integration and reusable templates for industrial displays.",
    expectedSolution:
      "Hardware prototype, Software / Mobile / Web application, IoT / Embedded system\n\nA hardware prototype (STM32 display board) with open-source, documented firmware.",
    outcome:
      "Working STM32 display running an interactive LVGL interface with gauges, switches and real-time sensor graphs\nDocumented, open-source firmware that is easy to port to commercial STM32 boards without licensing restrictions",
    slug: "in-06-license-free-industrial-hmi-on-stm32-microcontrollers-using-lvgl",
  },
  {
    id: "IN-07",
    code: "IN-07",
    title: "ML-Based Runtime Optimisation of SPICE and Timing Simulation, and an AI-Agent Framework for Physical Design",
    category: "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
    description:
      "Circuit simulators of the SPICE type spend most of their runtime solving large sparse matrix equations at every time step and Newton iteration, and choices such as solver type, matrix ordering, preconditioner and time step are usually made by fixed heuristics. In chip design, place-and-route (PnR), timing and power closure also need many slow, repeated tool runs guided by expert judgement. The challenge has two tracks, and teams may take either one or both. Track A: apply machine learning to speed up the matrix solver or timing simulation without losing accuracy. Track B: build a framework for AI agents that can run, read and tune PnR, timing and power flows.",
    expectedSolution:
      "Software / Mobile / Web application, AI / ML-based solution, Simulation / Design\n\nTrack A is a software framework with an ML model, trained on matrices and circuits from open-source simulators such as ngspice or Xyce, that predicts the best solver settings for a given circuit. Track B is an agent framework that calls open-source EDA tools such as OpenROAD and OpenSTA, reads their reports, adjusts constraints or parameters, and iterates toward a goal.",
    outcome:
      "Track A: dataset of circuits or matrices, a trained model that selects solver configuration, and a benchmark showing runtime speed-up against the default solver, with results matching the baseline within a stated tolerance\nTrack B: working agent loop that runs a PnR, timing or power flow on a small open-source design and improves a chosen metric, such as timing slack, power or area\nLogs that show each decision the agent or model made and why\nReport on limits, failure cases and how the approach could scale to larger designs",
    slug: "in-07-ml-based-runtime-optimisation-of-spice-and-timing-simulation-and-an-ai-agent-framework-for-physical-design",
  },
  {
    id: "IN-08",
    code: "IN-08",
    title: "Zero-Internet Local Wi-Fi Walkie-Talkie Android Application",
    category: "Industry 5.0: Intelligent Manufacturing & Resource Innovation",
    description:
      "In factories, campuses, basements, disaster zones and large event venues, cellular networks may fail or internet access may be restricted, yet teams still need instant voice communication without cloud servers or SIM costs. The challenge is to build a lightweight Android app that discovers peers automatically on a local Wi-Fi network or hotspot and enables low-latency one-to-one and group push-to-talk audio, completely offline.",
    expectedSolution:
      "Software / Mobile / Web application\n\nA software/mobile application (Android APK) using local network discovery and audio streaming.",
    outcome:
      "Automatic local peer discovery (for example mDNS or UDP broadcast)\nLow-latency push-to-talk audio over local Wi-Fi\nChannel and group selection\nReliable performance with no internet connectivity",
    slug: "in-08-zero-internet-local-wi-fi-walkie-talkie-android-application",
  },
];
