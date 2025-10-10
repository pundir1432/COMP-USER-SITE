import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt, FaRobot } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-white">
      <div className="container py-4 py-md-5">
        <div className="row g-3 g-md-4">
          {/* Company Info */}
          <div className="col-12 col-md-6 col-lg-3 text-center text-md-start">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-3">
              <FaRobot className="text-warning me-2" size={20} />
              <h4 className="h5 fw-bold mb-0">RoboHub</h4>
            </div>
            <p className="text-light opacity-75 mb-3 mb-md-4 px-2 px-md-0">
              Your ultimate destination for robotics competitions and innovation challenges. Join thousands of innovators in their journey to technological excellence.
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-md-start">
              <a href="#" className="text-light opacity-75 hover-opacity-100 transition">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="text-light opacity-75 hover-opacity-100 transition">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="text-light opacity-75 hover-opacity-100 transition">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="text-light opacity-75 hover-opacity-100 transition">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-6 col-lg-2 text-center text-md-start">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">Home</Link></li>
              <li className="mb-2"><Link to="/participate" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">Participate</Link></li>
              <li className="mb-2"><Link to="/my-participate" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">My Participations</Link></li>
              <li className="mb-2"><Link to="/about" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">About Us</Link></li>
              <li className="mb-2"><Link to="/enquiry" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-6 col-md-6 col-lg-3 text-center text-md-start">
            <h6 className="fw-bold mb-3">Categories</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/participate" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">IT Professionals</Link></li>
              <li className="mb-2"><Link to="/participate" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">College Students</Link></li>
              <li className="mb-2"><Link to="/participate" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">Open Category</Link></li>
              <li className="mb-2"><Link to="/participate" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">Workshops</Link></li>
              <li className="mb-2"><Link to="/participate" className="text-light opacity-75 text-decoration-none hover-opacity-100 small">Hackathons</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-12 col-lg-4 text-center text-md-start">
            <h6 className="fw-bold mb-3">Contact Us</h6>
            <div className="mb-3">
              <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-2">
                <FaPhone className="text-primary me-2" size={14} />
                <span className="text-light opacity-75 small">+91 98765 43210</span>
              </div>
              <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-2">
                <FaEnvelope className="text-primary me-2" size={14} />
                <span className="text-light opacity-75 small">info@robohub.com</span>
              </div>
              <div className="d-flex align-items-start justify-content-center justify-content-md-start">
                <FaMapMarkerAlt className="text-primary me-2 mt-1" size={14} />
                <span className="text-light opacity-75 small text-center text-md-start">
                  123 Innovation Hub,<br />
                  Tech Park, Bangalore 560001
                </span>
              </div>
            </div>
            <div className="mt-3 mt-md-4">
              <h6 className="fw-bold mb-2 small">Newsletter</h6>
              <div className="input-group input-group-sm">
                <input type="email" className="form-control py-2" placeholder="Your email" style={{ fontSize: '14px' }} />
                <button className="btn btn-primary py-2" type="button" style={{ fontSize: '12px' }}>Subscribe</button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <hr className="my-3 my-md-4 opacity-25" />
        <div className="row align-items-center text-center text-md-start">
          <div className="col-12 col-md-6">
            <p className="text-light opacity-75 mb-2 mb-md-0 small">
              © 2024 RoboHub. All rights reserved. Built with ❤️ for innovators.
            </p>
          </div>
          <div className="col-12 col-md-6">
            <div className="d-flex justify-content-center justify-content-md-end gap-3 gap-md-4 mt-2 mt-md-0">
              <Link to="/privacy" className="text-light opacity-75 text-decoration-none small hover-opacity-100">
                Privacy Policy
              </Link>
              <Link to="/enquiry" className="text-light opacity-75 text-decoration-none small hover-opacity-100">
                Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;