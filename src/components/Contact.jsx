'use client';

import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Star,
  Quote,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import Reveal from './Reveal';

export default function Contact() {
  // Testimonial State
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Amit Sharma',
      role: 'Project Client',
      avatar: '/client-amit.jpg',
      content:
        'Shiva is an exceptional developer. He delivered our project on time with great quality. His technical skills and problem-solving ability are truly impressive.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Priya Verma',
      role: 'Startup Founder',
      avatar: '/client-amit.jpg',
      content:
        'Working with Shiva was an absolute pleasure. He transformed our complex ERP requirements into a fast, intuitive, and modern web application with ease.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Rajesh Kumar',
      role: 'Tech Lead',
      avatar: '/client-amit.jpg',
      content:
        "Shiva's mastery of the MERN stack and Next.js is phenomenal. Clean code, scalable architecture, and proactive communication throughout the delivery.",
      rating: 5,
    },
  ];

  const handlePrev = () => {
    setActiveTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveTestimonial((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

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

  const current = testimonials[activeTestimonial];

  return (
    <section
      id="contact"
      className="relative bg-white text-zinc-900 py-16 sm:py-20 lg:py-24 border-t border-slate-200/80 overflow-hidden"
    >
      {/* Ambient background soft glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-slate-100/60 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-[420px] h-[420px] bg-slate-100/50 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        
        {/* Main 2-Column Grid: Testimonials (Left) & Contact Me (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-8 xl:gap-10 items-stretch">
          
          {/* ============================================================== */}
          {/* LEFT CARD: WHAT CLIENTS SAY */}
          {/* ============================================================== */}
          <Reveal animation="zoom-in" duration={700} className="h-full">
            <div className="h-full rounded-[28px] sm:rounded-[32px] bg-white border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_35px_rgba(0,0,0,0.08)] p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300">
              
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 items-start">
                
                {/* Intro column */}
                <div className="sm:col-span-5 flex flex-col justify-between h-full text-left">
                  <div>
                    <div className="w-8 h-[2px] bg-zinc-900 rounded-full mb-3"></div>
                    <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-black text-black tracking-tight leading-tight">
                      What Clients Say
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal mt-2 max-w-[190px]">
                      Words from people I've worked with.
                    </p>
                  </div>

                  {/* Navigation Arrows at Bottom Left */}
                  <div className="flex items-center gap-2.5 mt-6 sm:mt-12">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-zinc-700 shadow-xs hover:border-black hover:bg-black hover:text-white transition-all duration-200 cursor-pointer active:scale-95"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-zinc-700 shadow-xs hover:border-black hover:bg-black hover:text-white transition-all duration-200 cursor-pointer active:scale-95"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right: Testimonial Bubble Card */}
                <div className="sm:col-span-7">
                  <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-[0_2px_15px_rgba(0,0,0,0.04)] p-5 sm:p-6 flex flex-col justify-between gap-5 min-h-[220px]">
                    
                    {/* Top: Large Quote Mark & Content */}
                    <div>
                      <Quote className="w-7 h-7 sm:w-8 sm:h-8 text-black fill-black leading-none mb-2 opacity-90" />
                      <p className="text-xs sm:text-[13px] text-zinc-700 leading-relaxed font-normal text-left">
                        {current.content}
                      </p>
                    </div>

                    {/* Bottom: Client Profile & 5 Stars */}
                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                      
                      {/* Avatar & Name */}
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 border border-slate-200 flex-shrink-0">
                          <img
                            src={current.avatar}
                            alt={current.name}
                            onError={(e) => {
                              e.currentTarget.src =
                                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80';
                            }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-left truncate">
                          <h4 className="text-xs sm:text-sm font-bold text-zinc-900 leading-tight truncate">
                            {current.name}
                          </h4>
                          <p className="text-[11px] text-zinc-500 font-medium truncate mt-0.5">
                            {current.role}
                          </p>
                        </div>
                      </div>

                      {/* Golden Stars */}
                      <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
                        {[...Array(current.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>

                    </div>

                  </div>
                </div>

              </div>

            </div>
          </Reveal>

          {/* ============================================================== */}
          {/* RIGHT CARD: CONTACT ME */}
          {/* ============================================================== */}
          <Reveal animation="zoom-in" delay={150} duration={700} className="h-full">
            <div className="h-full rounded-[28px] sm:rounded-[32px] bg-white border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_35px_rgba(0,0,0,0.08)] p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300">
              
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 items-center">
                
                {/* Left Info Column */}
                <div className="sm:col-span-5 flex flex-col items-start text-left gap-3.5">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight leading-tight">
                      Contact Me
                    </h2>
                    <h3 className="text-sm sm:text-base font-bold text-zinc-900 mt-2">
                      Let's work together
                    </h3>
                    <p className="text-xs text-zinc-600 leading-relaxed font-normal mt-1 max-w-[210px]">
                      Have a project in mind or just want to say hi? Feel free to reach out!
                    </p>
                  </div>

                  {/* Contact Info List */}
                  <div className="space-y-2.5 pt-2 text-xs text-zinc-800">
                    <a
                      href="mailto:sv575014@gmail.com"
                      className="flex items-center gap-2 hover:text-black transition-colors"
                    >
                      <Mail className="w-4 h-4 text-zinc-800 shrink-0" />
                      <span className="truncate font-medium">sv575014@gmail.com</span>
                    </a>
                    <a
                      href="tel:+918112580707"
                      className="flex items-center gap-2 hover:text-black transition-colors"
                    >
                      <Phone className="w-4 h-4 text-zinc-800 shrink-0" />
                      <span className="font-medium">+91 81125 80707</span>
                    </a>
                    <div className="flex items-center gap-2 text-zinc-700">
                      <MapPin className="w-4 h-4 text-zinc-800 shrink-0" />
                      <span className="font-medium">Lucknow, Uttar Pradesh</span>
                    </div>
                  </div>
                </div>

                {/* Right Form Column */}
                <div className="sm:col-span-7">
                  <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:gap-3">
                    
                    {/* Name */}
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      required
                      disabled={isSubmitting}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black/20 transition-all shadow-2xs disabled:opacity-60"
                    />

                    {/* Email */}
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      required
                      disabled={isSubmitting}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black/20 transition-all shadow-2xs disabled:opacity-60"
                    />

                    {/* Message */}
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message"
                      rows={3}
                      required
                      disabled={isSubmitting}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black/20 transition-all shadow-2xs resize-none disabled:opacity-60"
                    ></textarea>

                    {/* Feedback states */}
                    {errorMessage && (
                      <div className="text-[11px] text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-1 flex items-center gap-1.5 text-left">
                        <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                        <span className="truncate">{errorMessage}</span>
                      </div>
                    )}

                    {isSubmitted && (
                      <div className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1 flex items-center gap-1.5 text-left">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Message Sent Successfully to Shiva!</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-2.5 sm:py-3 rounded-full bg-black text-white text-xs sm:text-sm font-bold shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:bg-zinc-800 hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-1.5">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending...</span>
                        </span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                  </form>
                </div>

              </div>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}
