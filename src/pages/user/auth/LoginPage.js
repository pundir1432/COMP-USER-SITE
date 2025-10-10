import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authImg } from '../../../assets/files';
import { ButtonLoading } from '../../../helpers/loading/Loaders';
import { logo } from '../../../assets/files';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, sendOtp } from '../../../redux/user/auth/authThunk';
import { resetAuth } from '../../../redux/user/auth/authSlice';
import { FaRobot, FaPhone, FaArrowRight, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
const LoginPage = () => {
    const [loginType, setLoginType] = useState('email'); // 'email' or 'phone'
    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const { error, user, otp, userAuthLoading } = useSelector((state) => state?.userAuth)
    const [showAlert, setShowAlert] = useState(false);
    const store = useSelector((state) => state?.userAuth)
    const navigate = useNavigate();
    const dispatch = useDispatch()
    const location = useLocation();
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loginType === 'phone') {
            // Handle phone/password login
            const cleanedPhone = formData.phone.replace(/\D/g, '').slice(0, 10);
            dispatch(loginUser({ 
                phone: cleanedPhone, 
                password: formData.password 
            }));
        } else {
            // Handle email/password login
            dispatch(loginUser({ 
                email: formData.email, 
                password: formData.password 
            }));
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        if (error) {
            setShowAlert(true);
            const timer = setTimeout(() => setShowAlert(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [error]);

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
                                    <h2 className="fw-bold mb-2" style={{ color: "#2d3436" }}>Welcome Back</h2>
                                    <p className="text-muted">Sign in to continue your robotics journey</p>
                                </div>

                                <Form onSubmit={handleSubmit}>
                                    {showAlert && (
                                        <Alert variant="danger" className="border-0 rounded-3">
                                            {error}
                                        </Alert>
                                    )}
                                    
                                    {/* Login Type Toggle */}
                                    <div className="d-flex justify-content-center mb-4">
                                        <div className="btn-group" role="group">
                                            <button
                                                type="button"
                                                className={`btn ${loginType === 'email' ? 'btn-primary' : 'btn-outline-primary'} rounded-start-pill`}
                                                style={{
                                                    background: loginType === 'email' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                                                    border: '2px solid #667eea',
                                                    color: loginType === 'email' ? 'white' : '#667eea'
                                                }}
                                                onClick={() => setLoginType('email')}
                                            >
                                                <FaEnvelope className="me-2" /> Email
                                            </button>
                                            <button
                                                type="button"
                                                className={`btn ${loginType === 'phone' ? 'btn-primary' : 'btn-outline-primary'} rounded-end-pill`}
                                                style={{
                                                    background: loginType === 'phone' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                                                    border: '2px solid #667eea',
                                                    color: loginType === 'phone' ? 'white' : '#667eea'
                                                }}
                                                onClick={() => setLoginType('phone')}
                                            >
                                                <FaPhone className="me-2" /> Phone
                                            </button>
                                        </div>
                                    </div>
                                    
                                    {loginType === 'email' ? (
                                        <>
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
                                            <Form.Group className="mb-4">
                                                <Form.Label className="fw-semibold mb-2" style={{ color: "#2d3436" }}>
                                                    Password
                                                </Form.Label>
                                                <div className="position-relative">
                                                    <FaLock className="position-absolute" style={{ left: "15px", top: "50%", transform: "translateY(-50%)", color: "#667eea" }} />
                                                    <Form.Control
                                                        type={showPassword ? "text" : "password"}
                                                        name="password"
                                                        placeholder="Enter your password"
                                                        className="border-0 py-3 ps-5 pe-5"
                                                        style={{ 
                                                            borderRadius: "15px", 
                                                            backgroundColor: "#f8f9fa",
                                                            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                                                            fontSize: "16px"
                                                        }}
                                                        value={formData.password}
                                                        onChange={handleChange}
                                                        required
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
                                        </>
                                    ) : (
                                        <>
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
                                            <Form.Group className="mb-4">
                                                <Form.Label className="fw-semibold mb-2" style={{ color: "#2d3436" }}>
                                                    Password
                                                </Form.Label>
                                                <div className="position-relative">
                                                    <FaLock className="position-absolute" style={{ left: "15px", top: "50%", transform: "translateY(-50%)", color: "#667eea" }} />
                                                    <Form.Control
                                                        type={showPassword ? "text" : "password"}
                                                        name="password"
                                                        placeholder="Enter your password"
                                                        className="border-0 py-3 ps-5 pe-5"
                                                        style={{ 
                                                            borderRadius: "15px", 
                                                            backgroundColor: "#f8f9fa",
                                                            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                                                            fontSize: "16px"
                                                        }}
                                                        value={formData.password}
                                                        onChange={handleChange}
                                                        required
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
                                        </>
                                    )}

                                    <Button
                                        type="submit"
                                        className="w-100 border-0 py-3 rounded-pill fw-semibold"
                                        disabled={userAuthLoading}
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
                                                Login <FaArrowRight className="ms-2" />
                                            </>
                                        )}
                                    </Button>
                                </Form>

                                <div className="text-center mt-4">
                                    <p className="text-muted mb-0">
                                        New to RoboHub? 
                                        <Link to="/signup" className="text-decoration-none fw-semibold" style={{ color: "#667eea" }}>
                                            Create Account
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default LoginPage;
