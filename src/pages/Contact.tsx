import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('https://formspree.io/f/xnjoedgn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen pt-32 flex flex-col relative overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto w-full px-6 md:px-12 flex-1 pb-24">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-accent hover:text-fg transition-colors mb-12">
          <ArrowLeft size={16} /> BACK TO TERMINAL
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-8xl font-sans mb-4 text-stroke"
        >
          INITIATE
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-8xl font-sans mb-12 text-accent"
        >
          CONNECTION
        </motion.h1>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            /* ── Success state ─────────────────────────────────── */
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col items-center justify-center gap-6 font-mono bg-surface/30 p-12 md:p-20 border border-accent/40 backdrop-blur-sm text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
              >
                <CheckCircle size={56} className="text-accent" strokeWidth={1.5} />
              </motion.div>
              <div>
                <p className="text-accent text-xl md:text-2xl font-sans mb-2">PAYLOAD_DELIVERED</p>
                <p className="text-muted text-sm md:text-base">
                  Message received. I'll get back to you shortly.
                </p>
              </div>
              <button
                onClick={() => setStatus('idle')}
                className="font-mono text-sm border border-surface px-6 py-3 hover:border-accent hover:text-accent transition-colors mt-2"
              >
                SEND_ANOTHER
              </button>
            </motion.div>
          ) : (
            /* ── Form state ────────────────────────────────────── */
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-8 font-mono bg-surface/30 p-6 md:p-12 border border-surface backdrop-blur-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-accent text-sm tracking-widest">_NAME</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="bg-bg border border-surface-hover p-4 text-fg focus:border-accent outline-none transition-colors disabled:opacity-50"
                    placeholder="John Doe"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-accent text-sm tracking-widest">_EMAIL</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="bg-bg border border-surface-hover p-4 text-fg focus:border-accent outline-none transition-colors disabled:opacity-50"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-accent text-sm tracking-widest">_MESSAGE</label>
                <textarea
                  name="message"
                  id="message"
                  rows={6}
                  required
                  value={form.message}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                  className="bg-bg border border-surface-hover p-4 text-fg focus:border-accent outline-none transition-colors resize-none disabled:opacity-50"
                  placeholder="Enter your payload here..."
                />
              </div>

              {/* Error banner */}
              <AnimatePresence>
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 text-red-400 font-mono text-sm border border-red-400/30 bg-red-400/5 px-4 py-3"
                  >
                    <AlertCircle size={16} />
                    Transmission failed. Please try again.
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group bg-accent text-bg font-sans text-xl py-4 flex items-center justify-center gap-4 hover:bg-fg transition-colors mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    TRANSMITTING...
                  </>
                ) : (
                  <>
                    SEND_PAYLOAD
                    <Send size={20} className="group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-1/4 right-10 w-96 h-96 border border-surface rounded-full opacity-20 animate-spin-slow pointer-events-none" style={{ animationDuration: '40s' }}></div>
      <div className="absolute bottom-10 left-10 text-[15vw] font-sans text-surface opacity-30 pointer-events-none leading-none select-none">
        CONTACT
      </div>
    </div>
  );
}
