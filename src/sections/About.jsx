import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Rocket, Building, Award, Trophy, Download } from 'lucide-react';
import { PERSONAL_INFO, ABOUT, STATS, AWARDS, DOMAINS, EDUCATION } from '../data/constants';
import TiltCard from '../components/TiltCard';
import MagneticButton from '../components/MagneticButton';
import styles from './About.module.css';

const iconMap = { Code2, Rocket, Building, Award };

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className={styles.about} ref={containerRef} aria-label="About section">
      <div className={styles.parallaxBg}>
        <motion.div className={styles.floatingShape1} style={{ y }} />
        <motion.div className={styles.floatingShape2} style={{ y: useTransform(y, v => v * -0.5) }} />
      </div>

      <div className={`container ${styles.container}`}>
        <motion.div
          ref={ref}
          className={styles.content}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.sectionNumber}>01.</span>
            <h2 className={styles.sectionTitle}>About Me</h2>
            <div className={styles.titleLine} />
          </motion.div>

          <div className={styles.grid}>
            <motion.div
              className={styles.textContent}
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className={styles.intro}>
                <span className={styles.highlight}>{PERSONAL_INFO.title}</span> at {PERSONAL_INFO.company} — {ABOUT.intro}
              </p>
              
              <p className={styles.description}>{ABOUT.description}</p>

              <div className={styles.funFacts}>
                <h3 className={styles.funFactsTitle}>Highlights</h3>
                <ul className={styles.factsList}>
                  {ABOUT.highlights.map((fact, i) => (
                    <li key={i}>{fact}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.domains}>
                <span className={styles.domainsLabel}>Domains:</span>
                {DOMAINS.map((domain) => (
                  <span key={domain} className={styles.domainTag}>{domain}</span>
                ))}
              </div>

              {/* Download Resume Button */}
              <motion.div
                className={styles.resumeDownload}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <MagneticButton strength={0.3}>
                  <a 
                    href="/Sashin_Agrawal_Resume.pdf" 
                    download="Sashin_Agrawal_Resume.pdf"
                    className={styles.downloadBtn}
                    data-cursor="pointer"
                  >
                    <Download size={18} />
                    Download Resume
                  </a>
                </MagneticButton>
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.imageWrapper}
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Profile Photo with Tilt Effect */}
              <TiltCard className={styles.imageContainer} tiltAmount={8} scale={1.02}>
                <div className={styles.imagePlaceholder}>
                  <img 
                    src="/images/profile.jpg" 
                    alt={`${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName}`}
                    className={styles.profileImage}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <span className={styles.avatarFallback} style={{ display: 'none' }}>👨‍💻</span>
                </div>
                <div className={styles.imageDecor} />
              </TiltCard>
              
              <div className={styles.codeSnippet}>
                <div className={styles.codeHeader}>
                  <span className={styles.codeDot} style={{ background: '#ff5f56' }} />
                  <span className={styles.codeDot} style={{ background: '#ffbd2e' }} />
                  <span className={styles.codeDot} style={{ background: '#27ca40' }} />
                </div>
                <pre className={styles.codeContent}>
{`const developer = {
  name: "${PERSONAL_INFO.firstName}",
  exp: "${PERSONAL_INFO.yearsExperience} years",
  focus: "Microservices",
  genAI: true
};`}
                </pre>
              </div>

              <div className={styles.educationBadge}>
                <span className={styles.eduDegree}>{EDUCATION.degree}</span>
                <span className={styles.eduInstitution}>{EDUCATION.institution}</span>
                <span className={styles.eduYear}>{EDUCATION.period} • {EDUCATION.percentage}</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            className={styles.awardsSection}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className={styles.awardsTitle}>
              <Trophy size={20} /> Recognition & Awards
            </h3>
            <div className={styles.awardsGrid}>
              {AWARDS.map((award, index) => (
                <TiltCard key={index} tiltAmount={5} scale={1.03}>
                  <motion.div
                    className={styles.awardItem}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  >
                    <Award size={18} className={styles.awardIcon} />
                    <div>
                      <span className={styles.awardName}>{award.title}</span>
                      <span className={styles.awardMeta}>{award.issuer} • {award.year}</span>
                    </div>
                  </motion.div>
                </TiltCard>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.stats}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {STATS.map((stat, index) => {
              const IconComponent = iconMap[stat.icon];
              return (
                <TiltCard key={stat.label} tiltAmount={8} scale={1.05}>
                  <motion.div
                    className={styles.statItem}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  >
                    {IconComponent && <IconComponent className={styles.statIcon} size={28} />}
                    <span className={styles.statValue}>{stat.value}</span>
                    <span className={styles.statLabel}>{stat.label}</span>
                  </motion.div>
                </TiltCard>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
