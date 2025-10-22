import React, { useEffect, useState, useRef } from 'react';
import { FaCamera, FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';

const Profile = () => {
  const navigate = useNavigate();

  // Static form data
  const initialFormData = {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '9876543210',
    dob: '1995-05-15',
    location: 'Chandigarh',
    gender: 'Male',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
  };

  const [formData, setFormData] = useState(initialFormData);
  const [initialState] = useState(initialFormData);

  // Animation refs
  const formRef = useRef(null);
  const formInView = useInView(formRef, { amount: 0.2 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const changedFields = {};
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== initialState[key]) {
        changedFields[key] = formData[key];
      }
    });
    if (Object.keys(changedFields).length > 0) {
      console.log('Updated fields:', changedFields);
      alert('Profile updated successfully! (as of ' + new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ')');
    } else {
      console.log('No changes detected.');
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const buttonHover = {
    hover: { scale: 1.05, transition: { duration: 0.2 } }
  };

  return (
    <motion.div
      ref={formRef}
      initial="hidden"
      animate={formInView ? 'visible' : 'hidden'}
      variants={fadeInUp}
      className="min-h-screen bg-gray-100 py-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          variants={fadeInUp} 
          className="bg-gradient-to-r from-blue-600 to-indigo-700 h-24 rounded-t-xl mb-0"
        />
        
        {/* Form Card */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-white rounded-b-xl shadow-xl -mt-16 p-6 lg:p-8"
          variants={staggerContainer}
          initial="hidden"
          animate={formInView ? 'visible' : 'hidden'}
        >
          {/* Profile Header */}
          <motion.div 
            variants={slideInLeft} 
            className="flex flex-col lg:flex-row items-center lg:items-start gap-6 mb-8"
          >
            <div className="flex flex-col items-center lg:flex-row gap-6">
              <div className="relative">
                {formData.profileImage ? (
                  <img
                    src={formData.profileImage}
                    alt="Profile"
                    className="w-24 h-24 lg:w-28 lg:h-28 rounded-full border-4 border-white shadow-lg object-cover"
                  />
                ) : (
                  <div className="w-24 h-24 lg:w-28 lg:h-28 bg-gray-200 rounded-full flex items-center justify-center">
                    <FaUserCircle size={48} className="text-gray-400" />
                  </div>
                )}
                <label
                  htmlFor="profileImageUpload"
                  className="absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-2 cursor-pointer hover:bg-blue-700 transition-colors"
                >
                  <FaCamera className="text-white" size={16} />
                </label>
                <input
                  type="file"
                  id="profileImageUpload"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>
              
              <div className="text-center lg:text-left">
                <motion.h1 variants={fadeInUp} className="text-2xl lg:text-3xl font-bold text-gray-800 mb-1">
                  Edit Profile
                </motion.h1>
                <motion.p variants={fadeInUp} className="text-gray-600">Update your personal information</motion.p>
              </div>
            </div>
          </motion.div>

          {/* Form Inputs - Single Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Full Name */}
            <motion.div variants={slideInLeft}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </motion.div>

            {/* Email */}
            <motion.div variants={slideInRight}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </motion.div>

            {/* Phone */}
            <motion.div variants={slideInLeft}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d{0,10}$/.test(value)) {
                    if (value === '' || /^[6-9]/.test(value)) {
                      setFormData((prev) => ({ ...prev, phone: value }));
                    }
                  }
                }}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                maxLength={10}
                required
              />
            </motion.div>

            {/* Date of Birth */}
            <motion.div variants={slideInRight}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Date of Birth
              </label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </motion.div>

            {/* Location */}
            <motion.div variants={slideInLeft}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location / City
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </motion.div>

            {/* Gender */}
            <motion.div variants={slideInRight} className="lg:col-span-1">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Gender
              </label>
              <div className="space-y-2">
                {['Female', 'Male', 'Other'].map((g) => (
                  <div key={g} className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      checked={formData.gender === g}
                      onChange={handleChange}
                      className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <label className="text-sm text-gray-700 cursor-pointer">{g}</label>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Buttons - Bottom Aligned */}
          <motion.div
            className="flex flex-col sm:flex-row justify-end gap-4 mt-8 pt-6 border-t border-gray-200"
            variants={staggerContainer}
          >
            <motion.button
              type="button"
              className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              onClick={handleCancel}
              whileHover="hover"
              variants={buttonHover}
            >
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              whileHover="hover"
              variants={buttonHover}
            >
              Update Profile
            </motion.button>
          </motion.div>
        </motion.form>
      </div>
    </motion.div>
  );
};

export default Profile;