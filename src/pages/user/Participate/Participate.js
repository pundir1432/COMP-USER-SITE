import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaTrophy, FaUsers, FaFilter } from 'react-icons/fa';

const Participate = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const events = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop',
      title: 'AI Robotics Challenge 2024',
      price: 1500,
      winPrice: '₹1,50,000',
      description: 'Build intelligent robots using AI and machine learning. Compete in autonomous navigation and object recognition challenges.',
      location: 'IIT Mumbai Tech Park',
      date: '15 March 2024',
      time: '9:00 AM',
      category: 'it',
      participants: 64
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
      title: 'College Robo Soccer Cup',
      price: 800,
      winPrice: '₹75,000',
      description: 'Design and program robots to play soccer. Team-based competition for college students with exciting prizes.',
      location: 'Delhi Technical University',
      date: '22 March 2024',
      time: '8:00 AM',
      category: 'college',
      participants: 32
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
      title: 'Open Innovation Hackathon',
      price: 2000,
      winPrice: '₹2,00,000',
      description: 'Open category robotics hackathon. Build innovative solutions for real-world problems using robotics and IoT.',
      location: 'Bangalore Innovation Hub',
      date: '5 April 2024',
      time: '4:00 PM',
      category: 'open',
      participants: 128
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop',
      title: 'Drone Programming Contest',
      price: 1200,
      winPrice: '₹1,00,000',
      description: 'Program autonomous drones for complex flight patterns and obstacle avoidance. IT professionals competition.',
      location: 'Chennai Tech Center',
      date: '12 April 2024',
      time: '10:00 AM',
      category: 'it',
      participants: 48
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
      title: 'College Bot Battle Arena',
      price: 600,
      winPrice: '₹50,000',
      description: 'Build combat robots and compete in arena battles. College-level competition with safety regulations.',
      location: 'Hyderabad Engineering College',
      date: '20 April 2024',
      time: '6:00 PM',
      category: 'college',
      participants: 24
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
      title: 'Open Robotics Expo',
      price: 500,
      winPrice: '₹30,000',
      description: 'Showcase your robotics projects to industry experts. Open for all ages and skill levels with networking opportunities.',
      location: 'Pune Innovation Center',
      date: '28 April 2024',
      time: '7:00 AM',
      category: 'open',
      participants: 80
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', color: 'primary' },
    { id: 'it', name: 'IT Professionals', color: 'success' },
    { id: 'college', name: 'College Students', color: 'info' },
    { id: 'open', name: 'Open Category', color: 'warning' }
  ];

  const priceRanges = [
    { id: 'all', name: 'All Prices' },
    { id: 'below500', name: 'Below ₹500' },
    { id: '500-1000', name: '₹500 - ₹1000' },
    { id: '1000-1500', name: '₹1000 - ₹1500' },
    { id: 'above1500', name: 'Above ₹1500' }
  ];

  const filteredEvents = events.filter(event => {
    const categoryMatch = selectedCategory === 'all' || event.category === selectedCategory;
    
    let priceMatch = true;
    if (priceFilter === 'below500') priceMatch = event.price < 500;
    else if (priceFilter === '500-1000') priceMatch = event.price >= 500 && event.price <= 1000;
    else if (priceFilter === '1000-1500') priceMatch = event.price >= 1000 && event.price <= 1500;
    else if (priceFilter === 'above1500') priceMatch = event.price > 1500;
    
    return categoryMatch && priceMatch;
  });

  const handleApply = (eventId, eventTitle) => {
    alert(`Application submitted for: ${eventTitle}`);
  };

  const handleEnquiry = (eventId, eventTitle) => {
    navigate('/enquiry', {
      state: {
        eventId,
        eventTitle
      }
    });
  };

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-info text-white py-4 py-md-5" style={{ marginTop: '70px' }}>
        <Container className="py-3 py-md-5">
          <Row>
            <Col xs={12} className="text-center px-2">
              <h1 className="display-4 display-md-3 fw-bold mb-3 mb-md-4 fade-in-up">Robotics Competitions</h1>
              <p className="lead mb-0 mx-auto fade-in-up px-2" style={{maxWidth: '800px', opacity: '0.9'}}>
                Choose from IT, College, and Open category robotics competitions. Register now and showcase your innovation!
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Tabs and Filter Section */}
      <section className="py-3 py-md-4 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-8">
              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-2 gap-md-3 mb-3 mb-lg-0 px-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`btn ${
                      selectedCategory === category.id
                        ? `btn-${category.color}`
                        : 'btn-outline-secondary'
                    } btn-sm px-3 px-md-4 py-2 rounded-pill fw-semibold`}
                    style={{ fontSize: '13px' }}
                  >
                    <span className="d-none d-sm-inline">{category.name}</span>
                    <span className="d-sm-none">{category.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="d-flex align-items-center gap-2 gap-md-3 px-2">
                <button 
                  className="btn btn-outline-primary btn-sm d-lg-none"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <FaFilter className="me-1" /> Filters
                </button>
                <div className={`${showFilters ? 'd-block' : 'd-none d-lg-block'} flex-grow-1`}>
                  <select 
                    className="form-select rounded-pill"
                    value={priceFilter}
                    style={{ minWidth: '120px', boxShadow:"none", fontSize: '14px' }}
                    onChange={(e) => setPriceFilter(e.target.value)}
                  >
                    {priceRanges.map(range => (
                      <option key={range.id} value={range.id}>{range.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-4 py-md-5">
        <div className="container">
          <div className="row g-3 g-md-4">
            {filteredEvents.map((event, index) => (
              <div key={event.id} className="col-12 col-md-6 col-lg-4">
                <div className="card card-custom h-100 bounce-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="position-relative overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="card-img-top"
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="position-absolute top-0 end-0 m-2">
                      <span className="badge bg-success px-2 py-1 rounded-pill" style={{ fontSize: '0.7rem' }}>
                        <FaTrophy className="me-1" size={10} /> Win {event.winPrice}
                      </span>
                    </div>
                  </div>
                  
                  <div className="card-body p-3 p-md-4">
                    <h3 className="card-title h6 fw-bold mb-3">{event.title}</h3>
                    
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div>
                        <span className="h5 fw-bold text-primary mb-0">₹{event.price}</span>
                        <small className="text-muted ms-1 d-block d-sm-inline">Entry Fee</small>
                      </div>
                      <div className="d-flex align-items-center text-muted">
                        <FaUsers className="me-1" size={12} />
                        <small>{event.participants} Teams</small>
                      </div>
                    </div>
                    
                    <p className="card-text text-muted mb-3 mb-md-4 small" style={{ lineHeight: '1.4' }}>
                      {event.description.length > 100 ? `${event.description.substring(0, 100)}...` : event.description}
                    </p>
                    
                    <div className="mb-3 mb-md-4">
                      <div className="d-flex align-items-center mb-1">
                        <FaMapMarkerAlt className="text-danger me-2" size={12} />
                        <small className="text-muted">{event.location}</small>
                      </div>
                      <div className="d-flex align-items-center mb-1">
                        <FaCalendarAlt className="text-primary me-2" size={12} />
                        <small className="text-muted">{event.date}</small>
                      </div>
                      <div className="d-flex align-items-center">
                        <FaClock className="text-success me-2" size={12} />
                        <small className="text-muted">{event.time}</small>
                      </div>
                    </div>
                    
                    <div className="d-grid gap-2">
                      <button
                        onClick={() => handleApply(event.id, event.title)}
                        className="btn btn-primary-custom btn-sm"
                      >
                        Apply Now
                      </button>
                      <button
                        onClick={() => handleEnquiry(event.id, event.title)}
                        className="btn btn-outline-primary rounded-pill btn-sm"
                      >
                        Enquiry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-4 py-md-5 bg-light">
        <div className="container">
          <div className="row g-3 g-md-4 text-center">
            <div className="col-6 col-md-3">
              <div className="fade-in-up">
                <div className="h2 fw-bold text-primary mb-1 mb-md-2">200+</div>
                <div className="text-muted small">Competitions Hosted</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="fade-in-up" style={{animationDelay: '0.1s'}}>
                <div className="h2 fw-bold text-success mb-1 mb-md-2">5K+</div>
                <div className="text-muted small">Innovators</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="fade-in-up" style={{animationDelay: '0.2s'}}>
                <div className="h2 fw-bold text-warning mb-1 mb-md-2">₹25L+</div>
                <div className="text-muted small">Prize Money</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="fade-in-up" style={{animationDelay: '0.3s'}}>
                <div className="h2 fw-bold text-danger mb-1 mb-md-2">15+</div>
                <div className="text-muted small">Tech Categories</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Participate;