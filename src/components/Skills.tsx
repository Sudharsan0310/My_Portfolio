import { Shield, Monitor, Cloud, Network, Code2, Wrench, FileText, Users } from 'lucide-react';

const skillCategories = [
  {
    icon: Shield,
    title: 'Technical Support',
    skills: ['Incident Management', 'Ticket Handling', 'User Support', 'Technical Troubleshooting', 'Root Cause Analysis', 'Issue Escalation', 'SLA Awareness'],
  },
  {
    icon: Monitor,
    title: 'Application Support',
    skills: ['Application Troubleshooting', 'Log Analysis', 'Bug Investigation', 'Release Validation', 'Application Monitoring', 'Technical Documentation'],
  },
  {
    icon: Cloud,
    title: 'Cloud & Infrastructure',
    skills: ['AWS EC2', 'AWS S3', 'AWS IAM', 'AWS CloudWatch', 'Linux Fundamentals', 'Windows OS'],
  },
  {
    icon: Network,
    title: 'Networking',
    skills: ['TCP/IP', 'DNS', 'DHCP', 'LAN/WAN', 'Network Troubleshooting', 'Connectivity Analysis'],
  },
  {
    icon: Code2,
    title: 'Programming & Database',
    skills: ['Python', 'Django', 'MySQL', 'SQL', 'REST APIs'],
  },
  {
    icon: Wrench,
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Microsoft Office 365', 'Microsoft Teams', 'Remote Desktop'],
  },
  {
    icon: FileText,
    title: 'Documentation',
    skills: ['Knowledge Base Creation', 'Technical Reports', 'User Guides', 'Runbooks', 'Troubleshooting Documentation'],
  },
  {
    icon: Users,
    title: 'Soft Skills',
    skills: ['Communication', 'Customer Service', 'Problem Solving', 'Team Collaboration', 'Ownership', 'Adaptability', 'Quick Learning'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <p className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">What I Know</p>
          <h2 className="section-title">Technical Skills</h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            A combination of technical troubleshooting, cloud fundamentals, networking knowledge, application support
            expertise, scripting skills, documentation abilities, and customer-focused problem solving.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {skillCategories.map(({ icon: Icon, title, skills }) => (
            <div key={title} className="card group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                  <Icon size={18} className="text-blue-400" />
                </div>
                <h3 className="font-semibold text-slate-100 text-sm leading-tight">{title}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span key={skill} className="skill-tag text-xs px-2.5 py-1">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
