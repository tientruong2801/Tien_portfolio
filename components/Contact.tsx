'use client';

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!formRef.current) return;

    emailjs
      .sendForm(
        'service_a1f0hdr',
        'template_r9wq36x',
        formRef.current,
        'ZI9W2x31v3rHZdXrx'
      )
      .then(() => {
        alert(
          'Cảm ơn bạn! Tien Truong đã nhận được tin nhắn và sẽ phản hồi sớm.'
        );
        formRef.current?.reset();
      })
      .catch((error) => {
        console.error('EmailJS Error:', error);
        alert('Có lỗi xảy ra, bạn vui lòng thử lại sau nhé!');
      })
      .finally(() => setLoading(false));
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24">
      {/* Heading */}
      <div className="text-center mb-16">
        <div className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wide">
          <i className="fa-solid fa-comment-dots mr-1"></i> GET IN TOUCH
        </div>

        <h2 className="text-4xl font-bold mb-4 text-slate-900">
          Let's Work Together
        </h2>

        <p className="text-slate-500 max-w-2xl mx-auto">
          Open to internship Data Engineering, Data Analyst roles. Let&apos;s
          connect.
        </p>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch">
        {/* LEFT - 40% */}
        <div className="md:col-span-2 bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8 md:p-10">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Contact Information
          </h3>

          <p className="text-slate-500 text-sm leading-7 mb-10">
            Currently studying at HCMUT and actively looking for internships
            or junior positions in the data engineering space.
          </p>

          <div className="space-y-7">
            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                <i className="fa-solid fa-envelope"></i>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">
                  Email
                </p>
                <p className="text-slate-700 font-medium">
                  tiensan1041@gmail.com
                </p>
              </div>
            </div>

            {/* Github */}
            <a
              href="https://github.com/tientruong2801"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 group"
            >
              <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 transition group-hover:bg-blue-100">
                <i className="fa-solid fa-code"></i>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">
                  GitHub
                </p>
                <p className="text-slate-700 font-medium transition group-hover:text-blue-600">
                  github.com/tientruong2801
                </p>
              </div>
            </a>

            {/* Linkedin */}
            <a
              href="https://www.linkedin.com/in/tientruong2801/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 group"
            >
              <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 transition group-hover:bg-blue-100">
                <i className="fa-brands fa-linkedin-in"></i>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">
                  LinkedIn
                </p>
                <p className="text-slate-700 font-medium transition group-hover:text-blue-600">
                  linkedin.com/in/tientruong2801
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-red-50 text-red-500 rounded-full flex items-center justify-center shrink-0">
                <i className="fa-solid fa-location-dot"></i>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">
                  Location
                </p>
                <p className="text-slate-700 font-medium">
                  Ho Chi Minh City, Vietnam
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT - 60% */}
        <div className="md:col-span-3 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm p-8 md:p-10">
          <h3 className="text-2xl font-bold mb-2 text-slate-900">
            Send a Message
          </h3>

          <p className="text-slate-500 text-sm mb-8">
            I typically respond within 24 hours.
          </p>

          <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Your Name
              </label>

              <input
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>

              <input
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Message
              </label>

              <textarea
                name="message"
                rows={6}
                required
                placeholder="Hi Tien, I'd like to discuss a Data Engineering internship opportunity..."
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white font-bold rounded-xl px-4 py-3.5 hover:bg-blue-700 transition flex justify-center items-center gap-2 shadow-md shadow-blue-100 disabled:bg-slate-400"
            >
              {loading ? (
                <i className="fa-solid fa-spinner animate-spin"></i>
              ) : (
                <i className="fa-regular fa-paper-plane"></i>
              )}

              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}