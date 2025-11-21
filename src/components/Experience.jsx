import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './Experience.css'

const Experience = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, margin: '-100px' })

    const experiences = [
        {
            title: 'Salesforce Developer Virtual Internship',
            company: 'SmartInternz',
            type: 'IT/Computers - Software',
            period: 'Nov 2023 - Jan 2024',
            description: 'Completed a 3-month Salesforce Developer virtual internship, gaining hands-on experience in app development and Apex triggers on the Salesforce platform.',
            skills: ['Salesforce', 'Apex', 'App Development']
        },
        {
            title: 'Networking Virtual Internship',
            company: 'Juniper Networks',
            type: 'IT/Computers - Hardware',
            period: 'Sep 2023 - Nov 2023',
            description: 'The program by EduSkills AICTE and Juniper provided a two-month virtual internship focused on networking, covering networking devices, software, and cybersecurity.',
            skills: ['Networking', 'Junos OS', 'Cybersecurity', 'JNCIA-Junos']
        }
    ]

    const certifications = [
        { name: 'What is Data Science?', org: 'Coursera', date: 'Aug-Sep 2023' },
        { name: 'Introduction to Cybersecurity', org: 'Cisco', date: 'Aug-Sep 2023' },
        { name: 'Tools for Data Science', org: 'Coursera', date: 'Oct-Nov 2023' },
        { name: 'JNCIA-Junos', org: 'Juniper Networks', date: 'Oct-Nov 2023' },
        { name: 'Migrating from Cisco CCNA to JNCIA-Junos', org: 'Juniper Networks', date: 'Oct-Nov 2023' },
        { name: 'Google Cloud Computing Foundations', org: 'NPTEL', date: 'Oct 2023' }
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    }

    const itemVariants = {
        hidden: { x: -100, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 70,
                damping: 15
            }
        }
    }

    return (
        <section ref={ref} className="section experience-section" id="experience">
            <div className="container">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {/* Section Title */}
                    <motion.div variants={itemVariants} className="section-header">
                        <motion.h2
                            className="section-title"
                            whileHover={{ scale: 1.05 }}
                        >
                            Experience & Certifications
                        </motion.h2>
                        <div className="title-underline" />
                    </motion.div>

                    {/* Timeline */}
                    <div className="timeline">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                className="timeline-item"
                                variants={itemVariants}
                            >
                                <motion.div
                                    className="timeline-marker"
                                    whileHover={{ scale: 1.3, rotate: 180 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <div className="marker-dot" />
                                </motion.div>

                                <motion.div
                                    className="timeline-content glass"
                                    whileHover={{
                                        y: -10,
                                        boxShadow: '0 20px 60px rgba(99, 102, 241, 0.3)'
                                    }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <div className="timeline-header">
                                        <div>
                                            <h3>{exp.title}</h3>
                                            <div className="company-info">
                                                <span className="company-name gradient-text">{exp.company}</span>
                                                <span className="company-type">{exp.type}</span>
                                            </div>
                                        </div>
                                        <motion.div
                                            className="period-badge"
                                            whileHover={{ scale: 1.1 }}
                                        >
                                            {exp.period}
                                        </motion.div>
                                    </div>

                                    <p className="timeline-description">{exp.description}</p>

                                    <div className="timeline-skills">
                                        {exp.skills.map((skill, i) => (
                                            <motion.span
                                                key={i}
                                                className="skill-tag"
                                                whileHover={{ scale: 1.1, y: -2 }}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                                                transition={{ delay: 0.5 + index * 0.3 + i * 0.1 }}
                                            >
                                                {skill}
                                            </motion.span>
                                        ))}
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Certifications */}
                    <motion.div variants={itemVariants} className="certifications-section">
                        <h3>Certifications</h3>
                        <div className="certifications-grid">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    className="cert-card glass"
                                    whileHover={{
                                        scale: 1.05,
                                        rotate: [0, 1, -1, 0],
                                        transition: { duration: 0.3 }
                                    }}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                                    transition={{ delay: 0.8 + index * 0.1 }}
                                >
                                    <div className="cert-icon">
                                        <motion.div
                                            animate={{
                                                rotate: [0, 360],
                                            }}
                                            transition={{
                                                duration: 20,
                                                repeat: Infinity,
                                                ease: 'linear'
                                            }}
                                        >
                                            🏆
                                        </motion.div>
                                    </div>
                                    <h4>{cert.name}</h4>
                                    <p className="cert-org">{cert.org}</p>
                                    <p className="cert-date">{cert.date}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default Experience
