'use client';

import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  Sparkles,
  Clock,
} from 'lucide-react';
import Reveal from './Reveal';

export default function Contact() {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setIsSubmitted(false), 6000);
      } else {
        throw new Error(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('Contact Form Submission Error:', err);
      setIsSubmitting(false);
      setErrorMessage(err.message || 'Failed to send message. Please try again.');
      setTimeout(() => setErrorMessage(''), 6000);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-white text-zinc-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Ambient background soft glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-slate-100/60 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-[420px] h-[420px] bg-slate-100/50 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        
        {/* Main 2-Column Grid: Contact Information (Left) & Send Message Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-stretch">
          
          {/* ============================================================== */}
          {/* LEFT CARD: CONTACT INFO & AVAILABILITY */}
          {/* ============================================================== */}
          <div className="lg:col-span-5 h-full">
            <Reveal animation="zoom-in" duration={700} className="h-full">
              <div className="h-full rounded-[28px] sm:rounded-[32px] bg-white border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_35px_rgba(0,0,0,0.08)] p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-6 transition-all duration-300">
                
                {/* Top: Header & Intro */}
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-zinc-800 mb-3 shadow-2xs">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Get In Touch</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-black tracking-tight leading-tight">
                    Let&apos;s Build Together
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal mt-2.5">
                    Looking for a MERN Stack Developer in Lucknow or a Full Stack JavaScript Developer for custom web application, e-commerce, ERP/CRM, or admin dashboard development? Feel free to reach out anytime.
                  </p>
                </div>

                {/* Middle: Contact Details Cards */}
                <div className="space-y-3">
                  {/* Email */}
                  <a
                    href="mailto:sv575014@gmail.com"
                    className="group flex items-center gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-slate-50/80 hover:bg-slate-100 border border-slate-200/80 transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-zinc-800 shadow-2xs group-hover:scale-105 transition-transform shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold">Email</p>
                      <p className="text-xs sm:text-sm font-bold text-zinc-900 group-hover:text-black truncate">
                        sv575014@gmail.com
                      </p>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+918112580707"
                    className="group flex items-center gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-slate-50/80 hover:bg-slate-100 border border-slate-200/80 transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-zinc-800 shadow-2xs group-hover:scale-105 transition-transform shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold">Call / WhatsApp</p>
                      <p className="text-xs sm:text-sm font-bold text-zinc-900 group-hover:text-black truncate">
                        +91 81125 80707
                      </p>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-zinc-800 shadow-2xs shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-bold">Location</p>
                      <p className="text-xs sm:text-sm font-bold text-zinc-900 truncate">
                        Lucknow, Uttar Pradesh, India
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom: Availability Status Pill */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                  <div className="inline-flex items-center gap-2 text-zinc-700 font-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Available for Freelance &amp; Hire</span>
                  </div>
                  <div className="hidden sm:inline-flex items-center gap-1 text-[11px] text-zinc-500">
                    <Clock className="w-3 h-3 text-zinc-400" />
                    <span>Fast Reply</span>
                  </div>
                </div>

              </div>
            </Reveal>
          </div>

          {/* ============================================================== */}
          {/* RIGHT CARD: SEND MESSAGE FORM */}
          {/* ============================================================== */}
          <div className="lg:col-span-7 h-full">
            <Reveal animation="zoom-in" delay={150} duration={700} className="h-full">
              <div className="h-full rounded-[28px] sm:rounded-[32px] bg-white border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_35px_rgba(0,0,0,0.08)] p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300">
                
                <div>
                  <div className="w-8 h-[2px] bg-zinc-900 rounded-full mb-3"></div>
                  <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-tight">
                    Send a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal mt-1.5">
                    Leave a message below with your project details and I&apos;ll get back to you within 24 hours.
                  </p>
                </div>

                {/* Form Elements */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 sm:gap-4 mt-6">
                  
                  {/* Row: Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5 text-left">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Rahul Sharma"
                        required
                        disabled={isSubmitting}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white px-4 py-3 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black/20 transition-all shadow-2xs disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5 text-left">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. rahul@example.com"
                        required
                        disabled={isSubmitting}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white px-4 py-3 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black/20 transition-all shadow-2xs disabled:opacity-60"
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="contact-message" className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1.5 text-left">
                      Message / Project Details *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, timeline, and requirements..."
                      rows={4}
                      required
                      disabled={isSubmitting}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white px-4 py-3 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black/20 transition-all shadow-2xs resize-none disabled:opacity-60"
                    ></textarea>
                  </div>

                  {/* Feedback states */}
                  {errorMessage && (
                    <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2 flex items-center gap-2 text-left">
                      <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {isSubmitted && (
                    <div className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2 flex items-center gap-2 text-left">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-medium">Message sent successfully! Shiva will get back to you shortly.</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 sm:py-3.5 rounded-full bg-black text-white text-xs sm:text-sm font-bold shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:bg-zinc-800 hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                </form>

              </div>
            </Reveal>
          </div>

        </div>

      </div>
    </section>
  );
}
