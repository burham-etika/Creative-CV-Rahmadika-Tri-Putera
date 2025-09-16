
import React from 'react';
import type { FC, ReactNode } from 'react';

// --- TYPE DEFINITIONS ---
interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  github: string;
}

interface Project {
  title: string;
  description: string;
  company: string;
}

interface WorkExperience {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

interface SkillCategory {
  title: string;
  skills: string[];
}

interface Education {
    degree: string;
    university: string;
}

interface CVData {
  name: string;
  tagline: string;
  profilePictureUrl: string;
  about: string;
  contact: ContactInfo;
  projects: Project[];
  experience: WorkExperience[];
  skills: SkillCategory[];
  education: Education;
}


// --- CV DATA ---
const cvData: CVData = {
  name: "RAHMADIKA TRI PUTERA",
  tagline: "Quality Assurance professional with a passion for AI and workflow automation.",
  profilePictureUrl: "https://picsum.photos/seed/rahmaputera/400/400",
  about: "As a Quality Assurance professional, I have experience in manual & automation testing, debugging, and IT support. I am skilled in data validation, business process testing, and have a foundation in web development (PHP, SQL). I am enthusiastic about AI and automation, always looking for ways to apply the right tools to optimize workflows and improve software quality. Analytical thinking, problem-solving, and team collaboration are key strengths that I bring to any project.",
  contact: {
    email: "rahmadika.putera@gmail.com",
    phone: "(+62) 812-1953-0902",
    address: "Jl. Bintaro Permai 2 No.41",
    linkedin: "https://www.linkedin.com/in/rahmaputera",
    github: "https://github.com/rahmaputera"
  },
  projects: [
    {
      title: "UMB/USSD Automation for Competitive Intelligence",
      description: "Designed and managed end-to-end UMB/USSD automation on the SIGOS platform for competitive intelligence, performing three daily data collection runs. I was also responsible for ensuring data accuracy by troubleshooting automation failures, implementing script enhancements, and performing manual validation.",
      company: "Astra Graphia Information Technology"
    },
    {
      title: "Data Migration & Functional Testing",
      description: "Validated the integrity of migrated data and performed rigorous functional testing to ensure the new system was ready for implementation. This project also involved testing complex business logic and inter-warehouse inventory transfer workflows.",
      company: "Kasana Tekindo Gemilang"
    },
    {
      title: "Web Application Maintenance",
      description: "Debugged and maintained existing web-based applications to improve performance and user experience. Collaborated closely with the team to determine website content requirements.",
      company: "Novel Pharm Laboratories"
    }
  ],
  experience: [
    {
      role: "IT Support System & QA Staff",
      company: "Kasana Tekindo Gemilang",
      period: "October 2024 – Present",
      responsibilities: [
        "Test complex business logic and inter-warehouse inventory transfer workflows.",
        "Deliver comprehensive IT support for 50+ users, resolving daily hardware, software, and network connectivity issues."
      ]
    },
    {
      role: "Quality Assurance Automation",
      company: "Astra Graphia Information Technology",
      period: "February 2023 – February 2024",
      responsibilities: [
        "Designed and managed end-to-end UMB/USSD automation on the SIGOS platform for competitive intelligence.",
        "Transformed raw UMB data into actionable reports for the analytics team using Excel Pivot Tables."
      ]
    },
    {
      role: "Software Developer",
      company: "Novel Pharm Laboratories",
      period: "November 2022 – February 2023",
      responsibilities: [
        "Debugged and maintained existing web-based applications to improve performance."
      ]
    }
  ],
  skills: [
    {
      title: "Quality Assurance & Testing",
      skills: ["Manual & Automation Testing", "Test Planning & Execution", "Functional & Regression Testing", "Data Migration Validation", "Bug Tracking & Reporting"]
    },
    {
      title: "AI & Automation",
      skills: ["AI-assisted Testing & Documentation", "Prompt Engineering", "Workflow Automation (n8n, RPA)"]
    },
    {
      title: "Software Development",
      skills: ["PHP & MySQL", "USSD/UMB Automation (SIGOS)", "Debugging & Optimization", "Excel (Pivot Tables)"]
    },
     {
      title: "IT Support",
      skills: ["Hardware, Software & Network Troubleshooting", "End-User Support (50+ users)"]
    },
    {
      title: "Core Strengths",
      skills: ["Analytical Thinking", "Problem Solving", "Cross-Functional Collaboration", "Adaptability", "Continuous Learning"]
    }
  ],
  education: {
      degree: "Bachelor of Informatics Engineering",
      university: "Pamulang University"
  }
};


// --- ICON COMPONENTS ---
const iconProps = { className: "w-5 h-5 text-slate-500" };

const MailIcon: FC = () => (
  <svg {...iconProps} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
);
const PhoneIcon: FC = () => (
    <svg {...iconProps} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z" />
    </svg>
);
const MapPinIcon: FC = () => (
    <svg {...iconProps} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
);
const LinkedInIcon: FC = () => (
    <svg {...iconProps} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
        <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
    </svg>
);
const GitHubIcon: FC = () => (
    <svg {...iconProps} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512" fill="currentColor">
        <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3.3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.3zM256 0C114.6 0 0 114.6 0 256c0 113.3 73.3 209.1 175.1 242.9 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-28.1 2.6-57.5 0 0 21.1-7.4 69.2 25.8 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c48.1-33.2 69.2-25.8 69.2-25.8 13.7 29.4 5.2 50.9 2.6 57.5 16 17.6 23.6 31.4 23.6 58.9 0 96.5-58.6 104.2-114.6 110.2 9.3 7.9 17.6 23.6 17.6 47.4 0 34.2-.3 61.5-.3 70 0 6.5 4.6 14.4 17.6 12.1C422.7 465.1 496 369.3 496 256 496 114.6 381.4 0 256 0z" />
    </svg>
);

const UserIcon: FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-sky-600">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
);


