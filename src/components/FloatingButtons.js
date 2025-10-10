import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { IoIosArrowUp } from "react-icons/io";

const FloatingButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();

  // Check if current page is user page (not admin or auth)
  const isUserPage = !location.pathname.startsWith('/admin') &&
    !location.pathname.includes('/login') &&
    !location.pathname.includes('/signup') &&
    !location.pathname.includes('/verify-otp');

  // Handle scroll to show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };

    const handleResize = () => {
      // Force re-render on resize for responsive button sizes
      setShowScrollTop(prev => prev);
    };

    if (isUserPage) {
      window.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [isUserPage]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isUserPage) return null;

  return (
    <>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/917668038069?text=Hi! I need help with robotics competitions"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        style={{
          position: "fixed",
          bottom: showScrollTop ? "80px" : "15px",
          right: window.innerWidth <= 768 ? "15px" : "20px",
          backgroundColor: "#25D366",
          color: "white",
          borderRadius: "50%",
          width: window.innerWidth <= 768 ? "50px" : "60px",
          height: window.innerWidth <= 768 ? "50px" : "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textDecoration: "none",
          boxShadow: "0 4px 15px rgba(37, 211, 102, 0.4)",
          zIndex: 1000,
          transition: "all 0.3s ease",
          animation: "pulse 2s infinite"
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = "scale(1.1)";
          e.target.style.boxShadow = "0 6px 20px rgba(37, 211, 102, 0.6)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "scale(1)";
          e.target.style.boxShadow = "0 4px 15px rgba(37, 211, 102, 0.4)";
        }}
      >
        <FaWhatsapp size={window.innerWidth <= 768 ? 24 : 30} />
      </a>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="scroll-to-top"
          style={{
            position: "fixed",
            bottom: "15px",
            right: window.innerWidth <= 768 ? "15px" : "20px",
            backgroundColor: "#667eea",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: window.innerWidth <= 768 ? "50px" : "60px",
            height: window.innerWidth <= 768 ? "50px" : "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
            zIndex: 1000,
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.1)";
            e.target.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)";
            e.target.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)";
          }}
        >
          <IoIosArrowUp size={window.innerWidth <= 768 ? 20 : 24} />
        </button>
      )}

      <style jsx>{`
        @keyframes pulse {
          0% {
            box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
          }
          50% {
            box-shadow: 0 4px 15px rgba(37, 211, 102, 0.6), 0 0 0 10px rgba(37, 211, 102, 0.1);
          }
          100% {
            box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
          }
        }
      `}</style>
    </>
  );
};

export default FloatingButtons;