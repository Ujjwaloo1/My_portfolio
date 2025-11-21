import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './About.css'

const About = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, margin: '-100px' })

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    }

    const itemVariants = {
        hidden: { x: -50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 80,
                damping: 15
            }
        }
    }

    const stats = [
        { label: 'CGPA', value: '8.26' },
        { label: 'Languages', value: '3' },
        { label: 'Certifications', value: '6+' },
        { label: 'Projects', value: '2+' }
    ]

    return (
        <section ref={ref} className="section about-section" id="about">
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
                            About Me
                        </motion.h2>
                        <div className="title-underline" />
                    </motion.div>

                    {/* Content Grid */}
                    <div className="about-grid">
                        {/* Bio */}
                        <motion.div variants={itemVariants} className="about-bio">
                            <motion.div
                                className="bio-card glass"
                                whileHover={{ y: -10 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <h3>Who I Am</h3>
                                <p>
                                    I'm a passionate Computer Science graduate from <strong>SRM Institute of Science & Technology</strong>,
                                    Delhi NCR, with a strong focus on building innovative solutions through technology.
                                </p>
                                <p>
                                    My journey in tech spans across <span className="gradient-text">web development</span>,
                                    <span className="gradient-text"> data science</span>, and
                                    <span className="gradient-text"> cybersecurity</span>. I'm proficient in C, C++, Python,
                                    and modern web technologies like React.js.
                                </p>
                                <p>
                                    I'm highly motivated to apply my knowledge, contribute meaningfully to innovative projects,
                                    and continuously enhance my expertise in emerging technologies.
                                </p>
                            </motion.div>
                        </motion.div>

                        {/* Stats */}
                        <motion.div variants={itemVariants} className="about-stats">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    className="stat-card glass"
                                    whileHover={{
                                        scale: 1.1,
                                        rotate: [0, -2, 2, 0],
                                        transition: { duration: 0.3 }
                                    }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                >
                                    <motion.div
                                        className="stat-value gradient-text"
                                        animate={{
                                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: 'linear'
                                        }}
                                    >
                                        {stat.value}
                                    </motion.div>
                                    <div className="stat-label">{stat.label}</div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Skills Section */}
                    <motion.div variants={itemVariants} className="skills-section">
                        <h3>Technical Skills</h3>
                        <div className="skills-grid">
                            {[
                                { category: 'Programming', skills: ['C', 'C++', 'Python', 'SQL'] },
                                { category: 'Web Development', skills: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
                                { category: 'Tools', skills: ['MS Office', 'DaVinci Resolve', 'Blender'] }
                            ].map((group, index) => (
                                <motion.div
                                    key={group.category}
                                    className="skill-group glass"
                                    whileHover={{ y: -5 }}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                    transition={{ delay: 0.7 + index * 0.15 }}
                                >
                                    <h4>{group.category}</h4>
                                    <div className="skill-tags">
                                        {group.skills.map((skill, i) => (
                                            <motion.span
                                                key={skill}
                                                className="skill-badge"
                                                whileHover={{ scale: 1.15, rotate: 5 }}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                                transition={{ delay: 0.9 + index * 0.15 + i * 0.05 }}
                                            >
                                                {skill}
                                            </motion.span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Languages */}
                    <motion.div variants={itemVariants} className="languages-section">
                        <h3>Languages</h3>
                        <div className="languages-grid">
                            {[
                                { lang: 'English', level: 'Full Professional Proficiency', width: '90%' },
                                { lang: 'Hindi', level: 'Native or Bilingual Proficiency', width: '100%' },
                                { lang: 'Japanese', level: 'Limited Working Proficiency', width: '40%' }
                            ].map((language, index) => (
                                <motion.div
                                    key={language.lang}
                                    className="language-item"
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                                    transition={{ delay: 1.2 + index * 0.1 }}
                                >
                                    <div className="language-header">
                                        <span className="language-name">{language.lang}</span>
                                        <span className="language-level">{language.level}</span>
                                    </div>
                                    <div className="language-bar">
                                        <motion.div
                                            className="language-progress"
                                            initial={{ width: 0 }}
                                            animate={isInView ? { width: language.width } : { width: 0 }}
                                            transition={{ delay: 1.3 + index * 0.1, duration: 1, ease: 'easeOut' }}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default About
