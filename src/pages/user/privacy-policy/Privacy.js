import React, { useEffect } from 'react';
import { FaShieldAlt, FaLock, FaUserShield, FaDatabase, FaCookie, FaEnvelope } from 'react-icons/fa';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const privacyPoints = [
    {
      icon: FaDatabase,
      title: 'Data Collection',
      description: 'We collect only necessary information for competition registration and platform functionality.'
    },
    {
      icon: FaLock,
      title: 'Data Security',
      description: 'Your data is encrypted and stored securely using industry-standard security measures.'
    },
    {
      icon: FaUserShield,
      title: 'Privacy Protection',
      description: 'We never share your personal information with third parties without your explicit consent.'
    },
    {
      icon: FaCookie,
      title: 'Cookie Usage',
      description: 'We use cookies to enhance your experience and provide personalized content.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-primary text-white py-5">
        <div className="container py-5">
          <div className="text-center">
            <div className="icon-circle bg-white bg-opacity-20 mb-4">
              <FaShieldAlt className="text-white" size={50} />
            </div>
            <h1 className="display-3 fw-bold mb-4 fade-in-up">Privacy Policy</h1>
            <p className="lead mb-0 mx-auto fade-in-up" style={{maxWidth: '800px', opacity: '0.9'}}>
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
            <p className="mt-3 opacity-75">Last updated: March 2024</p>
          </div>
        </div>
      </section>

      {/* Privacy Overview */}
      <section className="py-5">
        <div className="container py-4">
          <div className="row g-4">
            {privacyPoints.map((point, index) => {
              const IconComponent = point.icon;
              return (
                <div key={index} className="col-lg-3 col-md-6">
                  <div className="card card-custom h-100 text-center p-4 bounce-in" style={{animationDelay: `${index * 0.1}s`}}>
                    <div className="card-body">
                      <div className="icon-circle bg-primary bg-opacity-10 mb-4">
                        <IconComponent className="text-primary" size={30} />
                      </div>
                      <h5 className="fw-bold mb-3">{point.title}</h5>
                      <p className="text-muted small">{point.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Privacy Policy */}
      <section className="py-5 bg-light">
        <div className="container py-4">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="card card-custom p-4 border-0">
                <div className="card-body">
                  <h2 className="h3 fw-bold mb-4">Detailed Privacy Policy</h2>
                  
                  <div className="mb-5">
                    <h3 className="h5 fw-bold mb-3 text-primary">1. Information We Collect</h3>
                    <p className="text-muted mb-3">
                      We collect information you provide directly to us, such as when you:
                    </p>
                    <ul className="text-muted">
                      <li>Register for competitions</li>
                      <li>Create an account on our platform</li>
                      <li>Contact us for support</li>
                      <li>Subscribe to our newsletter</li>
                      <li>Participate in surveys or feedback forms</li>
                    </ul>
                    <p className="text-muted">
                      This may include your name, email address, phone number, educational institution, 
                      and competition-related information.
                    </p>
                  </div>

                  <div className="mb-5">
                    <h3 className="h5 fw-bold mb-3 text-primary">2. How We Use Your Information</h3>
                    <p className="text-muted mb-3">
                      We use the information we collect to:
                    </p>
                    <ul className="text-muted">
                      <li>Process competition registrations and manage events</li>
                      <li>Communicate with you about competitions and updates</li>
                      <li>Provide customer support and respond to inquiries</li>
                      <li>Improve our platform and services</li>
                      <li>Send promotional materials (with your consent)</li>
                      <li>Ensure platform security and prevent fraud</li>
                    </ul>
                  </div>

                  <div className="mb-5">
                    <h3 className="h5 fw-bold mb-3 text-primary">3. Information Sharing</h3>
                    <p className="text-muted mb-3">
                      We do not sell, trade, or otherwise transfer your personal information to third parties, except:
                    </p>
                    <ul className="text-muted">
                      <li>With your explicit consent</li>
                      <li>To competition partners for event management purposes</li>
                      <li>To comply with legal obligations</li>
                      <li>To protect our rights and safety</li>
                      <li>In connection with a business transfer or merger</li>
                    </ul>
                  </div>

                  <div className="mb-5">
                    <h3 className="h5 fw-bold mb-3 text-primary">4. Data Security</h3>
                    <p className="text-muted">
                      We implement appropriate technical and organizational measures to protect your personal 
                      information against unauthorized access, alteration, disclosure, or destruction. This includes:
                    </p>
                    <ul className="text-muted">
                      <li>SSL encryption for data transmission</li>
                      <li>Secure servers and databases</li>
                      <li>Regular security audits and updates</li>
                      <li>Access controls and authentication</li>
                      <li>Employee training on data protection</li>
                    </ul>
                  </div>

                  <div className="mb-5">
                    <h3 className="h5 fw-bold mb-3 text-primary">5. Cookies and Tracking</h3>
                    <p className="text-muted">
                      We use cookies and similar technologies to enhance your experience on our platform. 
                      Cookies help us remember your preferences, analyze site traffic, and provide personalized content. 
                      You can control cookie settings through your browser preferences.
                    </p>
                  </div>

                  <div className="mb-5">
                    <h3 className="h5 fw-bold mb-3 text-primary">6. Your Rights</h3>
                    <p className="text-muted mb-3">
                      You have the right to:
                    </p>
                    <ul className="text-muted">
                      <li>Access your personal information</li>
                      <li>Correct inaccurate or incomplete data</li>
                      <li>Delete your account and personal information</li>
                      <li>Opt-out of marketing communications</li>
                      <li>Data portability</li>
                      <li>Lodge a complaint with supervisory authorities</li>
                    </ul>
                  </div>

                  <div className="mb-5">
                    <h3 className="h5 fw-bold mb-3 text-primary">7. Data Retention</h3>
                    <p className="text-muted">
                      We retain your personal information only as long as necessary to fulfill the purposes 
                      outlined in this policy, comply with legal obligations, resolve disputes, and enforce agreements. 
                      Competition data may be retained for historical and statistical purposes.
                    </p>
                  </div>

                  <div className="mb-5">
                    <h3 className="h5 fw-bold mb-3 text-primary">8. Children's Privacy</h3>
                    <p className="text-muted">
                      Our platform is not intended for children under 13 years of age. We do not knowingly 
                      collect personal information from children under 13. If you are a parent or guardian and 
                      believe your child has provided us with personal information, please contact us.
                    </p>
                  </div>

                  <div className="mb-5">
                    <h3 className="h5 fw-bold mb-3 text-primary">9. Changes to This Policy</h3>
                    <p className="text-muted">
                      We may update this privacy policy from time to time. We will notify you of any changes 
                      by posting the new policy on this page and updating the "Last updated" date. 
                      We encourage you to review this policy periodically.
                    </p>
                  </div>

                  <div className="alert alert-info border-0">
                    <div className="d-flex align-items-center">
                      <FaEnvelope className="text-info me-3" size={24} />
                      <div>
                        <h6 className="fw-bold mb-1">Questions or Concerns?</h6>
                        <p className="mb-0 small">
                          If you have any questions about this privacy policy or our data practices, 
                          please contact us at <strong>privacy@robohub.com</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-5 bg-gradient-success text-white text-center">
        <div className="container py-4">
          <h2 className="h3 fw-bold mb-3">Need More Information?</h2>
          <p className="mb-4 opacity-90">
            Our privacy team is here to help answer any questions you may have.
          </p>
          <a href="mailto:privacy@robohub.com" className="btn btn-warning-custom btn-lg">
            Contact Privacy Team
          </a>
        </div>
      </section>
    </div>
  );
};

export default Privacy;