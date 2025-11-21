import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import './Contact.css'

const Contact = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: false, margin: '-100px' })
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })

    const contactInfo = [
        {
            icon: '📧',
            label: 'Email',
            value: 'ujjwal007ty@gmail.com',
            link: 'mailto:ujjwal007ty@gmail.com'
        },
        {
            icon: '📱',
            label: 'Phone',
            value: '+91-9315117229',
            link: 'tel:+919315117229'
        },
        {
            icon: '📍',
            label: 'Location',
            value: 'Delhi, India',
            link: '#'
        }
    ]

    const socialLinks = [
        {
            name: 'LinkedIn',
            icon: '💼',
            url: 'https://linkedin.com/in/ujjwal-tyagi-7ab9421b7',
            color: '#0077b5'
        },
        {
            name: 'GitHub',
            icon: '💻',
            url: 'https://github.com/Ujjwaloo1',
            color: '#333'
        }
    ]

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
        hidden: { y: 50, opacity: 0 },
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

    const handleSubmit = (e) => {
        e.preventDefault()
        // Form submission logic would go here
        console.log('Form submitted:', formData)
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <section ref={ref} className="section contact-section" id="contact">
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
                            Get In Touch
                        </motion.h2>
                        <div className="title-underline" />
                        <p className="section-subtitle">
                            Let's create something amazing together
                        </p>
                    </motion.div>

                    <div className="contact-grid">
                        {/* Contact Info */}
                        <motion.div variants={itemVariants} className="contact-info-section">
                            <h3>Contact Information</h3>

                            <div className="contact-info-list">
                                {contactInfo.map((info, index) => (
                                    <motion.a
                                        key={index}
                                        href={info.link}
                                        className="contact-info-item glass"
                                        whileHover={{ x: 10, scale: 1.02 }}
                                        initial={{ opacity: 0, x: -30 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                                        transition={{ delay: 0.5 + index * 0.1 }}
                                    >
                                        <motion.div
                                            className="info-icon"
                                            whileHover={{ rotate: 360, scale: 1.2 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            {info.icon}
                                        </motion.div>
                                        <div className="info-content">
                                            <span className="info-label">{info.label}</span>
                                            <span className="info-value">{info.value}</span>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>

                            {/* Social Links */}
                            <div className="social-links">
                                <h4>Connect With Me</h4>
                                <div className="social-buttons">
                                    {socialLinks.map((social, index) => (
                                        <motion.a
                                            key={index}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="social-button glass"
                                            whileHover={{
                                                scale: 1.1,
                                                rotate: [0, -10, 10, 0],
                                                transition: { duration: 0.3 }
                                            }}
                                            whileTap={{ scale: 0.95 }}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                            transition={{ delay: 0.8 + index * 0.1 }}
                                        >
                                            <span className="social-icon">{social.icon}</span>
                                            <span className="social-name">{social.name}</span>
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div variants={itemVariants} className="contact-form-section">
                            <motion.form
                                className="contact-form glass"
                                onSubmit={handleSubmit}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                transition={{ delay: 0.6 }}
                            >
                                <h3>Send a Message</h3>

                                <div className="form-group">
                                    <motion.input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        whileFocus={{ scale: 1.02 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    />
                                </div>

                                <div className="form-group">
                                    <motion.input
                                        type="email"
                                        name="email"
                                        placeholder="Your Email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        whileFocus={{ scale: 1.02 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    />
                                </div>

                                <div className="form-group">
                                    <motion.textarea
                                        name="message"
                                        placeholder="Your Message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        whileFocus={{ scale: 1.02 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    className="btn btn-primary submit-btn"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span>Send Message</span>
                                    <motion.span
                                        animate={{ x: [0, 5, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    >
                                        ✉️
                                    </motion.span>
                                </motion.button>
                            </motion.form>
                        </motion.div>
                    </div>

                    {/* Footer */}
                    <motion.footer
                        variants={itemVariants}
                        className="portfolio-footer"
                    >
                        <motion.p
                            animate={{
                                opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: 'easeInOut'
                            }}
                        >
                            Made with ❤️ by Ujjwal Tyagi © 2025
                        </motion.p>
                    </motion.footer>
                </motion.div>
            </div>
        </section>
    )
}

export default Contact
