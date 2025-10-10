import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaTrophy, FaEye, FaDownload } from 'react-icons/fa';

const MyParticipate = () => {
  const [activeTab, setActiveTab] = useState('ongoing');
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
      <section className="bg-gradient-success text-white py-5">
        <div className="container py-4">
          <div className="text-center">
            <h1 className="display-4 fw-bold mb-3 fade-in-up">My Participations</h1>
            <p className="lead mb-0 mx-auto fade-in-up" style={{maxWidth: '600px', opacity: '0.9'}}>
              Track your robotics competition journey and achievements
            </p>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-4 bg-light">
        <div className="container">
          <ul className="nav nav-pills justify-content-center gap-3">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'ongoing' ? 'active' : ''} px-4 py-2 rounded-pill fw-semibold`}
                onClick={() => setActiveTab('ongoing')}
              >
                Ongoing ({myParticipations.ongoing.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'completed' ? 'active' : ''} px-4 py-2 rounded-pill fw-semibold`}
                onClick={() => setActiveTab('completed')}
              >
                Completed ({myParticipations.completed.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'cancelled' ? 'active' : ''} px-4 py-2 rounded-pill fw-semibold`}
                onClick={() => setActiveTab('cancelled')}
              >
                Cancelled ({myParticipations.cancelled.length})
              </button>
            </li>
          </ul>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-5">
        <div className="container">
          {myParticipations[activeTab].length === 0 ? (
            <div className="text-center py-5">
              <div className="mb-4">
                <i className="fas fa-robot fa-4x text-muted"></i>
              </div>
              <h4 className="text-muted">No {activeTab} participations found</h4>
              <p className="text-muted">Start participating in robotics competitions to see them here!</p>
            </div>
          ) : (
            <div className="row g-4">
              {myParticipations[activeTab].map((event, index) => (
                <div key={event.id} className="col-lg-6 col-xl-4">
                  <div className="card card-custom h-100 bounce-in" style={{animationDelay: `${index * 0.1}s`}}>
                    <div className="position-relative overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="card-img-top"
                        style={{height: '200px'}}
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
                      
                      <div className="d-grid gap-2">
                        <button
                          onClick={() => handleViewDetails(event.id)}
                          className="btn btn-outline-primary btn-sm"
                        >
                          <FaEye className="me-1" /> View Details
                        </button>
                        {event.status === 'Completed' && (
                          <button
                            onClick={() => handleDownloadCertificate(event.id)}
                            className="btn btn-success-custom btn-sm"
                          >
                            <FaDownload className="me-1" /> Download Certificate
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Summary Stats */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-6 col-md-3">
              <div className="fade-in-up">
                <div className="h2 fw-bold text-primary mb-2">
                  {myParticipations.ongoing.length + myParticipations.completed.length}
                </div>
                <div className="text-muted">Total Participations</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="fade-in-up" style={{animationDelay: '0.1s'}}>
                <div className="h2 fw-bold text-success mb-2">{myParticipations.completed.length}</div>
                <div className="text-muted">Completed</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="fade-in-up" style={{animationDelay: '0.2s'}}>
                <div className="h2 fw-bold text-warning mb-2">{myParticipations.ongoing.length}</div>
                <div className="text-muted">Ongoing</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="fade-in-up" style={{animationDelay: '0.3s'}}>
                <div className="h2 fw-bold text-info mb-2">1</div>
                <div className="text-muted">Awards Won</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MyParticipate;