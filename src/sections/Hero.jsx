import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/constants';
import MagneticButton from '../components/MagneticButton';
import styles from './Hero.module.css';

// Text reveal animation variants
const letterAnimation = {
  hidden: { y: 100, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.6, 0.01, 0.05, 0.95],
      delay: i * 0.03,
    },
  }),
};

const fadeUpVariant = {
  hidden: { y: 60, opacity: 0 },
  visible: (delay) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.6, 0.01, 0.05, 0.95],
      delay: delay,
    },
  }),
};

const AnimatedText = ({ text, startDelay = 0 }) => {
  const letters = text.split('');
  
  return (
    <span className={styles.animatedText}>
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          custom={index + (startDelay * 20)}
          variants={letterAnimation}
          initial="hidden"
          animate="visible"
          style={{ display: 'inline-block' }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </span>
  );
};

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  const socialLinks = [
    { icon: Github, href: SOCIAL_LINKS.github, label: 'GitHub' },
    { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: SOCIAL_LINKS.email, label: 'Email' },
  ];

  return (
    <section id="hero" className={styles.hero} ref={ref} aria-label="Hero section">
      {/* Animated background elements */}
      <div className={styles.bgElements}>
        <motion.div 
          className={styles.gradientOrb1}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ 
            opacity: { duration: 1, delay: 0.5 },
            scale: { duration: 1, delay: 0.5 },
            x: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
            y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
          }}
        />
        <motion.div 
          className={styles.gradientOrb2}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            x: [0, -20, 0],
            y: [0, 30, 0],
          }}
          transition={{ 
            opacity: { duration: 1, delay: 0.7 },
            scale: { duration: 1, delay: 0.7 },
            x: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.7 },
            y: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.7 },
          }}
        />
      </div>

      {/* Grid pattern with fade in */}
      <motion.div 
        className={styles.gridPattern}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.3 }}
      />

      <motion.div className={styles.content} style={{ y, opacity, scale }}>
        {/* Greeting */}
        <motion.div
          className={styles.greeting}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.span 
            className={styles.wave}
            animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
            transition={{ duration: 2.5, delay: 1, repeat: Infinity, repeatDelay: 3 }}
          >
            👋
          </motion.span>
          <span className={styles.greetingText}>Hello, I'm</span>
        </motion.div>

        {/* Animated Name */}
        <h1 className={styles.name}>
          <span className={styles.nameRow}>
            <span className={styles.firstName}>
              <AnimatedText text={PERSONAL_INFO.firstName} startDelay={0.5} />
            </span>
          </span>
          <span className={styles.nameRow}>
            <span className={styles.lastName}>
              <AnimatedText text={PERSONAL_INFO.lastName} startDelay={0.8} />
            </span>
          </span>
        </h1>

        {/* Title with typewriter-like effect */}
        <motion.div
          className={styles.titleWrapper}
          custom={1.2}
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
        >
          <motion.span 
            className={styles.titlePrefix}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            {'<'}
          </motion.span>
          <motion.span 
            className={styles.title}
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            {PERSONAL_INFO.title}
          </motion.span>
          <motion.span 
            className={styles.titleSuffix}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            {' />'}
          </motion.span>
          <motion.span 
            className={styles.cursor}
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            |
          </motion.span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className={styles.tagline}
          custom={1.8}
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
        >
          <span className={styles.highlight}>{PERSONAL_INFO.yearsExperience} years</span> crafting enterprise solutions.
          <br />
          {PERSONAL_INFO.tagline}
        </motion.p>

        {/* CTA Buttons with Magnetic Effect */}
        <motion.div
          className={styles.cta}
          custom={2.1}
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
        >
          <MagneticButton strength={0.3}>
            <motion.a
              href="#contact"
              className={styles.primaryBtn}
              data-cursor="pointer"
              data-cursor-text="Click"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 212, 170, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Let's Connect</span>
            </motion.a>
          </MagneticButton>
          
          <MagneticButton strength={0.3}>
            <motion.a
              href="#experience"
              className={styles.secondaryBtn}
              data-cursor="pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>View Experience</span>
            </motion.a>
          </MagneticButton>
        </motion.div>

        {/* Social Links with Magnetic Effect */}
        <motion.div
          className={styles.socialLinks}
          custom={2.4}
          variants={fadeUpVariant}
          initial="hidden"
          animate="visible"
        >
          {socialLinks.map((social, index) => (
            <MagneticButton key={social.label} strength={0.5}>
              <motion.a
                href={social.href}
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                data-cursor="pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 + index * 0.1 }}
                whileHover={{ y: -3, color: 'var(--accent-primary)' }}
              >
                <social.icon size={22} />
              </motion.a>
            </MagneticButton>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator with Magnetic Effect */}
      <MagneticButton strength={0.4}>
        <motion.a
          href="#about"
          className={styles.scrollIndicator}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3 }}
          whileHover={{ scale: 1.1 }}
          aria-label="Scroll to about section"
          data-cursor="pointer"
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown size={28} />
          </motion.div>
        </motion.a>
      </MagneticButton>
    </section>
  );
};

export default Hero;
