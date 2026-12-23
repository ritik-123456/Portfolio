import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, Phone, Github, Linkedin, Code } from 'lucide-react';

import { styles } from '../styles';
import { profile } from '../constants';
import { EarthCanvas } from './canvas';
import { SectionWrapper } from '../hoc';
import { slideIn } from '../utils/motion';

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          to_email: profile.email,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          alert('Thank you! I will get back to you as soon as possible.');
          setForm({ name: '', email: '', message: '' });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert('Something went wrong. Please email me directly at ' + profile.email);
        }
      );
  };

  return (
    <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
      <motion.div
        variants={slideIn('left', 'tween', 0.2, 1)}
        className="flex-[0.8] bg-[#0c0a14] p-8 rounded-2xl border border-violet-400/20"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 text-xs text-white-100 bg-tertiary border border-white/10 hover:border-emerald-400/40 px-3.5 py-2 rounded-lg transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-emerald-400" />
            {profile.email}
          </a>
          <a
            href={profile.phoneHref}
            className="inline-flex items-center gap-2 text-xs text-white-100 bg-tertiary border border-white/10 hover:border-emerald-400/40 px-3.5 py-2 rounded-lg transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            {profile.phone}
          </a>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-xs text-secondary">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" /> LinkedIn
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
          >
            <Github className="w-3.5 h-3.5" /> GitHub
          </a>
          <a
            href={profile.links.leetcode}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
          >
            <Code className="w-3.5 h-3.5" /> LeetCode
          </a>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-6"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              required
              className="bg-tertiary py-3.5 px-5 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-emerald-400/50 font-medium transition-colors"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email address?"
              required
              className="bg-tertiary py-3.5 px-5 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-emerald-400/50 font-medium transition-colors"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-3">Your Message</span>
            <textarea
              rows={5}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your role, project, or idea..."
              required
              className="bg-tertiary py-3.5 px-5 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-emerald-400/50 font-medium transition-colors"
            />
          </label>

          <button
            type="submit"
            className="sentry-btn-lime py-3 px-8 rounded-lg outline-none w-fit font-bold"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn('right', 'tween', 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, 'contact');
