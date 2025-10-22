import React, { useState, useEffect, useRef } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaTrophy, FaEye, FaDownload } from 'react-icons/fa';
import { motion, useInView, useAnimation } from 'framer-motion';

const MyParticipate = () => {
  const [activeTab, setActiveTab] = useState('ongoing');

  const myParticipations = {
    ongoing: [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop',
        title: 'AI Robotics Challenge 2024',
        price: '₹1500',
        winPrice: '₹1,50,000',
        status: 'Registered',
        location: 'IIT Mumbai Tech Park',
        date: '15 March 2024',
        time: '9:00 AM',
        category: 'IT',
        registrationDate: '10 Feb 2024'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
        title: 'Drone Programming Contest',
        price: '₹1200',
        winPrice: '₹1,00,000',
        status: 'Payment Pending',
        location: 'Chennai Tech Center',
        date: '12 April 2024',
        time: '10:00 AM',
        category: 'IT',
        registrationDate: '15 Feb 2024'
      }
    ],
    completed: [
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
        title: 'College Robo Soccer Cup',
        price: '₹800',
        winPrice: '₹75,000',
        status: 'Completed',
        result: '2nd Place',
        location: 'Delhi Technical University',
        date: '22 Jan 2024',
        time: '8:00 AM',
        category: 'College',
        registrationDate: '10 Jan 2024'
      }
    ],
    cancelled: [
      {
        id: 4,
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop',
        title: 'Open Innovation Hackathon',
        price: '₹2000',
        winPrice: '₹2,00,000',
        status: 'Cancelled',
        reason: 'Team member unavailable',
        location: 'Bangalore Innovation Hub',
        date: '5 Feb 2024',
        time: '4:00 PM',
        category: 'Open',
        registrationDate: '20 Jan 2024'
      }
    ]
  };

  // Animation controls
  const headerRef = useRef(null);
  const tabsRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef(null);

  const headerInView = useInView(headerRef, { amount: 0.2 });
  const tabsInView = useInView(tabsRef, { amount: 0.2 });
  const contentInView = useInView(contentRef, { amount: 0.2 });
  const statsInView = useInView(statsRef, { amount: 0.2 });

  useEffect(() => {
    window.scrollTo(0, 0);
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

  const getStatusBadge = (status, result = null) => {
    switch (status) {
      case 'Registered':
        return <span className="badge bg-success">Registered</span>;
      case 'Payment Pending':
        return <span className="badge bg-warning">Payment Pending</span>;
      case 'Completed':
        return <span className="badge bg-primary">Completed {result && `- ${result}`}</span>;
      case 'Cancelled':
        return <span className="badge bg-danger">Cancelled</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  const handleViewDetails = (eventId) => {
    alert(`Viewing details for event ID: ${eventId}`);
  };

  const handleDownloadCertificate = (eventId) => {
    alert(`Downloading certificate for event ID: ${eventId}`);
  };

  return (
    <div>
      {/* Header Section */}
      <motion.section
        ref={headerRef}
        initial="hidden"
        animate={headerInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="bg-gradient-success text-white py-5"
      >
        <div className="container py-4">
          <motion.div className="text-center" variants={staggerContainer} initial="hidden" animate={headerInView ? "visible" : "hidden"}>
            <motion.h1 className="display-4 fw-bold mb-3" variants={fadeInUp}>
              My Participations
            </motion.h1>
            <motion.p
              className="lead mb-0 mx-auto"
              style={{ maxWidth: '600px', opacity: '0.9' }}
              variants={fadeInUp}
            >
              Track your robotics competition journey and achievements
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Tabs Section */}
      <motion.section
        ref={tabsRef}
        initial="hidden"
        animate={tabsInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-4 bg-light"
      >
        <div className="container">
          <motion.ul
            className="nav nav-pills justify-content-center gap-3"
            variants={staggerContainer}
            initial="hidden"
            animate={tabsInView ? "visible" : "hidden"}
          >
            {['ongoing', 'completed', 'cancelled'].map((tab, index) => (
              <motion.li key={tab} className="nav-item" variants={slideInLeft}>
                <motion.button
                  className={`nav-link ${activeTab === tab ? 'active' : ''} px-4 py-2 rounded-pill fw-semibold`}
                  onClick={() => setActiveTab(tab)}
                  whileHover="hover"
                  variants={buttonHover}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)} ({myParticipations[tab].length})
                </motion.button>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.section>

      {/* Content Section */}
      <motion.section
        ref={contentRef}
        initial="hidden"
        animate={contentInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-5"
      >
        <div className="container">
          {myParticipations[activeTab].length === 0 ? (
            <motion.div
              className="text-center py-5"
              variants={fadeInUp}
              initial="hidden"
              animate={contentInView ? "visible" : "hidden"}
            >
              <div className="mb-4">
                <i className="fas fa-robot fa-4x text-muted"></i>
              </div>
              <h4 className="text-muted">No {activeTab} participations found</h4>
              <p className="text-muted">Start participating in robotics competitions to see them here!</p>
            </motion.div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={contentInView ? "visible" : "hidden"}
            >
              <div className="row g-4">
                {myParticipations[activeTab].map((event, index) => (
                  <div key={event.id} className="col-lg-6 col-xl-4">
                    <motion.div
                      className="card card-custom h-100"
                      variants={index % 2 === 0 ? slideInLeft : slideInRight}
                    >
                      <div className="position-relative overflow-hidden">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="card-img-top"
                          style={{ height: '200px' }}
                        />
                        <div className="position-absolute top-0 end-0 m-3">
                          {getStatusBadge(event.status, event.result)}
                        </div>
                        <div className="position-absolute top-0 start-0 m-3">
                          <span className="badge bg-dark">{event.category}</span>
                        </div>
                      </div>
                      <div className="card-body p-4">
                        <h5 className="card-title fw-bold mb-3">{event.title}</h5>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <div>
                            <span className="h6 fw-bold text-primary mb-0">{event.price}</span>
                            <small className="text-muted ms-2">Entry Fee</small>
                          </div>
                          <div>
                            <FaTrophy className="text-warning me-1" size={14} />
                            <small className="text-muted">{event.winPrice}</small>
                          </div>
                        </div>
                        <div className="mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <FaMapMarkerAlt className="text-danger me-2" size={14} />
                            <small className="text-muted">{event.location}</small>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <FaCalendarAlt className="text-primary me-2" size={14} />
                            <small className="text-muted">{event.date}</small>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <FaClock className="text-success me-2" size={14} />
                            <small className="text-muted">{event.time}</small>
                          </div>
                          <div className="d-flex align-items-center">
                            <small className="text-muted">
                              <strong>Registered:</strong> {event.registrationDate}
                            </small>
                          </div>
                        </div>
                        {event.reason && (
                          <div className="alert alert-warning py-2 mb-3">
                            <small><strong>Reason:</strong> {event.reason}</small>
                          </div>
                        )}
                        <motion.div className="d-grid gap-2" variants={staggerContainer} initial="hidden" animate="visible">
                          <motion.button
                            onClick={() => handleViewDetails(event.id)}
                            className="btn btn-outline-primary btn-sm"
                            whileHover="hover"
                            variants={buttonHover}
                          >
                            <FaEye className="me-1" /> View Details
                          </motion.button>
                          {event.status === 'Completed' && (
                            <motion.button
                              onClick={() => handleDownloadCertificate(event.id)}
                              className="btn btn-success-custom btn-sm"
                              whileHover="hover"
                              variants={buttonHover}
                            >
                              <FaDownload className="me-1" /> Download Certificate
                            </motion.button>
                          )}
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Summary Stats */}
      <motion.section
        ref={statsRef}
        initial="hidden"
        animate={statsInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="py-5 bg-light"
      >
        <div className="container">
          <motion.div
            className="row g-4 text-center"
            variants={staggerContainer}
            initial="hidden"
            animate={statsInView ? "visible" : "hidden"}
          >
            {[
              { number: myParticipations.ongoing.length + myParticipations.completed.length, label: 'Total Participations', color: 'primary' },
              { number: myParticipations.completed.length, label: 'Completed', color: 'success' },
              { number: myParticipations.ongoing.length, label: 'Ongoing', color: 'warning' },
              { number: 1, label: 'Awards Won', color: 'info' }
            ].map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <motion.div variants={scaleIn}>
                  <div className={`h2 fw-bold text-${stat.color} mb-2`}>{stat.number}</div>
                  <div className="text-muted">{stat.label}</div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default MyParticipate;