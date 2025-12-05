import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Send, Github, Linkedin, CheckCircle, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/constants';
import styles from './Contact.module.css';

// Web3Forms - Free form submission service (250 submissions/month)
// Key is stored securely in environment variables
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const Contact = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio Contact: ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({ type: 'success', message: 'Message sent successfully! I\'ll get back to you soon.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(result.message || 'Something went wrong');
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to send message. Please email me directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: Github, href: SOCIAL_LINKS.github, label: 'GitHub' },
    { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
  ];

  return (
    <section id="contact" className={styles.contact} ref={containerRef} aria-label="Contact section">
      <motion.div className={styles.bgDecor} style={{ y }} />

      <div className={`container ${styles.container}`}>
        <motion.div
          ref={ref}
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionNumber}>04.</span>
          <h2 className={styles.sectionTitle}>Get In Touch</h2>
          <div className={styles.titleLine} />
        </motion.div>

        <div className={styles.grid}>
          <motion.div
            className={styles.info}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className={styles.infoTitle}>Let's work together</h3>
            <p className={styles.infoText}>
              Open to discussing new opportunities, interesting projects, or just a friendly chat about technology.
            </p>

            <div className={styles.contactDetails}>
              <motion.a href={SOCIAL_LINKS.email} className={styles.contactItem} whileHover={{ x: 5 }}>
                <Mail className={styles.contactIcon} size={20} />
                <span>{PERSONAL_INFO.email}</span>
              </motion.a>
              <motion.div className={styles.contactItem} whileHover={{ x: 5 }}>
                <MapPin className={styles.contactIcon} size={20} />
                <span>{PERSONAL_INFO.location}</span>
              </motion.div>
            </div>

            <div className={styles.socialSection}>
              <p className={styles.socialLabel}>Connect with me</p>
              <div className={styles.socialLinks}>
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className={styles.socialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon size={22} />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className={styles.codeBlock}>
              <div className={styles.codeHeader}>
                <span className={styles.codeDot} style={{ background: '#ff5f56' }} />
                <span className={styles.codeDot} style={{ background: '#ffbd2e' }} />
                <span className={styles.codeDot} style={{ background: '#27ca40' }} />
              </div>
              <pre className={styles.codeContent}>
{`const contact = {
  status: "${PERSONAL_INFO.status}",
  response: "${PERSONAL_INFO.responseTime}",
  location: "${PERSONAL_INFO.location}"
};`}
              </pre>
            </div>
          </motion.div>

          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {status.message && (
              <div className={`${styles.statusMessage} ${styles[status.type]}`}>
                {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                {status.message}
              </div>
            )}

            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={styles.input}
                placeholder="Your name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={styles.input}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="Tell me about your project..."
                rows={5}
                required
              />
            </div>

            <motion.button
              type="submit"
              className={styles.submitBtn}
              disabled={isSubmitting}
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(0, 212, 170, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? 'Sending...' : <><Send size={18} /> Send Message</>}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
