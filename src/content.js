// All text and media paths for the site. Edit this file to change content;
// the design lives in the components.
//
// Project images are NOT listed here: drop them into src/assets/projects/<id>/
// (see HOW_TO_EDIT.md). Videos and links are set per project below.

export const site = {
  name: 'Uday Kiran',
  initials: 'UK',
  title: 'AI & ML Engineer',
  resume: { href: '/resume/Uday Kiran Resume.pdf', label: 'Resume / CV' },
};

export const contact = {
  email: 'vattikutiudaykiran11@gmail.com',
  phone: '+91 89192 54510',
  linkedin: 'https://linkedin.com/in/uday-kiran-vattikuti',
  github: 'https://github.com/Udaykiran1111',
  formAction: 'https://formspree.io/f/mwvwkozr',
};

// The only photo of Uday on the site, used by the opening screen.
export const photos = {
  opening: '/images/IMG_1705-Photoroom.png',
};

export const profile = {
  label: 'Profile',
  lead: 'Computer Science Engineering student specializing in AI and Machine Learning, with experience in predictive modeling, data analysis, and intelligent system development.',
  body: 'Focused on solving real-world problems through scalable, data-driven solutions.',
};

// The giant sliding line and the dimmed project picture behind it.
export const bigLine = {
  lines: ['Hard problems', 'demand real', 'engineering'],
  image: '/media/ephemeris/ephemeris_demo_poster.png',
};

