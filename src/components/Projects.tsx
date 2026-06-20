import { Github, ExternalLink, Clock, CheckCircle } from 'lucide-react';

const projects = [
  {
    title: 'Full-Stack Blog Platform',
    tech: ['Python', 'Django', 'MySQL', 'Bootstrap'],
    github: 'https://github.com/Sudharsan0310/django-blog',
    status: 'Completed',
    description: [
      'Developed, deployed, and monitored a complete web application while configuring system environments, managing secure user authentication, troubleshooting software issues, and documenting application architecture.',
      'Diagnosed and resolved application bugs and database errors through root cause analysis and maintained reusable documentation.',
    ],
  },
  {
    title: 'Real-Time Chat Application',
    tech: ['Django Channels', 'WebSocket', 'Redis', 'SQL'],
    github: 'https://github.com/Sudharsan0310/django-realtime-chat',
    status: 'Completed',
    description: [
      'Built and monitored a real-time communication platform, investigated connectivity issues, analyzed logs, resolved performance bottlenecks, and documented recurring issues and solutions.',
    ],
  },
  {
    title: 'Simulated Tier 1 Troubleshooting Lab',
    tech: ['Windows 10 VM', 'Linux VM', 'Network Diagnostics'],
    github: null,
    status: 'Completed',
    description: [
      'Simulated 7+ real-world user support scenarios including Network Drops, Login Issues, Application Crashes, Slow Performance, DNS Problems, Connectivity Failures, and User Access Issues.',
    ],
    highlights: {
      skillsGained: ['Structured Troubleshooting', 'Root Cause Analysis', 'Issue Replication', 'Windows Diagnostics', 'Linux Diagnostics', 'Technical Documentation'],
      toolsUsed: ['Windows 10 VM', 'Linux VM', 'Ping', 'Traceroute', 'Network Diagnostic Tools'],
    },
  },
  {
    title: 'AWS Cloud Monitoring Project',
    tech: ['AWS EC2', 'AWS S3', 'AWS IAM', 'CloudWatch', 'Django'],
    github: null,
    status: 'In Progress',
    description: [
      'Deploying a Django application on AWS EC2 with S3 Integration, IAM Configuration, CloudWatch Monitoring, Logging, and Infrastructure Documentation.',
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-[#0d1526]/40" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <p className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">My Work</p>
          <h2 className="section-title">Projects</h2>
          <div className="section-divider" />
          <p className="section-subtitle">Showcasing My Best Work</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="card flex flex-col gap-4">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-slate-100 text-lg leading-snug font-['Plus_Jakarta_Sans']">
                      {project.title}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                      project.status === 'In Progress'
                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/25'
                        : 'bg-green-500/15 text-green-400 border border-green-500/25'
                    }`}
                  >
                    {project.status === 'In Progress' ? <Clock size={11} /> : <CheckCircle size={11} />}
                    {project.status}
                  </span>
                </div>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 hover:bg-blue-500/20 hover:border-blue-500/40 transition-all"
                    aria-label="GitHub"
                  >
                    <Github size={16} />
                  </a>
                )}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-blue-900/30 text-blue-300 border border-blue-800/40"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="space-y-2">
                {project.description.map((line, i) => (
                  <p key={i} className="text-slate-400 text-sm leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>

              {/* Highlights */}
              {project.highlights && (
                <div className="mt-2 grid grid-cols-2 gap-4 pt-4 border-t border-[#1e2d45]">
                  <div>
                    <p className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">Skills Gained</p>
                    <ul className="space-y-1">
                      {project.highlights.skillsGained.map((s) => (
                        <li key={s} className="text-xs text-slate-400 flex items-start gap-1.5">
                          <span className="text-blue-500 mt-0.5">•</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">Tools Used</p>
                    <ul className="space-y-1">
                      {project.highlights.toolsUsed.map((t) => (
                        <li key={t} className="text-xs text-slate-400 flex items-start gap-1.5">
                          <span className="text-blue-500 mt-0.5">•</span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
