import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaRobot, FaUser, FaEnvelope, FaPhone, FaComment, FaArrowLeft, FaPaperPlane } from 'react-icons/fa';

const Enquiry = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { eventId, eventTitle } = location.state || {};
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        setTimeout(() => {
            setIsSubmitting(false);
            setShowSuccess(true);
            setTimeout(() => {
                navigate('/participate');
            }, 2000);
        }, 1000);
    };

    return (
        <div style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", minHeight: "100vh" }}>
            <Container fluid className="h-100 p-0">
                <Row className="g-0 h-100 align-items-center justify-content-center py-5">
                    <Col xs={12} md={8} lg={6} xl={5}>
                        <div className="card border-0 shadow-lg" style={{ borderRadius: "20px", backgroundColor: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)" }}>
                            <div className="card-body p-5">
                                <div className="d-flex align-items-center mb-4">
                                    <button 
                                        onClick={() => navigate('/participate')}
                                        className="btn btn-link p-0 me-3 text-decoration-none"
                                        style={{ color: "#667eea" }}
                                    >
                                        <FaArrowLeft size={20} />
                                    </button>
                                    <div className="flex-grow-1 text-center">
                                        <div 
                                            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                                            style={{
                                                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                                width: "60px",
                                                height: "60px"
                                            }}
                                        >
                                            <FaRobot size={30} className="text-white" />
                                        </div>
                                        <h2 className="fw-bold mb-2" style={{ color: "#2d3436" }}>Competition Enquiry</h2>
                                        {eventTitle && (
                                            <p className="text-muted small mb-0">
                                                Enquiry for: <strong>{eventTitle}</strong>
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {showSuccess ? (
                                    <div className="text-center py-4">
                                        <div 
                                            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                                            style={{
                                                background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
                                                width: "80px",
                                                height: "80px"
                                            }}
                                        >
                                            <FaPaperPlane size={35} className="text-white" />
                                        </div>
                                        <h3 className="fw-bold text-success mb-3">Enquiry Sent Successfully!</h3>
                                        <p className="text-muted mb-4">
                                            Thank you for your enquiry. Our team will get back to you within 24 hours.
                                        </p>
                                        <div className="spinner-border text-primary" role="status">
                                            <span className="visually-hidden">Redirecting...</span>
                                        </div>
                                        <p className="text-muted small mt-2">Redirecting to competitions...</p>
                                    </div>
                                ) : (
                                    <Form onSubmit={handleSubmit}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="fw-semibold mb-2" style={{ color: "#2d3436" }}>
                                                Full Name *
                                            </Form.Label>
                                            <div className="position-relative">
                                                <FaUser className="position-absolute" style={{ left: "15px", top: "50%", transform: "translateY(-50%)", color: "#667eea" }} />
                                                <Form.Control
                                                    type="text"
                                                    name="name"
                                                    placeholder="Enter your full name"
                                                    className="border-0 py-3 ps-5"
                                                    style={{ 
                                                        borderRadius: "15px", 
                                                        backgroundColor: "#f8f9fa",
                                                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                                                        fontSize: "16px"
                                                    }}
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label className="fw-semibold mb-2" style={{ color: "#2d3436" }}>
                                                Email Address *
                                            </Form.Label>
                                            <div className="position-relative">
                                                <FaEnvelope className="position-absolute" style={{ left: "15px", top: "50%", transform: "translateY(-50%)", color: "#667eea" }} />
                                                <Form.Control
                                                    type="email"
                                                    name="email"
                                                    placeholder="Enter your email"
                                                    className="border-0 py-3 ps-5"
                                                    style={{ 
                                                        borderRadius: "15px", 
                                                        backgroundColor: "#f8f9fa",
                                                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                                                        fontSize: "16px"
                                                    }}
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label className="fw-semibold mb-2" style={{ color: "#2d3436" }}>
                                                Phone Number *
                                            </Form.Label>
                                            <div className="position-relative">
                                                <FaPhone className="position-absolute" style={{ left: "15px", top: "50%", transform: "translateY(-50%)", color: "#667eea" }} />
                                                <Form.Control
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="Enter your phone number"
                                                    className="border-0 py-3 ps-5"
                                                    style={{ 
                                                        borderRadius: "15px", 
                                                        backgroundColor: "#f8f9fa",
                                                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                                                        fontSize: "16px"
                                                    }}
                                                    value={formData.phone}
                                                    minLength={10}
                                                    maxLength={10}
                                                    onChange={(e) => {
                                                        const value = e.target.value;
                                                        if (value === '' || /^[6-9][0-9]{0,9}$/.test(value)) {
                                                            handleChange(e);
                                                        }
                                                    }}
                                                    required
                                                />
                                            </div>
                                        </Form.Group>

                                        <Form.Group className="mb-4">
                                            <Form.Label className="fw-semibold mb-2" style={{ color: "#2d3436" }}>
                                                Your Message *
                                            </Form.Label>
                                            <div className="position-relative">
                                                <FaComment className="position-absolute" style={{ left: "15px", top: "20px", color: "#667eea" }} />
                                                <Form.Control
                                                    as="textarea"
                                                    rows={4}
                                                    name="message"
                                                    placeholder="Tell us about your enquiry, questions, or requirements..."
                                                    className="border-0 py-3 ps-5"
                                                    style={{ 
                                                        borderRadius: "15px", 
                                                        backgroundColor: "#f8f9fa",
                                                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                                                        fontSize: "16px",
                                                        resize: "none"
                                                    }}
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </Form.Group>

                                        <Button
                                            type="submit"
                                            className="w-100 border-0 py-3 rounded-pill fw-semibold mb-3"
                                            disabled={isSubmitting}
                                            style={{
                                                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                                fontSize: "16px",
                                                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                                                transition: "all 0.3s ease"
                                            }}
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                                    Sending Enquiry...
                                                </>
                                            ) : (
                                                <>
                                                    Send Enquiry <FaPaperPlane className="ms-2" />
                                                </>
                                            )}
                                        </Button>

                                        <div className="text-center">
                                            <p className="text-muted small mb-0">
                                                Need immediate assistance? Call us at 
                                                <a href="tel:+919876543210" className="text-decoration-none fw-semibold ms-1" style={{ color: "#667eea" }}>
                                                    +91 98765 43210
                                                </a>
                                            </p>
                                        </div>
                                    </Form>
                                )}
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Enquiry;