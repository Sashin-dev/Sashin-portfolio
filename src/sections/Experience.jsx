import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/constants';
import TiltCard from '../components/TiltCard';
import styles from './Experience.module.css';

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className={styles.experience} ref={containerRef} aria-label="Work experience section">
      <div className={`container ${styles.container}`}>
        <motion.div
          ref={ref}
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionNumber}>02.</span>
          <h2 className={styles.sectionTitle}>Experience</h2>
          <div className={styles.titleLine} />
        </motion.div>

        <div className={styles.timeline}>
          <div className={styles.timelineLine}>
            <motion.div className={styles.timelineProgress} style={{ height: lineHeight }} />
          </div>

          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
            >
              <div className={styles.timelineDot}>
                <Briefcase size={16} />
              </div>

              <TiltCard tiltAmount={5} scale={1.02} glareEnable={true}>
                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <span className={styles.company}>{exp.company}</span>
                    {exp.client && <span className={styles.client}>Client: {exp.client}</span>}
                  </div>

                  <div className={styles.meta}>
                    <span className={styles.metaItem}>
                      <Calendar size={14} />
                      {exp.period}
                    </span>
                    <span className={styles.metaItem}>
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                  </div>

                  <p className={styles.description}>{exp.description}</p>

                  <ul className={styles.highlights}>
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className={styles.highlightItem}>
                        <span className={styles.highlightArrow}>▹</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.techStack}>
                    {exp.tech.map((tech) => (
                      <span key={tech} className={styles.techTag}>{tech}</span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
