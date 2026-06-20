import { Award, CheckCircle, Clock, ExternalLink } from 'lucide-react';

const certifications = [
  {
    title: 'AWS Cloud Essentials',
    issuer: 'Amazon Web Services',
    year: '2026',
    status: 'Verified',
    color: 'from-orange-500/20 to-yellow-500/10',
    border: 'border-orange-500/20',
    iconBg: 'bg-orange-500/10',
    iconColor: 'text-orange-400',
  },
  {
    title: 'Networking Fundamentals',
    issuer: 'Simplilearn',
    year: null,
    status: 'Verified',
    color: 'from-blue-500/15 to-blue-600/5',
    border: 'border-blue-500/20',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-400',
  },
  {
    title: 'Python Programming',
    issuer: 'Udemy',
    year: '2025',
    status: 'Verified',
    color: 'from-green-500/15 to-emerald-500/5',
    border: 'border-green-500/20',
    iconBg: 'bg-green-500/10',
    iconColor: 'text-green-400',
  },
  {
    title: 'Microsoft 365 Fundamentals',
    issuer: 'Microsoft',
    year: null,
    status: 'Verified',
    color: 'from-blue-600/15 to-cyan-500/5',
    border: 'border-blue-400/20',
    iconBg: 'bg-blue-600/10',
    iconColor: 'text-blue-300',
  },
];

const upcoming = {
  title: 'Google IT Support Professional Certificate',
  issuer: 'Google / Coursera',
  status: 'In Progress',
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-[#0d1526]/40" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <p className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">Credentials</p>
          <h2 className="section-title">Certifications</h2>
          <div className="section-divider" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className={`card bg-gradient-to-br ${cert.color} border ${cert.border} flex flex-col gap-4`}
            >
              <div className={`w-10 h-10 rounded-xl ${cert.iconBg} flex items-center justify-center`}>
                <Award size={20} className={cert.iconColor} />
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-slate-100 text-sm leading-snug mb-1 font-['Plus_Jakarta_Sans']">
                  {cert.title}
                </h3>
                <p className="text-slate-400 text-xs">{cert.issuer}</p>
                {cert.year && (
                  <p className="text-slate-500 text-xs mt-0.5">{cert.year}</p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-2.5 py-1 rounded-full">
                  <CheckCircle size={11} />
                  {cert.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming */}
        <div className="card bg-gradient-to-r from-amber-500/10 to-orange-500/5 border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
            <Clock size={20} className="text-amber-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-100 text-base font-['Plus_Jakarta_Sans']">{upcoming.title}</h3>
            <p className="text-slate-400 text-sm">{upcoming.issuer}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            {upcoming.status}
          </span>
        </div>
      </div>
    </section>
  );
}
