// All text and media paths for the site. Edit this file to change content;
// the design lives in the components.
//
// TODO marks text that has not been written yet. It shows on the site as-is.
// Media paths start at /public. A missing file or an empty list shows a placeholder.

export const TODO = 'TO ADD';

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
  text: 'AI & ML Engineer',
  image: '/media/ephemeris/ephemeris_demo_poster.png',
};

export const footer = {
  tagline: 'Driven by Data • Engineered for Excellence',
};

export const skills = [
  { label: 'Languages', items: ['C', 'C++', 'Java', 'Python', 'SQL'] },
  { label: 'Web Technologies', items: ['HTML', 'CSS', 'JavaScript'] },
  { label: 'Frameworks', items: ['React', 'Scikit-learn', 'TensorFlow', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SHAP'] },
  { label: 'Tools & Platforms', items: ['MySQL', 'Power BI', 'Jupyter', 'Google Colab', 'Git', 'GitHub', 'Cisco Packet Tracer', 'Linux'] },
  { label: 'Soft Skills', items: ['Problem-Solving', 'Time Management', 'Leadership', 'Adaptability', 'Quick Learner'] },
];

// Each project is one chapter on the main page and one screen at /projects/<slug>.
//   images: [{ src, caption }]   video: { src, poster } or null
//   links:  [{ label, href }]
const projectText = () => ({
  summary: TODO,
  problem: TODO,
  built: TODO,
  tech: TODO,
  results: TODO,
  links: [],
});

export const projects = [
  {
    slug: 'inertis',
    title: 'Inertis',
    ...projectText(),
    video: null,
    images: [
      { src: '/media/inertis/A05_replay_side_by_side.png', caption: TODO },
      { src: '/media/inertis/A06_replay_cctv.png', caption: TODO },
      { src: '/media/inertis/A06_replay_followB.png', caption: TODO },
      { src: '/media/inertis/A06_replay_free.png', caption: TODO },
    ],
  },
  {
    slug: 'veracity',
    title: 'Veracity',
    ...projectText(),
    video: { src: '/media/veracity/veracity-demo.mp4', poster: '/media/veracity/03-research.png' },
    images: [
      { src: '/media/veracity/03-research.png', caption: TODO },
      { src: '/media/veracity/04-ask.png', caption: TODO },
    ],
  },
  {
    slug: 'ephemeris',
    title: 'Ephemeris',
    ...projectText(),
    video: { src: '/media/ephemeris/ephemeris_demo.mp4', poster: '/media/ephemeris/ephemeris_demo_poster.png' },
    images: [
      { src: '/media/ephemeris/ephemeris_demo_poster.png', caption: TODO },
    ],
  },
  {
    slug: 'qubit-telemetry',
    title: 'Qubit Telemetry',
    ...projectText(),
    video: null,
    images: [
      { src: '/media/Qubit/final_hardware_improvement.png', caption: TODO },
      { src: '/media/Qubit/level2_topology_model_selected.png', caption: TODO },
      { src: '/media/Qubit/model_b_selected_lobo_roc.png', caption: TODO },
    ],
  },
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
    date: TODO,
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
    link: null,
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
