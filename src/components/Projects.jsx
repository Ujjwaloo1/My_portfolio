import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import './Projects.css'

const Projects = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, margin: '-100px' })
    const [hoveredIndex, setHoveredIndex] = useState(null)

    const projects = [
        {
            title: 'Airbnb Website Clone',
            period: 'Jul 2024 - Aug 2024',
            description: 'A full-featured clone of the Airbnb website built with modern web technologies. Includes property listings, search functionality, and responsive design.',
            tech: ['HTML', 'CSS', 'JavaScript', 'React.js'],
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            link: '#'
        },
        {
            title: 'Computerized Recycling System for Waste Management',
            period: 'Jul 2024 - Present',
            description: 'B.Tech final year project focused on creating an intelligent waste management system using computer vision and IoT technologies.',
            tech: ['Python', 'IoT', 'Computer Vision', 'Data Science'],
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            link: '#'
        }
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
        hidden: { y: 100, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 70,
                damping: 15
            }
        }
    }

    return (
        <section ref={ref} className="section projects-section" id="projects">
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
                            Featured Projects
                        </motion.h2>
                        <div className="title-underline" />
                    </motion.div>

                    {/* Projects Grid */}
                    <div className="projects-grid">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                className="project-card-wrapper"
                                variants={itemVariants}
                                onHoverStart={() => setHoveredIndex(index)}
                                onHoverEnd={() => setHoveredIndex(null)}
                            >
                                <motion.div
                                    className="project-card glass"
                                    whileHover={{
                                        y: -20,
                                        rotateX: 5,
                                        rotateY: hoveredIndex === index ? 5 : 0
                                    }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                    style={{
                                        transformStyle: 'preserve-3d',
                                        perspective: 1000
                                    }}
                                >
                                    {/* Gradient Background */}
                                    <motion.div
                                        className="project-gradient"
                                        style={{ background: project.gradient }}
                                        animate={{
                                            opacity: hoveredIndex === index ? 0.15 : 0.05
                                        }}
                                    />

                                    {/* Content */}
                                    <div className="project-content">
                                        <motion.div
                                            className="project-number"
                                            animate={{
                                                rotate: hoveredIndex === index ? 360 : 0
                                            }}
                                            transition={{ duration: 0.6 }}
                                        >
                                            {String(index + 1).padStart(2, '0')}
                                        </motion.div>

                                        <h3>{project.title}</h3>
                                        <p className="project-period">{project.period}</p>
                                        <p className="project-description">{project.description}</p>

                                        {/* Tech Stack */}
                                        <div className="project-tech">
                                            {project.tech.map((tech, i) => (
                                                <motion.span
                                                    key={i}
                                                    className="tech-badge"
                                                    whileHover={{ scale: 1.1, y: -2 }}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                                                    transition={{ delay: 0.5 + index * 0.3 + i * 0.1 }}
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>

                                        {/* View Project Button */}
                                        <motion.a
                                            href={project.link}
                                            className="project-link"
                                            whileHover={{ x: 10 }}
                                            transition={{ type: 'spring', stiffness: 400 }}
                                        >
                                            <span>View Project</span>
                                            <motion.span
                                                animate={{
                                                    x: hoveredIndex === index ? [0, 5, 0] : 0
                                                }}
                                                transition={{
                                                    duration: 1,
                                                    repeat: hoveredIndex === index ? Infinity : 0
                                                }}
                                            >
                                                →
                                            </motion.span>
                                        </motion.a>
                                    </div>

                                    {/* Decorative Elements */}
                                    <motion.div
                                        className="project-decoration"
                                        animate={{
                                            scale: hoveredIndex === index ? 1.2 : 1,
                                            rotate: hoveredIndex === index ? 180 : 0
                                        }}
                                        transition={{ duration: 0.6 }}
                                    />
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Additional Info */}
                    <motion.div
                        variants={itemVariants}
                        className="projects-footer"
                    >
                        <p>More projects coming soon...</p>
                        <motion.div
                            className="footer-decoration"
                            animate={{
                                rotate: [0, 360]
                            }}
                            transition={{
                                duration: 20,
                                repeat: Infinity,
                                ease: 'linear'
                            }}
                        >
                            ✨
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default Projects
