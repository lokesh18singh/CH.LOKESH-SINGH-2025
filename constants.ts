import { ExperienceItem, SkillCategory, EducationItem, CertificationItem, ContactInfo } from './types';

export const CONTACT_INFO: ContactInfo = {
  phone: "+91 8309664576",
  email: "lokeshsingh1820@gmail.com",
  location: "Tirupati, Andhra Pradesh, India",
  linkedin: "LinkedIn Profile" 
};

export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["Java", "Python", "JavaScript", "C", "PHP"]
  },
  {
    category: "Web Development",
    skills: ["HTML5", "CSS3", "AngularJS", "ReactJS", "Bootstrap"]
  },
  {
    category: "Frameworks",
    skills: ["Spring Boot", "Hibernate", "Django", "Node.js"]
  },
  {
    category: "Databases",
    skills: ["MySQL", "PostgreSQL"]
  },
  {
    category: "Development Tools",
    skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Jira", "Postman"]
  }
];

export const MARKETING_SKILLS: SkillCategory[] = [
  {
    category: "Marketing Tools",
    skills: ["Google Ads", "Meta Ads", "Canva", "SEMrush", "Google Analytics"]
  },
  {
    category: "Digital Marketing",
    skills: ["SEO (On/Off-page)", "Social Media Marketing", "Email Campaigns", "Content Strategy"]
  },
  {
    category: "Other",
    skills: ["Manual Testing", "Power BI"]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp1",
    role: "Digital Marketing Executive",
    company: "Accountant’s Factory LLP",
    location: "Tirupati, Andhra Pradesh",
    type: "Part-time",
    period: "Jul 2025 – Present",
    achievements: [
      "Led SEO, content, and digital marketing strategies increasing organic visibility by 45%.",
      "Executed targeted Meta Ads generating 60+ qualified leads/month.",
      "Boosted conversion efficiency by 25% through continuous optimisation."
    ]
  },
  {
    id: "exp2",
    role: "Digital Marketing Executive",
    company: "Global Edge Training Academy",
    location: "Salem, Tamil Nadu",
    type: "Freelance",
    period: "June 2025 – October 2025",
    achievements: [
      "Optimized Meta Ads and engagement funnels, increasing brand visibility by 40%.",
      "Boosted user interaction by 35% across key platforms.",
      "Improved lead generation efficiency by 30% with data-driven plans."
    ]
  },
  {
    id: "exp3",
    role: "Digital Marketing | Technical Executive",
    company: "Think Infinity School",
    location: "Tirupati",
    type: "Full Time",
    period: "October 2024 – Present",
    achievements: [
      "Led 360° digital marketing strategy driving a 65% surge in social media engagement.",
      "Generated 200+ qualified leads through targeted Meta ad campaigns (A/B testing).",
      "Launched integrated offline campaigns resulting in 30% increase in walk-in inquiries."
    ]
  },
  {
    id: "exp4",
    role: "Social Media Executive Intern",
    company: "SEVOT",
    location: "Chennai",
    type: "Part Time",
    period: "Internship",
    achievements: [
      "Resulted in a 55% increase in follower engagement across FB, Insta, and LinkedIn.",
      "Revitalized visual graphics using Canva leading to 40% improvement in CTR.",
      "Managed detailed content calendars for consistent posting."
    ]
  },
  {
    id: "exp5",
    role: "Digital Marketing Executive",
    company: "Asan Innovators",
    location: "Bangalore",
    type: "Full Time",
    period: "January 2024 – June 2024",
    achievements: [
      "Delivered high-impact visual content contributing to 50% increase in post engagement.",
      "Executed social media management resulting in 60% growth in follower base.",
      "Led LinkedIn outreach generating 5+ qualified business leads per month."
    ]
  },
  {
    id: "exp6",
    role: "SDE Intern",
    company: "Blue Stock Fintech",
    location: "New Delhi",
    type: "Internship",
    period: "Internship",
    achievements: [
      "Built responsive IPO web apps using Django, DRF, and PostgreSQL.",
      "Boosted backend efficiency by 30%.",
      "Developed front-end UIs with HTML, CSS, JS, Bootstrap 5, reducing bounce rate by 25%."
    ]
  },
  {
    id: "exp7",
    role: "Digital Marketing Intern",
    company: "UnStartED",
    location: "Bangalore",
    type: "Internship",
    period: "Internship",
    achievements: [
      "Spearheaded SEO/PPC optimization and email campaigns.",
      "Resulted in 25% increase in user engagement and 30% boost in interactions."
    ]
  },
  {
    id: "exp8",
    role: "Digital Marketing Intern",
    company: "RokuTaxi",
    location: "Hyderabad",
    type: "Internship",
    period: "Internship",
    achievements: [
      "Pioneered data-driven SEO/PPC strategies increasing traffic by 35%.",
      "Enhanced social media reach leading to 28% rise in user engagement."
    ]
  },
  {
    id: "exp9",
    role: "Java Full Stack Developer Intern",
    company: "KodNest",
    location: "Bangalore",
    type: "Internship",
    period: "Internship",
    achievements: [
      "Engineered scalable Java-based applications using OOP and microservices.",
      "Executed manual/automated testing resulting in 40% reduction in defects."
    ]
  }
];

export const EDUCATION: EducationItem = {
  degree: "Bachelor of Technology – Computer Science & Engineering",
  institution: "Sree Rama Engineering College (JNTUA), Tirupati",
  year: "Graduated: May 2022"
};

export const CERTIFICATIONS: CertificationItem[] = [
  { name: "Meta Ads Digital Marketing", provider: "Learn Mize" },
  { name: "Google Ads for Beginners", provider: "Coursera" },
  { name: "HubSpot Email Marketing", provider: "HubSpot Academy" },
  { name: "Canva Design School", provider: "Udemy" },
  { name: "Mastering SEO Using AI", provider: "Udemy" },
  { name: "LinkedIn Marketing Strategy", provider: "LinkedIn Learning" },
  { name: "Java Full Stack Developer", provider: "KodNest" },
  { name: "SQL (Basic & Intermediate)", provider: "HackerRank" },
  { name: "Python Essentials", provider: "Great Learning" },
  { name: "Power BI", provider: "Infosys Springboard" }
];