import React, { useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaRobot, FaCog, FaMicrochip, FaUsers, FaTrophy, FaGraduationCap, FaLightbulb, FaHandshake } from 'react-icons/fa';
import { motion, useInView } from 'framer-motion';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const teamMembers = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      description: 'PhD in Robotics Engineering with 15+ years experience in AI and automation.'
    },
    {
      name: 'Priya Sharma',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      description: 'Expert in machine learning and autonomous systems development.'
    },
    {
      name: 'Arjun Patel',
      role: 'Head of Competitions',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      description: 'Former robotics champion with expertise in competition management.'
    },
    {
      name: 'Sneha Reddy',
      role: 'Community Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      description: 'Passionate about building tech communities and fostering innovation.'
    }
  ];

  const achievements = [
    { icon: FaUsers, number: '5000+', label: 'Active Participants', color: 'primary' },
    { icon: FaTrophy, number: '200+', label: 'Competitions Hosted', color: 'success' },
    { icon: FaGraduationCap, number: '150+', label: 'Educational Institutions', color: 'warning' },
    { icon: FaHandshake, number: '50+', label: 'Industry Partners', color: 'info' }
  ];

  // Animation refs
  const heroRef = useRef(null);
  const missionVisionRef = useRef(null);
  const whatWeDoRef = useRef(null);
  const achievementsRef = useRef(null);
  const teamRef = useRef(null);
  const ctaRef = useRef(null);

  const heroInView = useInView(heroRef, { amount: 0.2 });
  const missionVisionInView = useInView(missionVisionRef, { amount: 0.2 });
  const whatWeDoInView = useInView(whatWeDoRef, { amount: 0.2 });
  const achievementsInView = useInView(achievementsRef, { amount: 0.2 });
  const teamInView = useInView(teamRef, { amount: 0.2 });
  const ctaInView = useInView(ctaRef, { amount: 0.2 });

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

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } }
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
        className="bg-gradient-primary text-white py-4 py-md-5"
        style={{ marginTop: '70px' }}
      >
        <Container className="py-3 py-md-5">
          <Row className="align-items-center g-4">
            <Col xs={12} lg={6} className="text-center text-lg-start">
              <motion.div variants={staggerContainer} initial="hidden" animate={heroInView ? "visible" : "hidden"}>
                <motion.h1 className="display-4 display-md-3 fw-bold mb-3 mb-md-4 px-2" variants={fadeInUp}>
                  About RoboHub
                </motion.h1>
                <motion.p className="lead mb-3 mb-md-4 px-2" variants={fadeInUp}>
                  Empowering the next generation of innovators through robotics competitions and technology challenges.
                </motion.p>
                <motion.div
                  className="d-flex gap-3 gap-md-4 justify-content-center justify-content-lg-start"
                  variants={staggerContainer}
                >
                  {[
                    { number: '2019', label: 'Founded' },
                    { number: '5+', label: 'Years Experience' },
                    { number: '25+', label: 'Cities' }
                  ].map((stat, index) => (
                    <motion.div key={index} className="text-center" variants={fadeInUp}>
                      <div className="h4 h-md-3 fw-bold mb-0">{stat.number}</div>
                      <small className="opacity-75">{stat.label}</small>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </Col>
            <Col xs={12} lg={6} className="text-center">
              <motion.img
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop"
                alt="Robotics Innovation"
                className="img-fluid rounded-4 shadow-lg"
                style={{ maxHeight: '400px', objectFit: 'cover' }}
                variants={slideInRight}
              />
            </Col>
          </Row>
        </Container>
      </motion.section>

      {/* Mission & Vision */}
      <motion.section
        ref={missionVisionRef}
        initial="hidden"
        animate={missionVisionInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-4 py-md-5"
      >
        <Container className="py-3 py-md-4">
          <motion.div variants={staggerContainer} initial="hidden" animate={missionVisionInView ? "visible" : "hidden"}>
            <Row className="g-3 g-md-5">
              <Col xs={12} lg={6}>
                <motion.div
                  className="card card-custom h-100 p-3 p-md-4 border-0 bg-light"
                  variants={slideInLeft}
                >
                  <div className="card-body">
                    <div className="icon-circle bg-primary bg-opacity-10 mb-3 mb-md-4">
                      <FaLightbulb className="text-primary" size={window.innerWidth <= 768 ? 30 : 40} />
                    </div>
                    <h3 className="h5 h-md-4 fw-bold mb-3">Our Mission</h3>
                    <p className="text-muted mb-0 small">
                      To democratize robotics education and create a platform where innovators from all backgrounds can compete, learn, and grow together. We believe in fostering creativity, technical excellence, and collaborative problem-solving through hands-on robotics challenges.
                    </p>
                  </div>
                </motion.div>
              </Col>
              <Col xs={12} lg={6}>
                <motion.div
                  className="card card-custom h-100 p-3 p-md-4 border-0 bg-light"
                  variants={slideInRight}
                >
                  <div className="card-body">
                    <div className="icon-circle bg-success bg-opacity-10 mb-3 mb-md-4">
                      <FaRobot className="text-success" size={window.innerWidth <= 768 ? 30 : 40} />
                    </div>
                    <h3 className="h5 h-md-4 fw-bold mb-3">Our Vision</h3>
                    <p className="text-muted mb-0 small">
                      To become the leading platform for robotics competitions in India, inspiring a new generation of engineers, programmers, and innovators who will shape the future of technology and automation in our country and beyond.
                    </p>
                  </div>
                </motion.div>
              </Col>
            </Row>
          </motion.div>
        </Container>
      </motion.section>

      {/* What We Do */}
      <motion.section
        ref={whatWeDoRef}
        initial="hidden"
        animate={whatWeDoInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-4 py-md-5 bg-light"
      >
        <Container className="py-3 py-md-4">
          <motion.div className="text-center mb-4 mb-md-5" variants={staggerContainer} initial="hidden" animate={whatWeDoInView ? "visible" : "hidden"}>
            <motion.h2 className="display-5 fw-bold mb-3 mb-md-4 px-2" variants={fadeInUp}>
              What We Do
            </motion.h2>
            <motion.p
              className="lead text-muted mx-auto px-3"
              style={{ maxWidth: '800px' }}
              variants={fadeInUp}
            >
              We organize comprehensive robotics competitions across multiple categories and skill levels.
            </motion.p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" animate={whatWeDoInView ? "visible" : "hidden"}>
            <Row className="g-3 g-md-4">
              {[
                {
                  icon: <FaCog className="text-info" size={window.innerWidth <= 768 ? 30 : 40} />,
                  title: 'IT Professional Competitions',
                  desc: 'Advanced robotics challenges for industry professionals focusing on AI, machine learning, and autonomous systems.',
                  variant: slideInLeft
                },
                {
                  icon: <FaGraduationCap className="text-warning" size={window.innerWidth <= 768 ? 30 : 40} />,
                  title: 'College Competitions',
                  desc: 'Educational robotics contests designed for students to apply theoretical knowledge in practical scenarios.',
                  variant: scaleIn
                },
                {
                  icon: <FaMicrochip className="text-danger" size={window.innerWidth <= 768 ? 30 : 40} />,
                  title: 'Open Category Events',
                  desc: 'Inclusive competitions open to all ages and skill levels, promoting innovation and creativity in robotics.',
                  variant: slideInRight
                }
              ].map((item, index) => (
                <Col key={index} xs={12} md={6} lg={4}>
                  <motion.div className="card card-custom h-100 text-center p-3 p-md-4" variants={item.variant}>
                    <div className="card-body">
                      <div className="icon-circle bg-info bg-opacity-10 mb-3 mb-md-4">
                        {item.icon}
                      </div>
                      <h4 className="h6 h-md-5 fw-bold mb-3">{item.title}</h4>
                      <p className="text-muted small">{item.desc}</p>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </motion.section>

      {/* Achievements */}
      <motion.section
        ref={achievementsRef}
        initial="hidden"
        animate={achievementsInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-4 py-md-5"
      >
        <Container className="py-3 py-md-4">
          <motion.div className="text-center mb-4 mb-md-5" variants={staggerContainer} initial="hidden" animate={achievementsInView ? "visible" : "hidden"}>
            <motion.h2 className="display-5 fw-bold mb-3 mb-md-4 px-2" variants={fadeInUp}>
              Our Achievements
            </motion.h2>
            <motion.p className="lead text-muted px-3" variants={fadeInUp}>
              Building India's largest robotics community
            </motion.p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" animate={achievementsInView ? "visible" : "hidden"}>
            <Row className="g-3 g-md-4 text-center">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <Col key={index} xs={6} md={3}>
                    <motion.div variants={scaleIn}>
                      <div className="icon-circle bg-primary bg-opacity-10 mb-2 mb-md-3">
                        <IconComponent className={`text-${achievement.color}`} size={window.innerWidth <= 768 ? 24 : 30} />
                      </div>
                      <div className={`h3 h-md-2 fw-bold text-${achievement.color} mb-1 mb-md-2`}>{achievement.number}</div>
                      <div className="text-muted small">{achievement.label}</div>
                    </motion.div>
                  </Col>
                );
              })}
            </Row>
          </motion.div>
        </Container>
      </motion.section>

      {/* Team Section */}
      <motion.section
        ref={teamRef}
        initial="hidden"
        animate={teamInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-4 py-md-5 bg-light"
      >
        <Container className="py-3 py-md-4">
          <motion.div className="text-center mb-4 mb-md-5" variants={staggerContainer} initial="hidden" animate={teamInView ? "visible" : "hidden"}>
            <motion.h2 className="display-5 fw-bold mb-3 mb-md-4 px-2" variants={fadeInUp}>
              Meet Our Team
            </motion.h2>
            <motion.p className="lead text-muted px-3" variants={fadeInUp}>
              Passionate experts dedicated to advancing robotics education
            </motion.p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" animate={teamInView ? "visible" : "hidden"}>
            <Row className="g-3 g-md-4">
              {teamMembers.map((member, index) => (
                <Col key={index} xs={12} sm={6} lg={3}>
                  <motion.div
                    className="card card-custom h-100 text-center p-3 p-md-4"
                    variants={index % 2 === 0 ? slideInLeft : slideInRight}
                  >
                    <div className="card-body">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="rounded-circle mb-3"
                        width={window.innerWidth <= 768 ? "80" : "100"}
                        height={window.innerWidth <= 768 ? "80" : "100"}
                        style={{ objectFit: 'cover' }}
                      />
                      <h5 className="h6 fw-bold mb-1">{member.name}</h5>
                      <p className="text-primary fw-semibold mb-2 mb-md-3 small">{member.role}</p>
                      <p className="text-muted small">{member.description}</p>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        ref={ctaRef}
        initial="hidden"
        animate={ctaInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-4 py-md-5 bg-gradient-success text-white text-center"
      >
        <Container className="py-3 py-md-4">
          <motion.h2 className="display-5 fw-bold mb-3 mb-md-4 px-2" variants={fadeInUp}>
            Join Our Innovation Journey
          </motion.h2>
          <motion.p
            className="lead mb-3 mb-md-4 mx-auto px-3"
            style={{ maxWidth: '600px', opacity: '0.9' }}
            variants={fadeInUp}
          >
            Be part of India's most exciting robotics community. Start your innovation journey today!
          </motion.p>
          <motion.div
            className="d-flex flex-column flex-sm-row gap-2 gap-sm-3 justify-content-center px-3"
            variants={staggerContainer}
            initial="hidden"
            animate={ctaInView ? "visible" : "hidden"}
          >
            <motion.a
              href="/participate"
              className="btn btn-warning-custom btn-lg w-100 w-sm-auto"
              variants={fadeInUp}
              whileHover="hover"
              variants={buttonHover}
            >
              Start Participating
            </motion.a>
            <motion.a
              href="/enquiry"
              className="btn btn-secondary-custom btn-lg w-100 w-sm-auto"
              variants={fadeInUp}
              whileHover="hover"
              variants={buttonHover}
            >
              Contact Us
            </motion.a>
          </motion.div>
        </Container>
      </motion.section>
    </div>
  );
};

export default About;