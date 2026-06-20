import { Download, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#080d1a] via-[#0a1220] to-[#080d1a]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT: Content */}
          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-green-500/30 bg-green-500/10 text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for Opportunities
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 mb-4 leading-tight font-['Plus_Jakarta_Sans']">
              J S{' '}
              <span className="text-gradient">Sudharsan</span>
            </h1>

            {/* Title */}
            <p className="text-blue-400 font-semibold text-base sm:text-lg mb-4 tracking-wide">
              Technical Support Engineer&nbsp;|&nbsp;Application Support Engineer&nbsp;|&nbsp;Cloud &amp; Infrastructure Support
            </p>

            {/* Tagline */}
            <div className="mb-6 space-y-0.5">
              <p className="text-slate-300 text-lg sm:text-xl font-medium">Diagnosing Issues.</p>
              <p className="text-slate-300 text-lg sm:text-xl font-medium">Resolving Incidents.</p>
              <p className="text-slate-300 text-lg sm:text-xl font-medium">Improving Reliability.</p>
            </div>

            {/* Summary */}
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              Motivated BCA 2025 graduate with hands-on experience in Technical Support, Application Support,
              Cloud Fundamentals, SQL, Python, Networking, and Troubleshooting. Passionate about solving
              technical problems, supporting users, and building reliable technology solutions.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
              <a
                href="https://drive.google.com/file/d/1YVIuLHgnqYpmheZRqjDQhPjOzAMgAWGH/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Download size={16} />
                Download Resume
              </a>
              <a
                href="https://www.linkedin.com/in/sudharsanjs/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Sudharsan0310"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Github size={16} />
                GitHub
              </a>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2">
              <a
                href="mailto:jssudharsan7@gmail.com"
                className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors text-sm"
              >
                <Mail size={14} className="text-blue-500" />
                jssudharsan7@gmail.com
              </a>
              <a
                href="tel:+919080600642"
                className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors text-sm"
              >
                <Phone size={14} className="text-blue-500" />
                +91 9080600642
              </a>
              <span className="flex items-center gap-2 text-slate-400 text-sm">
                <MapPin size={14} className="text-blue-500" />
                Chennai, Tamil Nadu
              </span>
            </div>
          </div>

          {/* RIGHT: Photo */}
          <div className="order-1 lg:order-2 flex flex-col items-center gap-4">
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 blur-md opacity-25 scale-105" />
              {/* Blue accent border */}
              <div className="relative p-1 rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-blue-800 shadow-2xl shadow-blue-900/40">
                <div className="p-0.5 rounded-full bg-[#080d1a]">
                  <img
                    src="/images/Portfolio_My_Image.jpeg"
                    alt="J S Sudharsan - Technical Support Engineer"
                    className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Name card below photo */}
            <div className="glass-card px-6 py-3 text-center">
              <p className="font-bold text-slate-100 text-lg font-['Plus_Jakarta_Sans']">J S Sudharsan</p>
              <p className="text-blue-400 text-sm font-medium">Technical Support Engineer</p>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40 animate-bounce">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-blue-500" />
        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
      </div>
    </section>
  );
}
