import React, { useEffect, useRef } from 'react';
import { FaShieldAlt, FaLock, FaUserShield, FaDatabase, FaCookie, FaEnvelope } from 'react-icons/fa';
import { motion, useInView } from 'framer-motion';
import { Col } from 'react-bootstrap';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const privacyPoints = [
    {
      icon: FaDatabase,
      title: 'Data Collection',
      description: 'We collect only necessary information for competition registration and platform functionality.'
    },
    {
      icon: FaLock,
      title: 'Data Security',
      description: 'Your data is encrypted and stored securely using industry-standard security measures.'
    },
    {
      icon: FaUserShield,
      title: 'Privacy Protection',
      description: 'We never share your personal information with third parties without your explicit consent.'
    },
    {
      icon: FaCookie,
      title: 'Cookie Usage',
      description: 'We use cookies to enhance your experience and provide personalized content.'
    }
  ];

  // Animation refs
  const heroRef = useRef(null);
  const overviewRef = useRef(null);
  const detailedRef = useRef(null);
  const contactRef = useRef(null);

  const heroInView = useInView(heroRef, { amount: 0.2 });
  const overviewInView = useInView(overviewRef, { amount: 0.2 });
  const detailedInView = useInView(detailedRef, { amount: 0.2 });
  const contactInView = useInView(contactRef, { amount: 0.2 });

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const buttonHover = {
    hover: { scale: 1.05, transition: { duration: 0.3 } }
  };

  return (
    <div>
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="bg-gradient-primary text-white py-5"
      >
        <div className="container py-5">
          <motion.div
            className="text-center"
            variants={staggerContainer}
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
          >
            <motion.div
              className="icon-circle bg-white bg-opacity-20 mb-4"
              variants={fadeInUp}
            >
              <FaShieldAlt className="text-white" size={50} />
            </motion.div>
            <motion.h1
              className="display-3 fw-bold mb-4"
              variants={fadeInUp}
            >
              Privacy Policy
            </motion.h1>
            <motion.p
              className="lead mb-0 mx-auto"
              style={{ maxWidth: '800px', opacity: '0.9' }}
              variants={fadeInUp}
            >
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </motion.p>
            <motion.p
              className="mt-3 opacity-75"
              variants={fadeInUp}
            >
              Last updated: March 2024
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Privacy Overview */}
      <motion.section
        ref={overviewRef}
        initial="hidden"
        animate={overviewInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-5"
      >
        <div className="container py-4">
          <motion.div
            className="row g-4"
            variants={staggerContainer}
            initial="hidden"
            animate={overviewInView ? "visible" : "hidden"}
          >
            {privacyPoints.map((point, index) => {
              const IconComponent = point.icon;
              return (
                <Col key={index} lg={3} md={6}>
                  <motion.div
                    className="card card-custom h-100 text-center p-4"
                    variants={index % 2 === 0 ? slideInLeft : slideInRight}
                  >
                    <div className="card-body">
                      <div className="icon-circle bg-primary bg-opacity-10 mb-4">
                        <IconComponent className="text-primary" size={30} />
                      </div>
                      <h5 className="fw-bold mb-3">{point.title}</h5>
                      <p className="text-muted small">{point.description}</p>
                    </div>
                  </motion.div>
                </Col>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Detailed Privacy Policy */}
      <motion.section
        ref={detailedRef}
        initial="hidden"
        animate={detailedInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-5 bg-light"
      >
        <div className="container py-4">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <motion.div
                className="card card-custom p-4 border-0"
                variants={staggerContainer}
                initial="hidden"
                animate={detailedInView ? "visible" : "hidden"}
              >
                <div className="card-body">
                  <motion.h2 className="h3 fw-bold mb-4" variants={fadeInUp}>
                    Detailed Privacy Policy
                  </motion.h2>
                  
                  {[
                    {
                      title: '1. Information We Collect',
                      content: (
                        <>
                          <p className="text-muted mb-3">
                            We collect information you provide directly to us, such as when you:
                          </p>
                          <motion.ul
                            className="text-muted"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={detailedInView ? "visible" : "hidden"}
                          >
                            {[
                              'Register for competitions',
                              'Create an account on our platform',
                              'Contact us for support',
                              'Subscribe to our newsletter',
                              'Participate in surveys or feedback forms'
                            ].map((item, index) => (
                              <motion.li key={index} variants={fadeInUp}>{item}</motion.li>
                            ))}
                          </motion.ul>
                          <p className="text-muted">
                            This may include your name, email address, phone number, educational institution,
                            and competition-related information.
                          </p>
                        </>
                      )
                    },
                    {
                      title: '2. How We Use Your Information',
                      content: (
                        <>
                          <p className="text-muted mb-3">
                            We use the information we collect to:
                          </p>
                          <motion.ul
                            className="text-muted"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={detailedInView ? "visible" : "hidden"}
                          >
                            {[
                              'Process competition registrations and manage events',
                              'Communicate with you about competitions and updates',
                              'Provide customer support and respond to inquiries',
                              'Improve our platform and services',
                              'Send promotional materials (with your consent)',
                              'Ensure platform security and prevent fraud'
                            ].map((item, index) => (
                              <motion.li key={index} variants={fadeInUp}>{item}</motion.li>
                            ))}
                          </motion.ul>
                        </>
                      )
                    },
                    {
                      title: '3. Information Sharing',
                      content: (
                        <>
                          <p className="text-muted mb-3">
                            We do not sell, trade, or otherwise transfer your personal information to third parties, except:
                          </p>
                          <motion.ul
                            className="text-muted"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={detailedInView ? "visible" : "hidden"}
                          >
                            {[
                              'With your explicit consent',
                              'To competition partners for event management purposes',
                              'To comply with legal obligations',
                              'To protect our rights and safety',
                              'In connection with a business transfer or merger'
                            ].map((item, index) => (
                              <motion.li key={index} variants={fadeInUp}>{item}</motion.li>
                            ))}
                          </motion.ul>
                        </>
                      )
                    },
                    {
                      title: '4. Data Security',
                      content: (
                        <>
                          <p className="text-muted">
                            We implement appropriate technical and organizational measures to protect your personal
                            information against unauthorized access, alteration, disclosure, or destruction. This includes:
                          </p>
                          <motion.ul
                            className="text-muted"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={detailedInView ? "visible" : "hidden"}
                          >
                            {[
                              'SSL encryption for data transmission',
                              'Secure servers and databases',
                              'Regular security audits and updates',
                              'Access controls and authentication',
                              'Employee training on data protection'
                            ].map((item, index) => (
                              <motion.li key={index} variants={fadeInUp}>{item}</motion.li>
                            ))}
                          </motion.ul>
                        </>
                      )
                    },
                    {
                      title: '5. Cookies and Tracking',
                      content: (
                        <p className="text-muted">
                          We use cookies and similar technologies to enhance your experience on our platform.
                          Cookies help us remember your preferences, analyze site traffic, and provide personalized content.
                          You can control cookie settings through your browser preferences.
                        </p>
                      )
                    },
                    {
                      title: '6. Your Rights',
                      content: (
                        <>
                          <p className="text-muted mb-3">
                            You have the right to:
                          </p>
                          <motion.ul
                            className="text-muted"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={detailedInView ? "visible" : "hidden"}
                          >
                            {[
                              'Access your personal information',
                              'Correct inaccurate or incomplete data',
                              'Delete your account and personal information',
                              'Opt-out of marketing communications',
                              'Data portability',
                              'Lodge a complaint with supervisory authorities'
                            ].map((item, index) => (
                              <motion.li key={index} variants={fadeInUp}>{item}</motion.li>
                            ))}
                          </motion.ul>
                        </>
                      )
                    },
                    {
                      title: '7. Data Retention',
                      content: (
                        <p className="text-muted">
                          We retain your personal information only as long as necessary to fulfill the purposes
                          outlined in this policy, comply with legal obligations, resolve disputes, and enforce agreements.
                          Competition data may be retained for historical and statistical purposes.
                        </p>
                      )
                    },
                    {
                      title: '8. Children\'s Privacy',
                      content: (
                        <p className="text-muted">
                          Our platform is not intended for children under 13 years of age. We do not knowingly
                          collect personal information from children under 13. If you are a parent or guardian and
                          believe your child has provided us with personal information, please contact us.
                        </p>
                      )
                    },
                    {
                      title: '9. Changes to This Policy',
                      content: (
                        <p className="text-muted">
                          We may update this privacy policy from time to time. We will notify you of any changes
                          by posting the new policy on this page and updating the "Last updated" date.
                          We encourage you to review this policy periodically.
                        </p>
                      )
                    }
                  ].map((section, index) => (
                    <motion.div key={index} className="mb-5" variants={fadeInUp}>
                      <h3 className="h5 fw-bold mb-3 text-primary">{section.title}</h3>
                      {section.content}
                    </motion.div>
                  ))}
                  <motion.div
                    className="alert alert-info border-0"
                    variants={fadeInUp}
                  >
                    <div className="d-flex align-items-center">
                      <FaEnvelope className="text-info me-3" size={24} />
                      <div>
                        <h6 className="fw-bold mb-1">Questions or Concerns?</h6>
                        <p className="mb-0 small">
                          If you have any questions about this privacy policy or our data practices,
                          please contact us at <strong>privacy@robohub.com</strong>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        ref={contactRef}
        initial="hidden"
        animate={contactInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-5 bg-gradient-success text-white text-center"
      >
        <div className="container py-4">
          <motion.h2
            className="h3 fw-bold mb-3"
            variants={fadeInUp}
          >
            Need More Information?
          </motion.h2>
          <motion.p
            className="mb-4 opacity-90"
            variants={fadeInUp}
          >
            Our privacy team is here to help answer any questions you may have.
          </motion.p>
          <motion.a
            href="mailto:privacy@robohub.com"
            className="btn btn-warning-custom btn-lg"
            whileHover="hover"
            variants={buttonHover}
          >
            Contact Privacy Team
          </motion.a>
        </div>
      </motion.section>
    </div>
  );
};

export default Privacy;