export const skills = [
  { label: 'Languages', items: ['Python', 'SQL', 'JavaScript'] },
  { label: 'Machine Learning', items: ['scikit-learn', 'XGBoost', 'TensorFlow', 'PyTorch', 'NumPy', 'pandas', 'SciPy', 'SHAP', 'Matplotlib', 'Seaborn'] },
  { label: 'Vision and Quantum', items: ['OpenCV', 'YOLO', 'ByteTrack', 'MoGe-2', 'Qiskit', 'IBM Quantum'] },
  { label: 'Web and Data', items: ['React', 'Vite', 'Tailwind', 'three.js', 'FastAPI', 'PostgreSQL + PostGIS', 'MySQL', 'Power BI', 'Gemini and Groq APIs'] },
  { label: 'Tools and Platforms', items: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Linux', 'Jupyter', 'Google Colab', 'Cisco Packet Tracer', 'Claude Code'] },
  {
    label: 'Engineering',
    items: ['pytest', 'Vitest', 'Playwright', 'SHA-256 checked results', 'time-ordered testing', 'bootstrap confidence intervals', 'security audits'],
    quote: {
      text: 'The first principle is that you must not fool yourself, and you are the easiest person to fool.',
      author: 'Richard Feynman',
    },
  },
];

// Each project is one chapter on the main page and one screen at /projects/<id>.
//   links:  { github, demo, live }  A button shows only when its link is not empty.
//   video:  { local, drive } or null.  local = file in /public (played in the page,
//           if the file is missing the Drive preview is used), drive = Google Drive link.
//   Images come from src/assets/projects/<id>/ (see HOW_TO_EDIT.md).
const project = (data) => ({ slug: data.id, ...data });

export const projects = [
  project({
    id: 'inertis',
    title: 'Inertis',
    tag: 'Computer vision - Accident reconstruction',
    tagline: 'Inertis turns one CCTV video of a two-vehicle crash into a 3D replay with impact time and speed ranges, and never decides who is at fault.',
    status: 'Research paper under draft. A research prototype, not validated for forensic or court use.',
    problem: 'When a road crash is caught on CCTV, investigators still work out the vehicle paths, speeds and impact moment by hand. That is slow and needs trained experts, and the footage is often blurry, so I asked a harder question. How far can a fully automatic system get from one fixed camera video, and where does it break?',
    built: [
      'Inertis is a system that takes one CCTV video of a two-vehicle crash and produces a 3D replay. It also gives the impact time, the contact point and speed ranges.',
      'It runs offline on an ordinary laptop with no manual steps. It never decides who is at fault.',
      'I led a team of six students, and our guide was Dr. Harpreet Kaur, Professor at Lovely Professional University. I owned the machine learning core, the evaluation, and the documentation.',
    ],
    tech: [
      'Python, PyTorch, YOLO26 (vehicle detection), ByteTrack (tracking)',
      'MoGe-2 (depth and scale from a single image)',
      'A logistic-regression model to decide whether a collision happened and which two vehicles were involved',
      'Impulse and momentum physics for speed ranges',
      'An offline web app with a 3D viewer',
      'Tested with frozen settings, confidence intervals and exact paired statistical tests',
    ],
    results: [
      'On real crash videos the system had never seen, it got the crash, its time and its place right on 7 of 40 and 21 of 115 clips.',
      'It wrongly reported a crash on some clips that had only one vehicle.',
      'The main finding is where it fails. The tracking is almost always good enough, so the weak step is deciding whether a collision happened and which two vehicles were in it.',
      'We also found that a score that always forces an answer can make a pure guess look as good as a real system.',
      'Speed error on real traffic video was 5.0 km/h on one dataset and 11.8 km/h on another.',
    ],
    video: {
      local: '/media/inertis/inertis_demo.mp4',
      drive: 'https://drive.google.com/file/d/10blwcLYITaQr5XoPrxUW3WkBbjKzGTXW/view?usp=sharing',
    },
    links: {
      github: 'https://github.com/Udaykiran1111/Inertis',
      demo: 'https://drive.google.com/file/d/10blwcLYITaQr5XoPrxUW3WkBbjKzGTXW/view?usp=sharing',
      live: '',
    },
  }),
  project({
    id: 'veracity',
    title: 'Veracity',
    tag: 'Finance - Stock market',
    tagline: 'An evidence-first stock research tool where every claim has a source.',
    status: 'Built and tested. Runs locally. Public deployment coming.',
    problem: 'Most stock apps show prices and hot takes, and many AI tools will confidently make things up. Everyday investors cannot tell which numbers are real or where a claim came from. I wanted to build something where every statement can be traced back to a source.',
    built: [
      'VERACITY is a stock research platform with two parts. The first is a live market screen for US and Indian stocks.',
      'The second is a research tool that gathers about 83 sourced facts on a company and scores it with 20 fixed rules. It returns a clear verdict: Buy, Hold, Avoid, or Insufficient Data.',
      'An AI then explains the result, but it can only use those facts, and a checker rejects anything invented. You can also ask follow-up questions and get answers backed by the same facts.',
      'It supports decisions and never gives advice or price predictions.',
      'I directed the design, reviewed the results and tested everything, using Claude Code as my AI coding assistant.',
    ],
    tech: [
      'Python and FastAPI for the backend',
      'React, Vite and Tailwind for the interface',
      'Live data from Yahoo Finance',
      'Gemini and Groq language models, with automatic fallback between them',
      'Automated testing and GitHub Actions for quality checks',
    ],
    results: [
      'Works end to end: live data, scoring, explanations and Q&A.',
      'Backed by 249 backend tests, 44 frontend tests, and 281 automated browser checks.',
      "If data is missing, it says 'Data unavailable' instead of guessing.",
      'Moved the whole backend from Node.js to Python and confirmed the output matched.',
      'Open source on GitHub, with a full video demo.',
    ],
    video: {
      local: '/media/veracity/veracity-demo.mp4',
      drive: 'https://drive.google.com/file/d/1LTy13X_o_1eDT4XBYxSvIR-2IME3yeSW/view?usp=sharing',
    },
    links: {
      github: 'https://github.com/Udaykiran1111/Veracity',
      demo: 'https://drive.google.com/file/d/1LTy13X_o_1eDT4XBYxSvIR-2IME3yeSW/view?usp=sharing',
      live: '',
    },
  }),
  project({
    id: 'ephemeris',
    title: 'Ephemeris',
    tag: 'Space - Orbit screening',
    tagline: 'Ephemeris is a web tool that checks a planned rocket launch path against thousands of satellites and tells you plainly what it can and cannot see.',
    status: 'Built and tested. Public deployment in progress. It is a planning tool, not for safety-critical use.',
    problem: 'Thousands of satellites and pieces of debris circle the Earth. Before a rocket launches, planners want an early check of whether its path might pass close to any of them. The public data is imprecise, and many tools sound more certain than they should. I wanted a first-look tool that is honest about what it does not know.',
    built: [
      'Ephemeris is a full web application. You upload a launch trajectory, including real NASA trajectory files, and it compares the path with the public satellite catalogue.',
      'It shows close approaches on a 3D globe and in charts.',
      "It never says 'safe' and never gives a collision probability. Every result lists the objects it could not check.",
      "It works without sign-up, and each visitor's data stays private.",
    ],
    tech: [
      'Python and FastAPI for the server',
      'PostgreSQL with PostGIS for the database',
      'React with 3D graphics (three.js) for the interface',
      'Orbits predicted with the standard SGP4 method, using public CelesTrak data',
      'Docker, and a security audit',
      'Built with Claude Code as my AI coding assistant; I set the direction, made the decisions, ran the tests and checked the results',
    ],
    results: [
      '790+ automated tests pass.',
      "Against NASA's ISS trajectory, predictions stay within about 2 km for the first two days, growing to about 160 km after one to two weeks. This was checked on one object only.",
      'It handled 28 test variants of real NASA files, rejecting bad files with clear messages.',
      'Screening time dropped from about 70 seconds to about 4-5 seconds with identical results.',
      '7 high-severity security issues were found and fixed.',
    ],
    video: {
      local: '/media/ephemeris/ephemeris_demo.mp4',
      drive: 'https://drive.google.com/file/d/10Wn_f3ZCZErXkZ0LqcUTmtocrYG9sRYp/view?usp=sharing',
    },
    links: {
      github: 'https://github.com/Udaykiran1111/Ephemeris',
      demo: 'https://drive.google.com/file/d/10Wn_f3ZCZErXkZ0LqcUTmtocrYG9sRYp/view?usp=sharing',
      live: '',
    },
  }),
  project({
    id: 'qubit-telemetry',
    title: 'Qubit Telemetry',
    tag: 'Research - Quantum computing',
    tagline: 'I tested whether machine learning can pick the best qubits on IBM quantum computers, and found that simple rules do almost as well.',
    status: 'Research paper in preparation. Data and analysis are frozen and public.',
    problem: "Quantum computers are very sensitive, and the qubits inside them are not equally reliable. IBM publishes quality measurements for every qubit, but they change from day to day. If you run a program on a poor qubit, your result gets worse. I asked a simple question: can we use the past quality data to predict which qubits will be good tomorrow, and does choosing them this way actually help on a real quantum computer? I also wanted to find out whether machine learning does this better than very simple rules.",
    built: [
      "An automated daily pipeline that collects IBM's qubit quality data and ranks the qubits, running on its own every day.",
      'Machine learning models that predict which qubits will stay good.',
      'A fair-testing setup that checks the models only on data from after they were trained, so the results cannot be flattered by accident.',
      'A real-hardware experiment on three IBM quantum computers. I wrote the test plan and committed it to a public repository before running anything, so I could not change the rules after seeing the results.',
      "Along the way I found that my first model's score (99.9%) was too good to be true because of a data-leakage mistake. I rebuilt the evaluation properly, and the honest score came out at about 90%.",
    ],
    tech: [
      'Python',
      'pandas',
      'scikit-learn (random forests, logistic regression)',
      'XGBoost',
      'IBM Quantum (Qiskit Runtime)',
      'GitHub Actions',
      'Git',
      'SHA-256 checksums so data and models cannot change unseen',
      'Bootstrap confidence intervals and exact permutation tests',
    ],
    results: [
      'The repeatable results re-run from the raw files to byte-identical output.',
      'I caught and corrected my own data-leakage mistake. The score dropped from 99.9% to about 90%.',
      "A history-based model clearly beats the naive rule 'assume it stays the same as last time', by roughly 7 to 8 points.",
      "It is only slightly better than a simple 'how often was this qubit good' rule, and not better on a chip it had never seen. Honest conclusion: complex machine learning adds very little here.",
      "On real quantum hardware the model's chosen qubits beat random ones by about 3 percentage points (not statistically significant at date level), but matched IBM's own error-based choice.",
      'Everything is public and documented, and a research paper is in preparation.',
    ],
    video: null,
    links: {
      github: 'https://github.com/Udaykiran1111/Qubit-Telemetry',
      demo: '',
      live: '',
    },
  }),
];

// logo: null shows a text mark instead. link: null shows no Verify button.
export const certificates = [
  {
    title: 'Oracle AI Autonomous Database 2025 Certified Professional',
    issuer: 'Oracle',
    date: 'Oct 2025',
    logo: '/images/cert-oracle.png',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=FAD381E3575ED554C5A354BB05B044CE576BD9F8FC9DB5A032BFEFC1558E9398',
  },
  {
    title: 'OCI 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    date: 'Oct 2025',
    logo: '/images/cert-oracle.png',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=E4D3968F18C635491FCEEF4DF2861E1B4151D6C097F8F4B57C0009AA51325439',
  },
  {
    title: 'Oracle Database@AWS Certified Architect Professional',
    issuer: 'Oracle',
    date: '',
    logo: '/images/cert-oracle.png',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=6DC368256696A60700EE567B501900DC79701746641EE64125FF09AB6C03458E',
  },
  {
    title: 'SAP Certified - Data Analyst - SAP Analytics Cloud',
    issuer: 'SAP',
    date: 'Apr 2026',
    logo: null,
    link: 'https://www.credly.com/badges/5b3e9e23-a1f2-4615-bd68-66eaf1e5f309/public_url',
  },
  {
    title: 'MongoDB Certified Associate Data Modeler',
    issuer: 'MongoDB',
    date: 'Dec 2026',
    logo: null,
    link: 'https://drive.google.com/file/d/1OzFhGSxkGSaAKey3tZY_F0mDJBD3ISSe/view?usp=sharing',
  },
];

export const training = {
  title: 'From Data to Decisions: A Hands-On Approach to Data Science',
  org: 'LPU Skill Development',
  dates: 'Jun 2025 – Jul 2025',
  points: [
    'Executed end-to-end data analysis workflows in Python, transforming raw datasets into actionable insights.',
    'Implemented machine learning pipelines including feature preparation, model evaluation, and validation.',
    'Applied analytical libraries (Pandas, NumPy, Scikit-learn, Matplotlib) to solve structured data problems.',
    'Delivered concise analytical summaries, translating results into decision-oriented insights.',
  ],
};

export const milestones = [
  {
    date: 'Nov 2025',
    title: 'Global Data Visualization Challenge',
    text: 'Completed Microsoft Fabric Data Days, successfully engineering and visualizing complex data models in a highly competitive global environment.',
  },
  {
    date: 'Nov 2025',
    title: 'Google Agentic AI Program',
    text: "Finished Google's rigorous 5-Day Agentic AI Program, gaining specialized, hands-on experience in building and deploying autonomous AI agents.",
  },
  {
    date: 'Jun 2026',
    title: 'Amazon ML Summer School 2026',
    text: 'Shortlisted for the Selection Test after the Statement of Purpose round (online test, 28 June 2026: ML, probability, statistics and linear algebra questions plus two coding problems).',
  },
];

export const education = [
  {
    level: 'Class X',
    school: 'TSR School',
    place: 'Enkoor, Telangana',
    dates: 'May 2021',
    score: { label: 'GPA', value: '10/10' },
  },
  {
    level: 'Intermediate',
    school: 'Krishnaveni Junior College',
    place: 'Khammam, Telangana',
    dates: 'Jul 2021 – May 2023',
    score: { label: 'Percentage', value: '89.5%' },
  },
  {
    level: 'B.Tech. Computer Science & Engineering',
    school: 'Lovely Professional University',
    place: 'Phagwara, Punjab',
    dates: 'Aug 2023 – Present',
    score: { label: 'CGPA', value: '7.47' },
  },
];
