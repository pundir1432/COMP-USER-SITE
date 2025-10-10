import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaRobot, FaCog, FaMicrochip, FaPlay, FaCheckCircle } from 'react-icons/fa';

const Home = () => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const heroImages = [
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=600&fit=crop'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  return (
    <div>
      {/* Hero Section with Bootstrap Carousel */}
      <div id="heroCarousel" className="carousel slide position-relative" data-bs-ride="carousel">
        <div className="carousel-inner h-100">
          {heroImages.map((image, index) => (
            <div key={index} className={`carousel-item h-100 ${index === carouselIndex ? 'active' : ''}`}>
              <img src={image} className="d-block w-100 h-100" style={{ objectFit: 'cover' }} alt={`Hero ${index}`} />
              <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
                <div className="container">
                  <div className="row justify-content-center">
                    <div className="col-12 col-md-10 col-lg-8 text-center text-white">
                      <h1 className="display-1 fw-bold mb-3 mb-md-4 fade-in-up">
                        Build. Code. <span className="text-warning">Innovate.</span>
                      </h1>
                      <p className="lead mb-4 mb-md-5 fade-in-up px-2">
                        Participate in exciting robotics competitions and hackathons. Your journey to innovation starts here.
                      </p>
                      <div className="d-flex flex-column flex-sm-row gap-2 gap-sm-3 justify-content-center fade-in-up px-3">
                        <Link to="/participate" className="btn btn-warning-custom btn-lg w-100 w-sm-auto">
                          Participate Now <FaArrowRight className="ms-2" />
                        </Link>
                        <button className="btn btn-secondary-custom btn-lg w-100 w-sm-auto">
                          <FaPlay className="me-2" /> Watch Demo
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Indicators */}
        <div className="carousel-indicators">
          {heroImages.map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to={index}
              className={index === carouselIndex ? 'active' : ''}
              onClick={() => setCarouselIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* What is Participation Section */}
      <section className="py-4 py-md-5 bg-light">
        <div className="container py-3 py-md-5">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10">
              <div className="text-center mb-4 mb-md-5">
                <h2 className="display-4 fw-bold mb-3 mb-md-4 fade-in-up px-2">
                  What is <span className="gradient-text">Robotics Participation?</span>
                </h2>
                <p className="lead text-muted mx-auto fade-in-up px-3" style={{ maxWidth: '800px' }}>
                  Join the future of technology! Participate in robotics competitions, hackathons, and innovation challenges across IT, College, and Open categories.
                </p>
              </div>
            </div>
          </div>

          <div className="row g-3 g-md-4">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card card-custom h-100 text-center p-3 p-md-4 bounce-in">
                <div className="card-body">
                  <div className="icon-circle bg-primary bg-opacity-10 mb-3 mb-md-4">
                    <FaRobot className="text-primary" size={40} />
                  </div>
                  <h3 className="card-title h4 fw-bold mb-3">Build Robots</h3>
                  <p className="card-text text-muted">
                    Design and build innovative robots for various competitions and challenges.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <div className="card card-custom h-100 text-center p-3 p-md-4 bounce-in" style={{ animationDelay: '0.2s' }}>
                <div className="card-body">
                  <div className="icon-circle bg-success bg-opacity-10 mb-3 mb-md-4">
                    <FaCog className="text-success" size={40} />
                  </div>
                  <h3 className="card-title h4 fw-bold mb-3">Code & Program</h3>
                  <p className="card-text text-muted">
                    Develop algorithms and program robots to perform complex tasks and challenges.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <div className="card card-custom h-100 text-center p-3 p-md-4 bounce-in" style={{ animationDelay: '0.4s' }}>
                <div className="card-body">
                  <div className="icon-circle bg-info bg-opacity-10 mb-3 mb-md-4">
                    <FaMicrochip className="text-info" size={40} />
                  </div>
                  <h3 className="card-title h4 fw-bold mb-3">Innovate Tech</h3>
                  <p className="card-text text-muted">
                    Create cutting-edge technology solutions and compete in innovation challenges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Apply Section */}
      <section className="py-4 py-md-5">
        <div className="container py-3 py-md-5">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10">
              <div className="text-center mb-4 mb-md-5">
                <h2 className="display-4 fw-bold mb-3 mb-md-4 fade-in-up px-2">
                  How to <span className="text-success">Participate?</span>
                </h2>
                <p className="lead text-muted mx-auto fade-in-up px-3" style={{ maxWidth: '800px' }}>
                  Getting started is simple. Follow these easy steps to begin your robotics journey.
                </p>
              </div>
            </div>
          </div>

          <div className="row g-3 g-md-4">
            {[
              { step: '01', title: 'Browse Competitions', desc: 'Explore robotics competitions in IT, College, and Open categories' },
              { step: '02', title: 'Choose Category', desc: 'Select the category that matches your expertise and interest' },
              { step: '03', title: 'Register Team', desc: 'Fill registration form and pay entry fee for your team' },
              { step: '04', title: 'Build & Compete', desc: 'Develop your robot and compete for exciting prizes' }
            ].map((item, index) => (
              <div key={index} className="col-12 col-sm-6 col-lg-3">
                <div className="text-center step-item px-2">
                  <div className="step-number mx-auto mb-3 mb-md-4">
                    {item.step}
                  </div>
                  <h3 className="h5 fw-bold mb-3">{item.title}</h3>
                  <p className="text-muted px-2">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Need to Do Section */}
      <section className="py-4 py-md-5 bg-light">
        <div className="container py-3 py-md-5">
          <div className="row align-items-center g-4 g-md-5">
            <div className="col-12 col-lg-6 order-2 order-lg-1">
              <div className="px-2 px-md-0">
                <h2 className="display-4 fw-bold mb-3 mb-md-4 fade-in-up">
                  What You Need to <span className="text-danger">Prepare?</span>
                </h2>
                <div className="mb-4">
                  {[
                    'Basic knowledge of programming and robotics',
                    'Follow all competition rules and guidelines',
                    'Bring required hardware components and tools',
                    'Arrive on time for registration and events',
                    'Show good teamwork and innovation spirit',
                    'Complete registration with valid documents'
                  ].map((item, index) => (
                    <div key={index} className="d-flex align-items-start mb-3 fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                      <FaCheckCircle className="text-success me-3 flex-shrink-0 mt-1" size={18} />
                      <span className="fs-6">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="text-center text-lg-start">
                  <Link to="/participate" className="btn btn-success-custom btn-lg w-100 w-sm-auto">
                    Start Building <FaArrowRight className="ms-2" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-6 order-1 order-lg-2">
              <div className="text-center">
                <img
                  src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop"
                  alt="Robotics participation"
                  className="img-fluid rounded-4 shadow-lg fade-in-up"
                  style={{ maxHeight: '400px', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-4 fade-in-up">
              <span className="text-primary">Success</span> Stories
            </h2>
            <p className="lead text-muted mx-auto fade-in-up" style={{maxWidth: '800px'}}>
              Hear from our winners and participants who transformed their ideas into reality
            </p>
          </div>
          
          <div className="row g-4">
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
                image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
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
              <div key={index} className="col-lg-4 col-md-6">
                <div className="card card-custom h-100 text-center p-4 bounce-in" style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="card-body">
                    <img 
                      src={story.image} 
                      alt={story.name}
                      className="rounded-circle mb-3 mx-auto"
                      width="100"
                      height="100"
                      style={{objectFit: 'cover', border: '4px solid #667eea'}}
                    />
                    <h5 className="fw-bold mb-2">{story.name}</h5>
                    <p className="text-primary fw-semibold small mb-3">{story.achievement}</p>
                    <p className="text-muted mb-3 fst-italic">"{story.quote}"</p>
                    <div className="badge bg-success fs-6 px-3 py-2">
                      Won {story.prize}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-5 bg-light">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-4 fade-in-up">
              Our <span className="gradient-text">Impact</span>
            </h2>
            <p className="lead text-muted mx-auto fade-in-up" style={{maxWidth: '600px'}}>
              Numbers that speak for our growing community
            </p>
          </div>
          
          <div className="row g-4 text-center">
            {[
              { number: "5000+", label: "Active Participants", icon: "👥", color: "primary" },
              { number: "250+", label: "Competitions Hosted", icon: "🏆", color: "success" },
              { number: "₹50L+", label: "Prize Money Distributed", icon: "💰", color: "warning" },
              { number: "150+", label: "Partner Institutions", icon: "🏢", color: "info" },
              { number: "95%", label: "Participant Satisfaction", icon: "⭐", color: "danger" },
              { number: "24/7", label: "Community Support", icon: "🤝", color: "dark" }
            ].map((stat, index) => (
              <div key={index} className="col-lg-2 col-md-4 col-6">
                <div className="stat-card p-4 h-100 bounce-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="stat-icon mb-3" style={{fontSize: '3rem'}}>
                    {stat.icon}
                  </div>
                  <div className={`h2 fw-bold text-${stat.color} mb-2 counter-number`}>
                    {stat.number}
                  </div>
                  <div className="text-muted fw-semibold">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Competitions Section */}
      <section className="py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-4 fade-in-up">
              <span className="text-danger">Featured</span> Competitions
            </h2>
            <p className="lead text-muted mx-auto fade-in-up" style={{maxWidth: '800px'}}>
              Don't miss out on these exciting upcoming competitions
            </p>
          </div>
          
          <div className="row g-4">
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
                image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop",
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
              <div key={index} className="col-lg-4 col-md-6">
                <div className={`card card-custom h-100 competition-card bounce-in ${competition.featured ? 'featured-card' : ''}`} style={{animationDelay: `${index * 0.2}s`}}>
                  <div className="position-relative overflow-hidden">
                    <img
                      src={competition.image}
                      alt={competition.title}
                      className="card-img-top"
                      style={{height: '200px', objectFit: 'cover'}}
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
                    <div className="d-grid">
                      <Link to="/participate" className="btn btn-primary-custom">
                        Register Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-5">
            <Link to="/participate" className="btn btn-outline-primary btn-lg px-5 py-3">
              View All Competitions <FaArrowRight className="ms-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-gradient-dark text-white text-center">
        <div className="container py-5">
          <h2 className="display-4 fw-bold mb-4 fade-in-up">Ready to Start Your Innovation Journey?</h2>
          <p className="lead mb-5 mx-auto fade-in-up" style={{ maxWidth: '600px', opacity: '0.9' }}>
            Join thousands of innovators who have already started their robotics journey. Your next breakthrough awaits!
          </p>
          <Link to="/participate" className="btn btn-warning-custom btn-lg px-5 py-3 fade-in-up">
            Participate Now <FaArrowRight className="ms-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