// --- REUSABLE UI COMPONENTS ---
interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card: FC<CardProps> = ({ children, className }) => (
  <div className={`bg-white p-6 rounded-2xl shadow-md ${className}`}>
    {children}
  </div>
);

interface SectionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

const Section: FC<SectionProps> = ({ title, icon, children }) => (
    <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
            {icon}
            {title}
        </h2>
        {children}
    </section>
);


// --- MAIN APP COMPONENT ---
const App: FC = () => {
  return (
    <div className="font-sans antialiased text-slate-700">
      <div className="container mx-auto max-w-6xl py-8 px-4 sm:px-6 lg:px-8">

        {/* --- Header / Hero Section --- */}
        <header className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <img 
                src={cvData.profilePictureUrl} 
                alt={cvData.name} 
                className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">{cvData.name}</h1>
                <p className="mt-2 text-xl text-sky-600 font-medium">{cvData.tagline}</p>
                
                <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm">
                    <a href={`mailto:${cvData.contact.email}`} className="flex items-center gap-2 hover:text-sky-600 transition-colors">
                        <MailIcon />
                        <span>{cvData.contact.email}</span>
                    </a>
                    <div className="flex items-center gap-2">
                        <PhoneIcon />
                        <span>{cvData.contact.phone}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <MapPinIcon />
                        <span>{cvData.contact.address}</span>
                    </div>
                </div>
                <div className="mt-3 flex justify-center md:justify-start gap-4">
                     <a href={cvData.contact.linkedin} target="https://www.linkedin.com/in/rahmadikaa/" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-600 transition-colors">
                        <LinkedInIcon />
                    </a>
                    <a href={cvData.contact.github} target="https://github.com/rahmadikaaa" rel="noopener noreferrer" className="text-slate-500 hover:text-sky-600 transition-colors">
                        <GitHubIcon />
                    </a>
                </div>
            </div>
        </header>

        {/* --- About Me Section --- */}
        <Card className="mb-12">
            <h2 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-3">
                <UserIcon />
                About Me
            </h2>
            <p className="leading-relaxed">{cvData.about}</p>
        </Card>

        {/* --- Main Content Grid --- */}
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* --- Left Column: Experience & Projects --- */}
            <div className="lg:col-span-2">
                
                {/* Work Experience */}
                <Section title="Work Experience" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-sky-600"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.07a2.25 2.25 0 01-2.25 2.25h-13.5a2.25 2.25 0 01-2.25-2.25v-4.07m18 0a2.25 2.25 0 00-2.25-2.25h-13.5a2.25 2.25 0 00-2.25 2.25m18 0v-4.07a2.25 2.25 0 00-2.25-2.25h-13.5a2.25 2.25 0 00-2.25 2.25v4.07m14.25 0a2.25 2.25 0 01-.223 1.002l-2.223 3.704a1.125 1.125 0 01-1.933 0L9.98 15.152a2.25 2.25 0 01-.223-1.002m10.5 0a2.25 2.25 0 00-2.25-2.25h-6a2.25 2.25 0 00-2.25 2.25m10.5 0" /></svg>}>
                    <div className="relative border-l-2 border-slate-200 pl-8 space-y-10">
                         {cvData.experience.map((job, index) => (
                            <div key={index} className="relative">
                                <div className="absolute -left-[38px] top-1 h-4 w-4 rounded-full bg-sky-500 border-4 border-white"></div>
                                <p className="text-xs text-slate-500 mb-1">{job.period}</p>
                                <h3 className="text-lg font-bold text-slate-800">{job.role}</h3>
                                <p className="text-md font-medium text-slate-600 mb-3">{job.company}</p>
                                <ul className="list-disc list-inside space-y-1 text-slate-600">
                                    {job.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* Project Portfolio */}
                <Section title="Project Portfolio" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-sky-600"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" /></svg>}>
                    <div className="space-y-6">
                        {cvData.projects.map((project, index) => (
                            <Card key={index}>
                                <h3 className="text-lg font-bold text-slate-800">{project.title}</h3>
                                <p className="text-sm font-medium text-slate-500 mb-2">{project.company}</p>
                                <p className="text-slate-600">{project.description}</p>
                            </Card>
                        ))}
                    </div>
                </Section>
            </div>
            
            {/* --- Right Column: Skills & Education --- */}
            <div>
                 {/* Skills */}
                <Section title="Skills" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-sky-600"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>}>
                    <div className="space-y-6">
                        {cvData.skills.map((category, index) => (
                             <Card key={index}>
                                <h3 className="text-md font-bold text-slate-800 mb-3">{category.title}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, i) => (
                                        <span key={i} className="bg-sky-100 text-sky-800 text-xs font-medium px-3 py-1 rounded-full">{skill}</span>
                                    ))}
                                </div>
                            </Card>
                        ))}
                    </div>
                </Section>
                
                {/* Education */}
                <Section title="Education" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-sky-600"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20M1 12v-2.5l4-2.222m-4 6.722L5 15" /></svg>}>
                     <Card>
                        <h3 className="text-lg font-bold text-slate-800">{cvData.education.degree}</h3>
                        <p className="text-md text-slate-600">{cvData.education.university}</p>
                    </Card>
                </Section>
            </div>

        </main>
      </div>
    </div>
  );
};

export default App;
