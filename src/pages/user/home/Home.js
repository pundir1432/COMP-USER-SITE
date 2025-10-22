import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { FaArrowRight, FaRobot, FaCog, FaMicrochip, FaPlay, FaCheckCircle } from 'react-icons/fa';
import { motion, useInView, useAnimation } from 'framer-motion';

const Home = () => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const heroImages = [
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=600&fit=crop'
  ];

  // Animation controls
  const heroRef = useRef(null);
  const participationRef = useRef(null);
  const applyRef = useRef(null);
  const prepareRef = useRef(null);
  const storiesRef = useRef(null);
  const statsRef = useRef(null);
  const competitionsRef = useRef(null);
  const ctaRef = useRef(null);

  const heroInView = useInView(heroRef, { amount: 0.2 });
  const participationInView = useInView(participationRef, { amount: 0.2 });
  const applyInView = useInView(applyRef, { amount: 0.2 });
  const prepareInView = useInView(prepareRef, { amount: 0.2 });
  const storiesInView = useInView(storiesRef, { amount: 0.2 });
  const statsInView = useInView(statsRef, { amount: 0.2 });
  const competitionsInView = useInView(competitionsRef, { amount: 0.2 });
  const ctaInView = useInView(ctaRef, { amount: 0.2 });

  const controls = useAnimation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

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
      {/* Hero Section with Bootstrap Carousel */}
      <motion.div
        ref={heroRef}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
        variants={fadeInUp}
        id="heroCarousel"
        className="carousel slide position-relative"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner h-100">
          {heroImages.map((image, index) => (
            <motion.div
              key={index}
              className={`carousel-item h-100 ${index === carouselIndex ? 'active' : ''}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <img src={image} className="d-block w-100 h-100" style={{ objectFit: 'cover' }} alt={`Hero ${index}`} />
              <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
                <Container>
                  <Row className="justify-content-center">
                    <Col xs={12} md={10} lg={8} className="text-center text-white">
                      <motion.h1
                        className="display-1 fw-bold mb-3 mb-md-4"
                        variants={fadeInUp}
                      >
                        Build. Code. <span className="text-warning">Innovate.</span>
                      </motion.h1>
                      <motion.p className="lead mb-4 mb-md-5 px-2" variants={fadeInUp}>
                        Participate in exciting robotics competitions and hackathons. Your journey to innovation starts here.
                      </motion.p>
                      <motion.div
                        className="d-flex flex-column flex-sm-row gap-2 gap-sm-3 justify-content-center px-3"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                      >
                        <motion.div variants={fadeInUp} whileHover="hover" variants={buttonHover}>
                          <Link to="/participate" className="btn btn-warning-custom btn-lg w-100 w-sm-auto">
                            Participate Now <FaArrowRight className="ms-2" />
                          </Link>
                        </motion.div>
                        <motion.div variants={fadeInUp} whileHover="hover" variants={buttonHover}>
                          <button className="btn btn-secondary-custom btn-lg w-100 w-sm-auto">
                            <FaPlay className="me-2" /> Watch Demo
                          </button>
                        </motion.div>
                      </motion.div>
                    </Col>
                  </Row>
                </Container>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Carousel Indicators */}
        <motion.div
          className="carousel-indicators"
          variants={staggerContainer}
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
        >
          {heroImages.map((_, index) => (
            <motion.button
              key={index}
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to={index}
              className={index === carouselIndex ? 'active' : ''}
              onClick={() => setCarouselIndex(index)}
              variants={scaleIn}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* What is Participation Section */}
      <motion.section
        ref={participationRef}
        initial="hidden"
        animate={participationInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-4 py-md-5 bg-light"
      >
        <Container className="py-3 py-md-5">
          <Row className="justify-content-center">
            <Col xs={12} lg={10}>
              <motion.div className="text-center mb-4 mb-md-5" variants={fadeInUp}>
                <motion.h2 className="display-4 fw-bold mb-3 mb-md-4 px-2" variants={fadeInUp}>
                  What is <span className="gradient-text">Robotics Participation?</span>
                </motion.h2>
                <motion.p
                  className="lead text-muted mx-auto px-3"
                  style={{ maxWidth: '800px' }}
                  variants={fadeInUp}
                >
                  Join the future of technology! Participate in robotics competitions, hackathons, and innovation challenges across IT, College, and Open categories.
                </motion.p>
              </motion.div>
            </Col>
          </Row>

          <motion.div variants={staggerContainer} initial="hidden" animate={participationInView ? "visible" : "hidden"}>
            <Row className="g-3 g-md-4">
              {[
                { icon: <FaRobot className="text-primary" size={40} />, title: 'Build Robots', desc: 'Design and build innovative robots for various competitions and challenges.', variant: slideInLeft },
                { icon: <FaCog className="text-success" size={40} />, title: 'Code & Program', desc: 'Develop algorithms and program robots to perform complex tasks and challenges.', variant: scaleIn },
                { icon: <FaMicrochip className="text-info" size={40} />, title: 'Innovate Tech', desc: 'Create cutting-edge technology solutions and compete in innovation challenges.', variant: slideInRight }
              ].map((item, index) => (
                <Col key={index} xs={12} md={6} lg={4}>
                  <motion.div className="card card-custom h-100 text-center p-3 p-md-4" variants={item.variant}>
                    <div className="card-body">
                      <div className="icon-circle bg-primary bg-opacity-10 mb-3 mb-md-4">
                        {item.icon}
                      </div>
                      <h3 className="card-title h4 fw-bold mb-3">{item.title}</h3>
                      <p className="card-text text-muted">{item.desc}</p>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </motion.section>

      {/* How to Apply Section */}
      <motion.section
        ref={applyRef}
        initial="hidden"
        animate={applyInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-4 py-md-5"
      >
        <Container className="py-3 py-md-5">
          <Row className="justify-content-center">
            <Col xs={12} lg={10}>
              <motion.div className="text-center mb-4 mb-md-5" variants={fadeInUp}>
                <motion.h2 className="display-4 fw-bold mb-3 mb-md-4 px-2" variants={fadeInUp}>
                  How to <span className="text-success">Participate?</span>
                </motion.h2>
                <motion.p
                  className="lead text-muted mx-auto px-3"
                  style={{ maxWidth: '800px' }}
                  variants={fadeInUp}
                >
                  Getting started is simple. Follow these easy steps to begin your robotics journey.
                </motion.p>
              </motion.div>
            </Col>
          </Row>

          <motion.div variants={staggerContainer} initial="hidden" animate={applyInView ? "visible" : "hidden"}>
            <Row className="g-3 g-md-4">
              {[
                { step: '01', title: 'Browse Competitions', desc: 'Explore robotics competitions in IT, College, and Open categories' },
                { step: '02', title: 'Choose Category', desc: 'Select the category that matches your expertise and interest' },
                { step: '03', title: 'Register Team', desc: 'Fill registration form and pay entry fee for your team' },
                { step: '04', title: 'Build & Compete', desc: 'Develop your robot and compete for exciting prizes' }
              ].map((item, index) => (
                <Col key={index} xs={12} sm={6} lg={3}>
                  <motion.div
                    className="text-center step-item px-2"
                    variants={index % 2 === 0 ? slideInLeft : slideInRight}
                  >
                    <div className="step-number mx-auto mb-3 mb-md-4">{item.step}</div>
                    <h3 className="h5 fw-bold mb-3">{item.title}</h3>
                    <p className="text-muted px-2">{item.desc}</p>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </motion.section>

      {/* What You Need to Do Section */}
      <motion.section
        ref={prepareRef}
        initial="hidden"
        animate={prepareInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-4 py-md-5 bg-light"
      >
        <Container className="py-3 py-md-5">
          <Row className="align-items-center g-4 g-md-5">
            <Col xs={12} lg={6} className="order-2 order-lg-1">
              <motion.div className="px-2 px-md-0" variants={slideInLeft}>
                <motion.h2 className="display-4 fw-bold mb-3 mb-md-4" variants={fadeInUp}>
                  What You Need to <span className="text-danger">Prepare?</span>
                </motion.h2>
                <motion.div variants={staggerContainer} initial="hidden" animate={prepareInView ? "visible" : "hidden"}>
                  {[
                    'Basic knowledge of programming and robotics',
                    'Follow all competition rules and guidelines',
                    'Bring required hardware components and tools',
                    'Arrive on time for registration and events',
                    'Show good teamwork and innovation spirit',
                    'Complete registration with valid documents'
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="d-flex align-items-start mb-3"
                      variants={fadeInUp}
                    >
                      <FaCheckCircle className="text-success me-3 flex-shrink-0 mt-1" size={18} />
                      <span className="fs-6">{item}</span>
                    </motion.div>
                  ))}
                </motion.div>
                <motion.div
                  className="text-center text-lg-start"
                  whileHover="hover"
                  variants={buttonHover}
                >
                  <Link to="/participate" className="btn btn-success-custom btn-lg w-100 w-sm-auto">
                    Start Building <FaArrowRight className="ms-2" />
                  </Link>
                </motion.div>
              </motion.div>
            </Col>
            <Col xs={12} lg={6} className="order-1 order-lg-2">
              <motion.div className="text-center" variants={slideInRight}>
                <img
                  src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop"
                  alt="Robotics participation"
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ maxHeight: '400px', objectFit: 'cover' }}
                />
              </motion.div>
            </Col>
          </Row>
        </Container>
      </motion.section>

      {/* Success Stories Section */}
      <motion.section
        ref={storiesRef}
        initial="hidden"
        animate={storiesInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-5"
      >
        <Container className="py-5">
          <Row>
            <Col xs={12} className="text-center mb-5">
              <motion.h2 className="display-4 fw-bold mb-4" variants={fadeInUp}>
                <span className="text-primary">Success</span> Stories
              </motion.h2>
              <motion.p
                className="lead text-muted mx-auto"
                style={{ maxWidth: '800px' }}
                variants={fadeInUp}
              >
                Hear from our winners and participants who transformed their ideas into reality
              </motion.p>
            </Col>
          </Row>
          <motion.div variants={staggerContainer} initial="hidden" animate={storiesInView ? "visible" : "hidden"}>
            <Row className="g-4">
              {[
                {
                  name: "Arjun Sharma",
                  achievement: "Winner - AI Robotics Challenge 2023",
                  quote: "RoboHub gave me the platform to showcase my AI-powered robot. The competition was intense but incredibly rewarding!",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
                  prize: "₹2,50,000"
                },
                {
                  name: "Priya Patel",
                  achievement: "2nd Place - College Innovation Fair",
                  quote: "The experience was amazing! I learned so much and made connections that helped me land my dream job.",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
                  prize: "₹1,00,000"
                },
                {
                  name: "Rahul Kumar",
                  achievement: "Best Innovation - Open Category",
                  quote: "RoboHub competitions pushed me to think outside the box. Now I'm running my own robotics startup!",
                  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
                  prize: "₹1,50,000"
                }
              ].map((story, index) => (
                <Col key={index} lg={4} md={6}>
                  <motion.div
                    className="card card-custom h-100 text-center p-4"
                    variants={index % 2 === 0 ? slideInLeft : slideInRight}
                  >
                    <div className="card-body">
                      <img
                        src={story.image}
                        alt={story.name}
                        className="rounded-circle mb-3 mx-auto"
                        width="100"
                        height="100"
                        style={{ objectFit: 'cover', border: '4px solid #667eea' }}
                      />
                      <h5 className="fw-bold mb-2">{story.name}</h5>
                      <p className="text-primary fw-semibold small mb-3">{story.achievement}</p>
                      <p className="text-muted mb-3 fst-italic">"{story.quote}"</p>
                      <div className="badge bg-success fs-6 px-3 py-2">
                        Won {story.prize}
                      </div>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </motion.section>

      {/* Statistics Section */}
      <motion.section
        ref={statsRef}
        initial="hidden"
        animate={statsInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-5 bg-light"
      >
        <Container className="py-5">
          <motion.div className="text-center mb-5" variants={fadeInUp}>
            <motion.h2 className="display-4 fw-bold mb-4" variants={fadeInUp}>
              Our <span className="gradient-text">Impact</span>
            </motion.h2>
            <motion.p
              className="lead text-muted mx-auto"
              style={{ maxWidth: '600px' }}
              variants={fadeInUp}
            >
              Numbers that speak for our growing community
            </motion.p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" animate={statsInView ? "visible" : "hidden"}>
            <Row className="g-4 text-center">
              {[
                { number: "5000+", label: "Active Participants", icon: "👥", color: "primary" },
                { number: "250+", label: "Competitions Hosted", icon: "🏆", color: "success" },
                { number: "₹50L+", label: "Prize Money Distributed", icon: "💰", color: "warning" },
                { number: "150+", label: "Partner Institutions", icon: "🏢", color: "info" },
                { number: "95%", label: "Participant Satisfaction", icon: "⭐", color: "danger" },
                { number: "24/7", label: "Community Support", icon: "🤝", color: "dark" }
              ].map((stat, index) => (
                <Col key={index} lg={2} md={4} col={6}>
                  <motion.div
                    className="stat-card p-4 h-100"
                    variants={scaleIn}
                  >
                    <div className="stat-icon mb-3" style={{ fontSize: '3rem' }}>
                      {stat.icon}
                    </div>
                    <div className={`h2 fw-bold text-${stat.color} mb-2 counter-number`}>
                      {stat.number}
                    </div>
                    <div className="text-muted fw-semibold">{stat.label}</div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </motion.section>

      {/* Featured Competitions Section */}
      <motion.section
        ref={competitionsRef}
        initial="hidden"
        animate={competitionsInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-5"
      >
        <Container className="py-5">
          <motion.div className="text-center mb-5" variants={fadeInUp}>
            <motion.h2 className="display-4 fw-bold mb-4" variants={fadeInUp}>
              <span className="text-danger">Featured</span> Competitions
            </motion.h2>
            <motion.p
              className="lead text-muted mx-auto"
              style={{ maxWidth: '800px' }}
              variants={fadeInUp}
            >
              Don't miss out on these exciting upcoming competitions
            </motion.p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" animate={competitionsInView ? "visible" : "hidden"}>
            <Row className="g-4">
              {[
                {
                  title: "AI Robotics Championship 2024",
                  date: "March 15, 2024",
                  prize: "₹5,00,000",
                  participants: "500+ Teams",
                  image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop",
                  category: "IT Professional",
                  featured: true
                },
                {
                  title: "College Innovation Expo",
                  date: "April 20, 2024",
                  prize: "₹2,00,000",
                  participants: "300+ Teams",
                  image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop",
                  category: "College",
                  featured: false
                },
                {
                  title: "Open Robotics Hackathon",
                  date: "May 10, 2024",
                  prize: "₹3,00,000",
                  participants: "400+ Teams",
                  image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop",
                  category: "Open",
                  featured: false
                }
              ].map((competition, index) => (
                <Col key={index} lg={4} md={6}>
                  <motion.div
                    className={`card card-custom h-100 competition-card ${competition.featured ? 'featured-card' : ''}`}
                    variants={index % 2 === 0 ? slideInLeft : slideInRight}
                  >
                    <div className="position-relative overflow-hidden">
                      <img
                        src={competition.image}
                        alt={competition.title}
                        className="card-img-top"
                        style={{ height: '200px', objectFit: 'cover' }}
                      />
                      {competition.featured && (
                        <div className="position-absolute top-0 start-0 m-3">
                          <span className="badge bg-danger fs-6 px-3 py-2 rounded-pill pulse-badge">
                            🔥 Featured
                          </span>
                        </div>
                      )}
                      <div className="position-absolute top-0 end-0 m-3">
                        <span className="badge bg-success fs-6 px-3 py-2 rounded-pill">
                          {competition.prize}
                        </span>
                      </div>
                    </div>
                    <div className="card-body p-4">
                      <h5 className="card-title fw-bold mb-3">{competition.title}</h5>
                      <div className="mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="text-muted small">📅 {competition.date}</span>
                          <span className="badge bg-primary">{competition.category}</span>
                        </div>
                        <div className="text-muted small">👥 {competition.participants}</div>
                      </div>
                      <motion.div className="d-grid" whileHover="hover" variants={buttonHover}>
                        <Link to="/participate" className="btn btn-primary-custom">
                          Register Now
                        </Link>
                      </motion.div>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
          <motion.div
            className="text-center mt-5"
            whileHover="hover"
            variants={buttonHover}
          >
            <Link to="/participate" className="btn btn-outline-primary btn-lg px-5 py-3">
              View All Competitions <FaArrowRight className="ms-2" />
            </Link>
          </motion.div>
        </Container>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        ref={ctaRef}
        initial="hidden"
        animate={ctaInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-5 bg-gradient-dark text-white text-center"
      >
        <Container className="py-5">
          <motion.h2 className="display-4 fw-bold mb-4" variants={fadeInUp}>
            Ready to Start Your Innovation Journey?
          </motion.h2>
          <motion.p
            className="lead mb-5 mx-auto"
            style={{ maxWidth: '600px', opacity: '0.9' }}
            variants={fadeInUp}
          >
            Join thousands of innovators who have already started their robotics journey. Your next breakthrough awaits!
          </motion.p>
          <motion.div whileHover="hover" variants={buttonHover}>
            <Link to="/participate" className="btn btn-warning-custom btn-lg px-5 py-3">
              Participate Now <FaArrowRight className="ms-2" />
            </Link>
          </motion.div>
        </Container>
      </motion.section>
    </div>
  );
};

export default Home;