import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { ButtonLoading } from '../../../helpers/loading/Loaders';
import { useDispatch, useSelector } from 'react-redux';
import { sendOtp } from '../../../redux/user/auth/authThunk';
import { resetAuth } from '../../../redux/user/auth/authSlice';
import { FaRobot, FaUser, FaPhone, FaEnvelope, FaArrowRight, FaEye, FaEyeSlash } from 'react-icons/fa';

const SignupPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [passwordMatch, setPasswordMatch] = useState(true);

    const { error, userAuthLoading } = useSelector((state) => state?.userAuth);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, []);

    useEffect(() => {
        if (error) {
            setShowAlert(true);
            const timer = setTimeout(() => setShowAlert(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [error]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Check password match
        if (name === 'confirmPassword' || name === 'password') {
            const password = name === 'password' ? value : formData.password;
            const confirmPassword = name === 'confirmPassword' ? value : formData.confirmPassword;
            setPasswordMatch(password === confirmPassword);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (formData.password !== formData.confirmPassword) {
            setPasswordMatch(false);
            return;
        }

        const cleanedPhone = formData.phone.replace(/\D/g, '').slice(0, 10);
        dispatch(sendOtp({ 
            phoneNumber: cleanedPhone, 
            countryCode: "+91", 
            type: "Signup",
            name: formData.name,
            email: formData.email
        }))
        .unwrap()
        .then(() => {
            navigate('/verify-otp', { 
                state: { 
                    phone: formData.phone,
                    isSignup: true,
                    userData: formData
                } 
            });
            dispatch(resetAuth());
        });
    };

    return (
        <div className="auth-wrapper" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", minHeight: "100vh" }}>
            <Container fluid className="h-100 p-0">
                <Row className="g-0 h-100 align-items-center justify-content-center">
                    <Col xs={12} md={8} lg={6} xl={5}>
                        <div className="card border-0 shadow-lg" style={{ borderRadius: "20px", backgroundColor: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)" }}>
                            <div className="card-body p-5">
                                {/* Logo */}
                                <div className="text-center mb-4">
                                    <div 
                                        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                                        style={{
                                            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                            width: "80px",
                                            height: "80px"
                                        }}
                                    >
                                        <FaRobot size={40} className="text-white" />
                                    </div>
                                    <h2 className="fw-bold mb-2" style={{ color: "#2d3436" }}>Join RoboHub</h2>
                                    <p className="text-muted">Create your account and start innovating</p>
                                </div>

                                <Form onSubmit={handleSubmit}>
                                    {showAlert && (
                                        <Alert variant="danger" className="border-0 rounded-3">
                                            {error}
                                        </Alert>
                                    )}
                                    
                                    <Form.Group className="mb-3">
                                        <Form.Label className="fw-semibold mb-2" style={{ color: "#2d3436" }}>
                                            Full Name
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
                                            Email Address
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
                                            Phone Number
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

                                    <Form.Group className="mb-3">
                                        <Form.Label className="fw-semibold mb-2" style={{ color: "#2d3436" }}>
                                            Password
                                        </Form.Label>
                                        <div className="position-relative">
                                            <Form.Control
                                                type={showPassword ? "text" : "password"}
                                                name="password"
                                                placeholder="Create password"
                                                className="border-0 py-3 pe-5"
                                                style={{ 
                                                    borderRadius: "15px", 
                                                    backgroundColor: "#f8f9fa",
                                                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                                                    fontSize: "16px"
                                                }}
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                                minLength={6}
                                            />
                                            <button
                                                type="button"
                                                className="btn p-0 position-absolute"
                                                style={{ right: "15px", top: "50%", transform: "translateY(-50%)", border: "none", background: "none" }}
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                {showPassword ? <FaEyeSlash color="#667eea" /> : <FaEye color="#667eea" />}
                                            </button>
                                        </div>
                                    </Form.Group>
                                    
                                    <Form.Group className="mb-4">
                                        <Form.Label className="fw-semibold mb-2" style={{ color: "#2d3436" }}>
                                            Confirm Password
                                        </Form.Label>
                                        <div className="position-relative">
                                            <Form.Control
                                                type={showConfirmPassword ? "text" : "password"}
                                                name="confirmPassword"
                                                placeholder="Confirm password"
                                                className={`border-0 py-3 pe-5 ${!passwordMatch ? 'is-invalid' : ''}`}
                                                style={{ 
                                                    borderRadius: "15px", 
                                                    backgroundColor: "#f8f9fa",
                                                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                                                    fontSize: "16px"
                                                }}
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                required
                                            />
                                            <button
                                                type="button"
                                                className="btn p-0 position-absolute"
                                                style={{ right: "15px", top: "50%", transform: "translateY(-50%)", border: "none", background: "none" }}
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            >
                                                {showConfirmPassword ? <FaEyeSlash color="#667eea" /> : <FaEye color="#667eea" />}
                                            </button>
                                        </div>
                                        {!passwordMatch && (
                                            <div className="text-danger small mt-1">Passwords do not match</div>
                                        )}
                                    </Form.Group>

                                    <Button
                                        type="submit"
                                        className="w-100 border-0 py-3 rounded-pill fw-semibold mb-3"
                                        disabled={userAuthLoading || !passwordMatch}
                                        style={{
                                            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                            fontSize: "16px",
                                            boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                                            transition: "all 0.3s ease"
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.transform = "translateY(-2px)";
                                            e.target.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.5)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform = "translateY(0)";
                                            e.target.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)";
                                        }}
                                    >
                                        {userAuthLoading ? (
                                            <ButtonLoading color="white" />
                                        ) : (
                                            <>
                                                Create Account <FaArrowRight className="ms-2" />
                                            </>
                                        )}
                                    </Button>

                                    <div className="text-center">
                                        <p className="text-muted mb-0">
                                            Already have an account? 
                                            <Link to="/login" className="text-decoration-none fw-semibold ms-1" style={{ color: "#667eea" }}>
                                                Sign In
                                            </Link>
                                        </p>
                                    </div>
                                </Form>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default SignupPage;