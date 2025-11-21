import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import './Hero.css'

const Hero = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false })
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            })
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    const skills = ['C', 'C++', 'Python', 'SQL', 'HTML', 'CSS', 'JavaScript', 'React.js']

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    }

    const itemVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 12
            }
        }
    }

    const titleVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 15,
                duration: 0.8
            }
        }
    }

    return (
        <section ref={ref} className="section hero-section" id="home">
            <div className="container">
                <motion.div
                    className="hero-content"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {/* Animated Title */}
                    <motion.div
                        className="hero-title-wrapper"
                        variants={titleVariants}
                        style={{
                            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
                        }}
                    >
                        <motion.h1
                            className="hero-title"
                            animate={{
                                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                            }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: 'linear'
                            }}
                        >
                            Ujjwal Tyagi
                        </motion.h1>
                    </motion.div>

                    {/* Subtitle */}
                    <motion.div variants={itemVariants} className="hero-subtitle-wrapper">
                        <motion.h2
                            className="hero-subtitle"
                            animate={{
                                opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: 'easeInOut'
                            }}
                        >
                            B.Tech Computer Science & Engineering
                        </motion.h2>
                    </motion.div>

                    {/* Description */}
                    <motion.p variants={itemVariants} className="hero-description">
                        Completed my B.Tech in Computer Science and Engineering with a strong focus on
                        <span className="gradient-text"> web development</span>,
                        <span className="gradient-text"> data science</span>, and
                        <span className="gradient-text"> cybersecurity</span>.
                    </motion.p>

                    {/* Skills Ticker */}
                    <motion.div variants={itemVariants} className="skills-ticker-container">
                        <div className="skills-ticker">
                            {[...skills, ...skills, ...skills].map((skill, index) => (
                                <motion.span
                                    key={index}
                                    className="skill-tag"
                                    whileHover={{
                                        scale: 1.2,
                                        rotate: [0, -5, 5, 0],
                                        transition: { duration: 0.3 }
                                    }}
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div variants={itemVariants} className="hero-cta">
                        <motion.a
                            href="#contact"
                            className="btn btn-primary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>Get In Touch</span>
                            <motion.span
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                →
                            </motion.span>
                        </motion.a>
                        <motion.a
                            href="#projects"
                            className="btn btn-secondary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View Projects
                        </motion.a>
                    </motion.div>

                    {/* Scroll Indicator */}
                    <motion.div
                        className="scroll-indicator"
                        variants={itemVariants}
                        animate={{
                            y: [0, 10, 0]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut'
                        }}
                    >
                        <div className="scroll-mouse">
                            <motion.div
                                className="scroll-wheel"
                                animate={{
                                    y: [0, 8, 0]
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: 'easeInOut'
                                }}
                            />
                        </div>
                        <span>Scroll to explore</span>
                    </motion.div>
                </motion.div>

                {/* Floating Elements */}
                <div className="floating-elements">
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="floating-element"
                            animate={{
                                y: [0, -30, 0],
                                x: [0, Math.random() * 20 - 10, 0],
                                rotate: [0, 360],
                                opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{
                                duration: 5 + i,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: i * 0.5
                            }}
                            style={{
                                left: `${10 + i * 20}%`,
                                top: `${20 + i * 15}%`
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Hero
