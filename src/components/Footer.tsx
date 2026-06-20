import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative border-t border-[#1e2d45] bg-[#080d1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-xs">
                JS
              </div>
              <span className="font-bold text-slate-100 font-['Plus_Jakarta_Sans']">J S Sudharsan</span>
            </div>
            <p className="text-slate-500 text-xs">
              Technical Support Engineer&nbsp;|&nbsp;Application Support Engineer&nbsp;|&nbsp;Cloud &amp; Infrastructure Support
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/sudharsanjs/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#0d1526] border border-[#1e2d45] flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://github.com/Sudharsan0310"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#0d1526] border border-[#1e2d45] flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-all"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href="mailto:jssudharsan7@gmail.com"
              className="w-9 h-9 rounded-lg bg-[#0d1526] border border-[#1e2d45] flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-all"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="border-t border-[#1e2d45] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-500 text-xs">
            Made with ❤️ by <span className="text-slate-400 font-medium">J S Sudharsan</span>
          </p>
          <p className="text-slate-600 text-xs">
            &copy; {currentYear} All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
