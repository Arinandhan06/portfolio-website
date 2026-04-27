import React, { useEffect, useState } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { MagneticWrapper } from './MagneticWrapper';

const GithubIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>;
const LinkedinIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;

const NAMES = [
  "ARINANDHAN",     // English
  "アリナンダン",     // Japanese
  "अरिनन्धन",       // Hindi
  "아리난단",         // Korean
  "أريناندان",      // Arabic
  "Аринадхан",      // Russian
  "阿里南丹",         // Chinese
];

export const ScrollBeats: React.FC<{ setScrollProgress: (p: number) => void }> = ({ setScrollProgress }) => {
  const { scrollYProgress } = useScroll();
  const [nameIndex, setNameIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setNameIndex((prev) => (prev + 1) % NAMES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      setScrollProgress(latest);
    });
  }, [scrollYProgress, setScrollProgress]);

  return (
    <div className="scroll-beats-container">
      {/* 0-15%: Hero Arc */}
      <section className="beat-section center-content h-screen">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center"
        >
          <div className="h-24 flex items-center justify-center overflow-visible mb-4 w-full">
            <AnimatePresence mode="wait">
              <motion.h1
                key={nameIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-gradient glow-text text-center"
                style={{ fontSize: '3.5rem', lineHeight: 1 }}
              >
                {NAMES[nameIndex]}
              </motion.h1>
            </AnimatePresence>
          </div>
          <p className="subtitle mt-4">Computer & Communication Engineering @ Amrita</p>
          <p className="supporting-text mt-2">Aspiring Web Developer, AI/ML Enthusiast & IoT Innovator.</p>
        </motion.div>
      </section>

      {/* 15-40%: Skills Explode */}
      <section className="beat-section left-aligned h-150vh" id="skills">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: '-20% 0px -20% 0px' }}
          transition={{ duration: 0.8 }}
          className="content-box"
        >
          <h2 className="text-gradient">Experience & Education</h2>
          <div className="mt-8 space-y-6 text-left">
            <TiltCard className="project-item">
              <h3 className="glow-text">B.Tech in CCE</h3>
              <p>Amrita Vishwa Vidyapeetham • 2024 - 2028</p>
            </TiltCard>
            <TiltCard className="project-item">
              <h3 className="glow-text">IoT Engineer & Intern</h3>
              <p>Intel IoT Club • Jan 2025 - Present</p>
            </TiltCard>
            <TiltCard className="project-item">
              <h3 className="glow-text">Machine Learning Intern</h3>
              <p>Unified Mentor Private Limited • Dec 2025 - Feb 2026</p>
            </TiltCard>
          </div>
        </motion.div>
      </section>

      {/* 40-65%: Projects Arc */}
      <section className="beat-section right-aligned h-150vh" id="work">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: '-20% 0px -20% 0px' }}
          transition={{ duration: 0.8 }}
          className="content-box ml-auto text-right"
        >
          <h2 className="text-gradient">Projects & Skills</h2>
          <div className="mt-8 space-y-6 text-left">
            <TiltCard href="https://github.com/Arinandhan/bicycle_stand_locker_backend.git" className="project-item">
              <h3 className="glow-text">Smart Bicycle Locker</h3>
              <p>A comprehensive system integrating IoT sensors with a full-stack web application to provide secure, connected bicycle storage.</p>
            </TiltCard>
            <TiltCard href="https://github.com/Arinandhan/AIverse_hackathon.git" className="project-item">
              <h3 className="glow-text">Project Sentinel 🏆</h3>
              <p>A web development platform designed to guide and make people job-ready. <strong>Secured 3rd Place in Hackathon!</strong></p>
            </TiltCard>
            <TiltCard href="https://github.com/Arinandhan/Placental_maturity.git" className="project-item">
              <h3 className="glow-text">Placental Maturity</h3>
              <p>An advanced Machine Learning and AI project focusing on medical image analysis and maturity classification.</p>
            </TiltCard>
          </div>
          <div className="skills-grid mt-6 justify-end">
            <span className="skill-pill glow-text">Machine Learning</span>
            <span className="skill-pill glow-text">Jupyter Notebook</span>
            <span className="skill-pill glow-text">JavaScript</span>
            <span className="skill-pill glow-text">C & Python</span>
            <span className="skill-pill glow-text">Raspberry Pi</span>
            <span className="skill-pill glow-text">Microcontrollers</span>
            <span className="skill-pill glow-text">Web Development</span>
          </div>
        </motion.div>
      </section>

      {/* 65-85%: Philosophy / Inner Arc */}
      <section className="beat-section center-content h-screen" id="about">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ margin: '-20% 0px -20% 0px' }}
          transition={{ duration: 1 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="content-box text-left mx-auto">
            <h2 className="text-gradient text-3xl font-bold mb-4">About Me</h2>
            <h3 className="text-xl text-white font-medium mb-4 leading-relaxed font-body" style={{ letterSpacing: '-0.01em' }}>
              Aspiring Web Developer & AI/ML Enthusiast | IoT Club Member | Computer and Communication Engineering @ Amrita Coimbatore | 1 x hackathon 2nd runner up 🥉
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6 font-body" style={{ fontSize: '0.95rem' }}>
              I am a driven engineering student deeply passionate about bridging the gap between hardware and software. Through rigorous academics, active club participation, and competitive hackathons, I have cultivated a strong foundation in full-stack development, machine learning, and IoT architectures.
            </p>
            <div style={{ padding: '1.25rem', borderRadius: '16px', background: 'rgba(108, 59, 255, 0.1)', border: '1px solid rgba(108, 59, 255, 0.3)' }}>
              <div className="flex items-center gap-3 mb-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" style={{ animationDuration: '2s' }}></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-white font-semibold tracking-wide">Open for Opportunities</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                I am actively seeking internships and full-time hiring opportunities where I can contribute my skills in Web Development, ML, and IoT to build impactful products.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 85-100%: Reassembly + CTA */}
      <section className="beat-section center-content h-screen" id="contact">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: '-10% 0px -10% 0px' }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-gradient glow-text mb-8" style={{ fontSize: '4rem' }}>ARINANDHAN</h1>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-6 mt-8">
            <MagneticWrapper>
              <a href="https://github.com/Arinandhan" target="_blank" rel="noreferrer" className="flex items-center gap-2 glow-btn" style={{ textDecoration: 'none' }}>
                <GithubIcon />
                GitHub
              </a>
            </MagneticWrapper>
            <MagneticWrapper>
              <a href="https://linkedin.com/in/ari-nandhan-1b586b312" target="_blank" rel="noreferrer" className="flex items-center gap-2 glow-btn" style={{ textDecoration: 'none' }}>
                <LinkedinIcon />
                LinkedIn
              </a>
            </MagneticWrapper>
            <MagneticWrapper>
              <a href="mailto:arichandni2006@gmail.com" className="flex items-center gap-2 glow-btn" style={{ textDecoration: 'none' }}>
                <Mail size={18} />
                Email Me
              </a>
            </MagneticWrapper>
            <MagneticWrapper>
              <a href="tel:+917339534926" className="flex items-center gap-2 glow-btn" style={{ textDecoration: 'none' }}>
                <Phone size={18} />
                +91 7339534926
              </a>
            </MagneticWrapper>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
