import { FolderOpen, Briefcase, Cpu, MapPin, Zap } from 'lucide-react';

const stats = [
  { icon: FolderOpen, label: 'Projects Completed', value: '4+' },
  { icon: Briefcase, label: 'Internship Experience', value: '1' },
  { icon: Cpu, label: 'Technologies Learned', value: '15+' },
  { icon: MapPin, label: 'Open to Relocation', value: 'Yes' },
  { icon: Zap, label: 'Immediate Joiner', value: 'Yes' },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-[#0d1526]/40" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <p className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">Who I Am</p>
          <h2 className="section-title">About Me</h2>
          <div className="section-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Text */}
          <div>
            <div className="space-y-5 text-slate-300 text-base leading-relaxed">
              <p>
                I am a <span className="text-blue-400 font-semibold">BCA 2025 graduate</span> passionate about
                Technical Support, Application Support, Cloud Support, Infrastructure Operations, and Service Desk roles.
              </p>
              <p>
                Through internship experience and hands-on projects, I have developed skills in troubleshooting
                applications, resolving incidents, supporting users, database analysis, technical documentation,
                networking, and problem-solving.
              </p>
              <p>
                I enjoy identifying root causes, improving reliability, and helping users resolve technical
                challenges efficiently.
              </p>
              <p>
                My goal is to build a successful career in IT Support, Application Support, Cloud Support, and
                Infrastructure Operations while continuously learning new technologies and delivering excellent
                customer experiences.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="skill-tag">BCA Graduate 2025</span>
              <span className="skill-tag">Chennai, Tamil Nadu</span>
              <span className="skill-tag">Immediate Joiner</span>
              <span className="skill-tag">Open to Relocate</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {stats.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="card flex flex-col items-center text-center gap-3 col-span-1"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <Icon size={20} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-slate-100 font-['Plus_Jakarta_Sans']">{value}</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-snug">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
