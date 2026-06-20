import { Briefcase, Calendar, Building2, CheckCircle } from 'lucide-react';

const responsibilities = [
  'Assisted in developing and supporting Python/Django applications.',
  'Troubleshot technical issues and application defects.',
  'Validated application data using MySQL.',
  'Optimized database queries.',
  'Maintained technical documentation.',
  'Collaborated with team members to resolve issues efficiently.',
];

const skillsUsed = ['Python', 'Django', 'MySQL', 'SQL', 'Troubleshooting', 'Documentation'];

export default function Internship() {
  return (
    <section id="internship" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <p className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">Real Experience</p>
          <h2 className="section-title">Internship Experience</h2>
          <div className="section-divider" />
        </div>

        <div className="max-w-4xl">
          <div className="card relative overflow-hidden">
            {/* Accent line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-blue-700 rounded-l-xl" />

            <div className="pl-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Briefcase size={18} className="text-blue-400" />
                    <h3 className="text-xl font-bold text-slate-100 font-['Plus_Jakarta_Sans']">
                      Python Project Intern
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 size={15} className="text-slate-500" />
                    <p className="text-blue-400 font-semibold text-sm">
                      Upskill Campus – UniConverge Technologies Pvt. Ltd.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={15} className="text-slate-500" />
                    <p className="text-slate-400 text-sm">Nov 2025 – Feb 2026</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 self-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  Completed
                </span>
              </div>

              {/* Divider */}
              <div className="border-t border-[#1e2d45] mb-6" />

              <div className="grid md:grid-cols-2 gap-8">
                {/* Responsibilities */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-4">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-3">
                    {responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2.5">
                        <CheckCircle size={15} className="text-blue-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-400 text-sm leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Used */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-4">
                    Skills Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillsUsed.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 p-4 rounded-lg bg-blue-500/5 border border-blue-500/15">
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Gained practical experience in application development and support, working in a
                      collaborative team environment and applying industry-standard practices for troubleshooting
                      and documentation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
