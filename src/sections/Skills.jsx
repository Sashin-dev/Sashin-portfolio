import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SKILL_CATEGORIES, TOOLS } from '../data/constants';
import TiltCard from '../components/TiltCard';
import styles from './Skills.module.css';

const Skills = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className={styles.skills} ref={containerRef} aria-label="Skills and expertise section">
      <motion.div className={styles.bgDecor} style={{ y }} />
      
      <div className={`container ${styles.container}`}>
        <motion.div
          ref={ref}
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionNumber}>03.</span>
          <h2 className={styles.sectionTitle}>Skills & Expertise</h2>
          <div className={styles.titleLine} />
        </motion.div>

        <div className={styles.grid}>
          {SKILL_CATEGORIES.map((category, categoryIndex) => (
            <TiltCard key={category.title} tiltAmount={6} scale={1.02}>
              <motion.div
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + categoryIndex * 0.1 }}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.cardIcon}>{category.icon}</span>
                  <h3 className={styles.cardTitle}>{category.title}</h3>
                </div>

                <div className={styles.skillsList}>
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className={styles.skillItem}>
                      <div className={styles.skillInfo}>
                        <span className={styles.skillName}>{skill.name}</span>
                        <span className={styles.skillLevel}>{skill.level}%</span>
                      </div>
                      <div className={styles.progressBar}>
                        <motion.div
                          className={styles.progressFill}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{ 
                            duration: 1, 
                            delay: 0.3 + categoryIndex * 0.1 + skillIndex * 0.1,
                            ease: [0.4, 0, 0.2, 1]
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>

        <motion.div
          className={styles.toolsSection}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className={styles.toolsTitle}>Tools & Technologies</h3>
          <div className={styles.toolsGrid}>
            {TOOLS.map((tool, index) => (
              <motion.span
                key={tool}
                className={styles.toolTag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.03 }}
                whileHover={{ scale: 1.05, y: -2 }}
                data-cursor="pointer"
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
