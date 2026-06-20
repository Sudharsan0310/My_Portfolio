import { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle, AlertCircle, Zap } from 'lucide-react';
import emailjs from '@emailjs/browser';



const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'jssudharsan7@gmail.com',
    href: 'mailto:jssudharsan7@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9080600642',
    href: 'tel:+919080600642',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Chennai, Tamil Nadu, India',
    href: null,
  },
  {
    icon: Zap,
    label: 'Relocation',
    value: 'Open to Relocate Anywhere',
    href: null,
  },
];

type FormState = { name: string; email: string; subject: string; message: string };
type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.message) return;

  setStatus('sending');

  try {
    await emailjs.send(
      'service_fyi8vfo',
      'template_kacavlu',
      {
        user_name: form.name,
        user_email: form.email,
        subject: form.subject || 'Portfolio Contact Form',
        message: form.message,
      },
      'ADYgEBY6b8pNl5ajU'
    );

    setStatus('success');

    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

    setTimeout(() => {
      setStatus('idle');
    }, 4000);

  } catch (error) {
    console.error('EmailJS Error:', error);
    setStatus('error');
  }
};

  const inputClass =
    'w-full px-4 py-3 rounded-lg text-sm text-slate-100 placeholder-slate-500 bg-[#0d1526] border border-[#1e2d45] focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none transition-all duration-200';

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <p className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="section-title">Contact Me</h2>
          <div className="section-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* LEFT: Info */}
          <div>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              I'm actively looking for opportunities in Technical Support, Application Support, Cloud Support,
              and Infrastructure Operations. Feel free to reach out — I respond within 24 hours.
            </p>

            <div className="space-y-4 mb-8">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={17} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-0.5">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-slate-300 text-sm hover:text-blue-400 transition-colors font-medium"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-slate-300 text-sm font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Status badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Immediate Joiner
              </span>
              <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                <MapPin size={13} />
                Open to Relocate
              </span>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/sudharsanjs/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600/15 border border-blue-500/25 text-blue-400 text-sm font-medium hover:bg-blue-600/25 transition-all"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Sudharsan0310"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-700/30 border border-slate-600/30 text-slate-300 text-sm font-medium hover:bg-slate-700/50 transition-all"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href="mailto:jssudharsan7@gmail.com"
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium hover:bg-blue-500/20 transition-all"
              >
                <Mail size={16} />
                Email
              </a>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="card">
            <h3 className="font-bold text-slate-100 text-lg mb-6 font-['Plus_Jakarta_Sans']">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity / Collaboration"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or how I can help..."
                  required
                  rows={5}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full btn-primary justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
                  <CheckCircle size={16} />
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
