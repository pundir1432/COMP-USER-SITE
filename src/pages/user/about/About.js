import React, { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaRobot, FaCog, FaMicrochip, FaUsers, FaTrophy, FaGraduationCap, FaLightbulb, FaHandshake } from 'react-icons/fa';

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
    { icon: FaUsers, number: '5000+', label: 'Active Participants' },
    { icon: FaTrophy, number: '200+', label: 'Competitions Hosted' },
    { icon: FaGraduationCap, number: '150+', label: 'Educational Institutions' },
    { icon: FaHandshake, number: '50+', label: 'Industry Partners' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-primary text-white py-4 py-md-5" style={{ marginTop: '70px' }}>
        <Container className="py-3 py-md-5">
          <Row className="align-items-center g-4">
            <Col xs={12} lg={6} className="text-center text-lg-start">
              <h1 className="display-4 display-md-3 fw-bold mb-3 mb-md-4 fade-in-up px-2">About RoboHub</h1>
              <p className="lead mb-3 mb-md-4 fade-in-up px-2" style={{animationDelay: '0.2s'}}>
                Empowering the next generation of innovators through robotics competitions and technology challenges.
              </p>
              <div className="d-flex gap-3 gap-md-4 justify-content-center justify-content-lg-start fade-in-up" style={{animationDelay: '0.4s'}}>
                <div className="text-center">
                  <div className="h4 h-md-3 fw-bold mb-0">2019</div>
                  <small className="opacity-75">Founded</small>
                </div>
                <div className="text-center">
                  <div className="h4 h-md-3 fw-bold mb-0">5+</div>
                  <small className="opacity-75">Years Experience</small>
                </div>
                <div className="text-center">
                  <div className="h4 h-md-3 fw-bold mb-0">25+</div>
                  <small className="opacity-75">Cities</small>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={6} className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop" 
                alt="Robotics Innovation" 
                className="img-fluid rounded-4 shadow-lg fade-in-up"
                style={{animationDelay: '0.3s', maxHeight: '400px', objectFit: 'cover'}}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-4 py-md-5">
        <Container className="py-3 py-md-4">
          <Row className="g-3 g-md-5">
            <Col xs={12} lg={6}>
              <div className="card card-custom h-100 p-3 p-md-4 border-0 bg-light">
                <div className="card-body">
                  <div className="icon-circle bg-primary bg-opacity-10 mb-3 mb-md-4">
                    <FaLightbulb className="text-primary" size={window.innerWidth <= 768 ? 30 : 40} />
                  </div>
                  <h3 className="h5 h-md-4 fw-bold mb-3">Our Mission</h3>
                  <p className="text-muted mb-0 small">
                    To democratize robotics education and create a platform where innovators from all backgrounds can compete, learn, and grow together. We believe in fostering creativity, technical excellence, and collaborative problem-solving through hands-on robotics challenges.
                  </p>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={6}>
              <div className="card card-custom h-100 p-3 p-md-4 border-0 bg-light">
                <div className="card-body">
                  <div className="icon-circle bg-success bg-opacity-10 mb-3 mb-md-4">
                    <FaRobot className="text-success" size={window.innerWidth <= 768 ? 30 : 40} />
                  </div>
                  <h3 className="h5 h-md-4 fw-bold mb-3">Our Vision</h3>
                  <p className="text-muted mb-0 small">
                    To become the leading platform for robotics competitions in India, inspiring a new generation of engineers, programmers, and innovators who will shape the future of technology and automation in our country and beyond.
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* What We Do */}
      <section className="py-4 py-md-5 bg-light">
        <div className="container py-3 py-md-4">
          <div className="text-center mb-4 mb-md-5">
            <h2 className="display-5 fw-bold mb-3 mb-md-4 px-2">What We Do</h2>
            <p className="lead text-muted mx-auto px-3" style={{maxWidth: '800px'}}>
              We organize comprehensive robotics competitions across multiple categories and skill levels.
            </p>
          </div>
          
          <div className="row g-3 g-md-4">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card card-custom h-100 text-center p-3 p-md-4">
                <div className="card-body">
                  <div className="icon-circle bg-info bg-opacity-10 mb-3 mb-md-4">
                    <FaCog className="text-info" size={window.innerWidth <= 768 ? 30 : 40} />
                  </div>
                  <h4 className="h6 h-md-5 fw-bold mb-3">IT Professional Competitions</h4>
                  <p className="text-muted small">
                    Advanced robotics challenges for industry professionals focusing on AI, machine learning, and autonomous systems.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card card-custom h-100 text-center p-3 p-md-4">
                <div className="card-body">
                  <div className="icon-circle bg-warning bg-opacity-10 mb-3 mb-md-4">
                    <FaGraduationCap className="text-warning" size={window.innerWidth <= 768 ? 30 : 40} />
                  </div>
                  <h4 className="h6 h-md-5 fw-bold mb-3">College Competitions</h4>
                  <p className="text-muted small">
                    Educational robotics contests designed for students to apply theoretical knowledge in practical scenarios.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card card-custom h-100 text-center p-3 p-md-4">
                <div className="card-body">
                  <div className="icon-circle bg-danger bg-opacity-10 mb-3 mb-md-4">
                    <FaMicrochip className="text-danger" size={window.innerWidth <= 768 ? 30 : 40} />
                  </div>
                  <h4 className="h6 h-md-5 fw-bold mb-3">Open Category Events</h4>
                  <p className="text-muted small">
                    Inclusive competitions open to all ages and skill levels, promoting innovation and creativity in robotics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-4 py-md-5">
        <div className="container py-3 py-md-4">
          <div className="text-center mb-4 mb-md-5">
            <h2 className="display-5 fw-bold mb-3 mb-md-4 px-2">Our Achievements</h2>
            <p className="lead text-muted px-3">
              Building India's largest robotics community
            </p>
          </div>
          
          <div className="row g-3 g-md-4 text-center">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div key={index} className="col-6 col-md-3">
                  <div className="fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                    <div className="icon-circle bg-primary bg-opacity-10 mb-2 mb-md-3">
                      <IconComponent className="text-primary" size={window.innerWidth <= 768 ? 24 : 30} />
                    </div>
                    <div className="h3 h-md-2 fw-bold text-primary mb-1 mb-md-2">{achievement.number}</div>
                    <div className="text-muted small">{achievement.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-4 py-md-5 bg-light">
        <div className="container py-3 py-md-4">
          <div className="text-center mb-4 mb-md-5">
            <h2 className="display-5 fw-bold mb-3 mb-md-4 px-2">Meet Our Team</h2>
            <p className="lead text-muted px-3">
              Passionate experts dedicated to advancing robotics education
            </p>
          </div>
          
          <div className="row g-3 g-md-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-12 col-sm-6 col-lg-3">
                <div className="card card-custom h-100 text-center p-3 p-md-4 bounce-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="card-body">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="rounded-circle mb-3"
                      width={window.innerWidth <= 768 ? "80" : "100"}
                      height={window.innerWidth <= 768 ? "80" : "100"}
                      style={{objectFit: 'cover'}}
                    />
                    <h5 className="h6 fw-bold mb-1">{member.name}</h5>
                    <p className="text-primary fw-semibold mb-2 mb-md-3 small">{member.role}</p>
                    <p className="text-muted small">{member.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-4 py-md-5 bg-gradient-success text-white text-center">
        <div className="container py-3 py-md-4">
          <h2 className="display-5 fw-bold mb-3 mb-md-4 px-2">Join Our Innovation Journey</h2>
          <p className="lead mb-3 mb-md-4 mx-auto px-3" style={{maxWidth: '600px', opacity: '0.9'}}>
            Be part of India's most exciting robotics community. Start your innovation journey today!
          </p>
          <div className="d-flex flex-column flex-sm-row gap-2 gap-sm-3 justify-content-center px-3">
            <a href="/participate" className="btn btn-warning-custom btn-lg w-100 w-sm-auto">
              Start Participating
            </a>
            <a href="/enquiry" className="btn btn-secondary-custom btn-lg w-100 w-sm-auto">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;