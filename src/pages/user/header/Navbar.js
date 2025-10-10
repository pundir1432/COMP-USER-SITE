import { logo } from '../../../assets/files';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Dropdown } from 'react-bootstrap';
import { FaChevronDown, FaChevronUp, FaHeadphones, FaRegUserCircle, FaBars, FaRobot, FaTimes } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../../../redux/user/auth/authSlice';
import { IoTennisballOutline } from 'react-icons/io5';
import { Avatar } from '@mui/material';
import { getUserFromSession, isUserAuthenticated } from '../../../helpers/api/apiCore';
import { MdOutlineDateRange, MdSportsTennis } from "react-icons/md";
import { IoIosLogOut } from 'react-icons/io';
import { PiRanking } from "react-icons/pi";
import { getUserProfile } from '../../../redux/user/auth/authThunk';

const Navbar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userData, setUserData] = useState(null);
    const store = useSelector((state) => state?.userAuth);
    const User = useSelector((state) => state?.userAuth)
    const clubData = useSelector((state) => state?.userClub?.clubData?.data?.courts[0]) || [];
    let token = isUserAuthenticated()
    const logo = JSON.parse(localStorage.getItem("logo"));
    
    // Scroll to top when route changes
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [location.pathname]);
    
    useEffect(() => {
        if (store?.user?.status === '200' && store?.user?.response?.user) {
            setUserData(store.user.response.user);
        } else {
            const userLocal = localStorage.getItem('comp_user');
            if (userLocal) {
                try {
                    const parsedData = JSON.parse(userLocal);
                    setUserData(parsedData);
                } catch (error) {
                    console.error('Error parsing user data from localStorage:', error);
                    setUserData(null);
                }
            } else {
                setUserData(null);
            }
        }

        const updateUserData = () => {
            const userLocal = localStorage.getItem('comp_user');
            if (userLocal) {
                try {
                    const parsedData = JSON.parse(userLocal);
                    setUserData(parsedData);
                } catch (error) {
                    console.error('Error parsing user data from localStorage:', error);
                    setUserData(null);
                }
            } else {
                setUserData(null);
            }
        };

        window.addEventListener('storage', updateUserData);

        return () => {
            window.removeEventListener('storage', updateUserData);
        };
    }, [store?.user?.status, store?.user?.response?.user,]);

    useEffect(() => {
        if (User?.token) {
            dispatch(getUserProfile())
        }
    }, [User?.token])

    return (
        <>
            <nav className="navbar navbar-expand-lg fixed-top bg-white py-2 shadow-sm">
                <div className="container-fluid px-3 px-md-4 py-1">
                    {/* Logo */}
                    <Link to="/home" style={{ textDecoration: 'none' }} className="navbar-brand d-flex align-items-center">
                        <div className="d-flex align-items-center gap-2">
                            <div 
                                className="d-flex align-items-center justify-content-center rounded-circle"
                                style={{
                                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    width: "40px",
                                    height: "40px"
                                }}
                            >
                                <FaRobot size={20} className="text-white" />
                            </div>
                            <h5 className='text-dark fw-bold m-0 d-none d-sm-block' style={{ fontFamily: "Poppins" }}>RoboHub</h5>
                            <h6 className='text-dark fw-bold m-0 d-sm-none' style={{ fontFamily: "Poppins" }}>RoboHub</h6>
                        </div>
                    </Link>

                    {/* Desktop Navigation - Hidden on mobile */}
                    <div className="d-none me-auto d-lg-flex">
                        <ul className="navbar-nav ps-md-4 ps-0 ms-md-4 ms-0 mb-2 mb-lg-0 gap-md-4">
                            <li className="nav-item">
                                <NavLink
                                    to="/home"
                                    className={`nav-link fw-medium`}
                                    style={({ isActive }) => ({
                                        color: isActive ? '#667eea' : '#374151',
                                        textDecoration: 'none',
                                        fontSize: '15px'
                                    })}
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink
                                    to="/participate"
                                    className={`nav-link fw-medium`}
                                    style={({ isActive }) => ({
                                        color: isActive ? '#667eea' : '#374151',
                                        textDecoration: 'none',
                                        fontSize: '15px'
                                    })}
                                >
                                    Participate
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink
                                    to="/about"
                                    className={`nav-link fw-medium`}
                                    style={({ isActive }) => ({
                                        color: isActive ? '#667eea' : '#374151',
                                        textDecoration: 'none',
                                        fontSize: '15px'
                                    })}
                                >
                                    About
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink
                                    to="/privacy"
                                    className={`nav-link fw-medium`}
                                    style={({ isActive }) => ({
                                        color: isActive ? '#667eea' : '#374151',
                                        textDecoration: 'none',
                                        fontSize: '15px'
                                    })}
                                >
                                    Privacy Policy
                                </NavLink>
                            </li>
                        </ul>
                    </div>

                    {/* Profile Section */}
                    <div className="d-flex">
                        {store?.user?.status === '200' || token || store?.user?.status === 200 ? (
                            <Dropdown align="end" onToggle={(isOpen) => setIsOpen(isOpen)}>
                                <Dropdown.Toggle
                                    variant="white"
                                    className="d-flex align-items-center gap-2 text-dark text-decoration-none p-0 border-0 shadow-none"
                                >
                                    {/* Profile for large screens */}
                                    <div className="d-none d-lg-flex align-items-center gap-2">
                                        <img
                                            src={User?.user?.response?.profilePic || userData?.profilePic || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                                            alt="user"
                                            className="rounded-circle"
                                            width="35"
                                            height="35"
                                            loading="lazy"
                                            style={{ objectFit: 'cover' }}
                                        />
                                        <div className="text-start">
                                            <div className="fw-semibold small">
                                                {userData?.name
                                                    ? userData.name.charAt(0).toUpperCase() + userData.name.slice(1)
                                                    : User?.user?.response?.name || 'User'}
                                            </div>
                                            <div className="text-muted" style={{ fontSize: '12px' }}>+91 {User?.user?.response?.phoneNumber || userData?.phoneNumber || 'N/A'}</div>
                                        </div>
                                        <FaChevronDown className="ms-1 text-muted" size={12} />
                                    </div>
                                </Dropdown.Toggle>

                                <Dropdown.Menu className="table-data mt-2 border-0 shadow-lg p-2 fw-medium" style={{ color: '#374151', width: "220px", borderRadius: '15px' }}>
                                    <Dropdown.Item className='mb-2 d-flex align-items-center' as={NavLink} to="/user-profile">
                                        <FaRegUserCircle size={20} style={{ minWidth: "24px" }} className="me-2" /> Profile
                                    </Dropdown.Item>

                                    <Dropdown.Item className='mb-2 d-flex align-items-center' as={NavLink} to="/my-participate">
                                        <MdOutlineDateRange size={20} style={{ minWidth: "24px" }} className="me-2" /> My Participate
                                    </Dropdown.Item>
                                    <Dropdown.Item className='mb-2 d-flex align-items-center' as={NavLink} to="/about">
                                        About Us
                                    </Dropdown.Item>
                                    <Dropdown.Item className='mb-2 d-flex align-items-center' as={NavLink} to="/privacy">
                                        Privacy Policy
                                    </Dropdown.Item>

                                    <Dropdown.Item
                                        className='mb-2 d-flex align-items-center'
                                        onClick={() => {
                                            dispatch(logoutUser());
                                            localStorage.removeItem('comp_user');
                                            localStorage.removeItem('logo');
                                            setUserData(null);
                                            navigate('/home');
                                        }}
                                    >
                                        <IoIosLogOut size={20} style={{ minWidth: "24px" }} className="me-2" /> Logout
                                    </Dropdown.Item>
                                </Dropdown.Menu>

                            </Dropdown>
                        ) : (
                            <Link to="/login" style={{ textDecoration: 'none' }}>
                                <button
                                    className="btn px-3 px-md-4 py-2 border-0 rounded-pill text-white fw-semibold"
                                    style={{
                                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                        fontSize: "14px",
                                        fontFamily: "Poppins",
                                        boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                                        transition: "all 0.3s ease"
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.transform = "translateY(-2px)";
                                        e.target.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.4)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.transform = "translateY(0)";
                                        e.target.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.3)";
                                    }}
                                >
                                    <span className="d-none d-sm-inline">Login</span>
                                    <span className="d-sm-none">Login</span>
                                </button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button 
                        className="d-lg-none btn btn-link p-0 border-0" 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        style={{ fontSize: '24px', color: '#374151' }}
                    >
                        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu-overlay ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
                <div className="mobile-menu-content">
                    <div className="mobile-menu-header">
                        <div className="d-flex align-items-center gap-2 mb-4">
                            <div className="d-flex align-items-center justify-content-center rounded-circle" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", width: "40px", height: "40px" }}>
                                <FaRobot size={20} className="text-white" />
                            </div>
                            <h5 className='text-dark fw-bold m-0'>RoboHub</h5>
                        </div>
                    </div>
                    
                    <div className="mobile-menu-links">
                        <NavLink to="/home" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Home</NavLink>
                        <NavLink to="/participate" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Participate</NavLink>
                        <NavLink to="/about" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>About</NavLink>
                        <NavLink to="/privacy" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Privacy Policy</NavLink>
                        
                        {store?.user?.status === '200' || token || store?.user?.status === 200 ? (
                            <>
                                <hr className="my-3" />
                                <div className="d-flex align-items-center gap-3 mb-3 px-3">
                                    <img src={User?.user?.response?.profilePic || userData?.profilePic || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="user" className="rounded-circle" width="40" height="40" style={{ objectFit: 'cover' }} />
                                    <div>
                                        <div className="fw-semibold">{userData?.name ? userData.name.charAt(0).toUpperCase() + userData.name.slice(1) : User?.user?.response?.name || 'User'}</div>
                                        <div className="text-muted small">+91 {User?.user?.response?.phoneNumber || userData?.phoneNumber || 'N/A'}</div>
                                    </div>
                                </div>
                                <NavLink to="/user-profile" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}><FaRegUserCircle className="me-2" /> Profile</NavLink>
                                <NavLink to="/my-participate" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}><MdOutlineDateRange className="me-2" /> My Participate</NavLink>
                                <button className="mobile-menu-link text-start w-100 border-0 bg-transparent" onClick={() => { dispatch(logoutUser()); localStorage.removeItem('comp_user'); localStorage.removeItem('logo'); setUserData(null); navigate('/home'); setMobileMenuOpen(false); }}><IoIosLogOut className="me-2" /> Logout</button>
                            </>
                        ) : (
                            <>
                                <hr className="my-3" />
                                <Link to="/login" className="btn btn-primary-custom w-100 mb-3" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;