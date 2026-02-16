import { useState, FormEvent } from 'react';
import { Section } from '../Section';
import { Mail, Phone, MapPin, Check, Send, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    project_type: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');

  // Name validation function - only alphabets and spaces
  const validateName = (name: string): boolean => {
    if (!name) {
      setNameError('Name is required');
      return false;
    }
    
    // Check if name contains only alphabets and spaces
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      setNameError('Name should contain only alphabets');
      return false;
    }
    
    // Check minimum length
    if (name.trim().length < 2) {
      setNameError('Name must be at least 2 characters');
      return false;
    }
    
    setNameError('');
    return true;
  };

  // Email validation function
  const validateEmail = (email: string): boolean => {
    if (!email) {
      setEmailError('Email is required');
      return false;
    }
    
    // Standard email regex pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email address');
      return false;
    }
    
    setEmailError('');
    return true;
  };

  // Phone number validation function - Indian format
  const validatePhone = (phone: string): boolean => {
    if (!phone) return true; // Phone is optional
    
    // Remove all non-digit characters for validation
    const digitsOnly = phone.replace(/\D/g, '');
    
    // Check if it's exactly 10 digits
    if (digitsOnly.length !== 10) {
      setPhoneError('Phone number must be exactly 10 digits');
      return false;
    }
    
    // Check if first digit is between 6-9 (Indian mobile numbers)
    const firstDigit = parseInt(digitsOnly[0]);
    if (firstDigit < 6 || firstDigit > 9) {
      setPhoneError('Indian mobile numbers must start with 6, 7, 8, or 9');
      return false;
    }
    
    // Check if all digits are the same (e.g., 1111111111, 0000000000)
    const allSameDigit = /^(\d)\1{9}$/.test(digitsOnly);
    if (allSameDigit) {
      setPhoneError('Phone number cannot have all same digits');
      return false;
    }
    
    setPhoneError('');
    return true;
  };

  // Format phone number as user types (Indian format)
  const formatPhoneNumber = (value: string): string => {
    // Remove all non-digit characters
    const digitsOnly = value.replace(/\D/g, '');
    
    // Limit to 10 digits
    const limitedDigits = digitsOnly.slice(0, 10);
    
    // Format as +91 XXXXX-XXXXX
    if (limitedDigits.length <= 5) {
      return limitedDigits;
    } else {
      return `${limitedDigits.slice(0, 5)}-${limitedDigits.slice(5)}`;
    }
  };

  // Handle name input change
  const handleNameChange = (value: string) => {
    setFormData({ ...formData, name: value });
    if (value) {
      validateName(value);
    } else {
      setNameError('');
    }
  };

  // Handle email input change
  const handleEmailChange = (value: string) => {
    setFormData({ ...formData, email: value });
    if (value) {
      validateEmail(value);
    } else {
      setEmailError('');
    }
  };

  // Handle phone input change
  const handlePhoneChange = (value: string) => {
    const formatted = formatPhoneNumber(value);
    setFormData({ ...formData, phone: formatted });
    
    // Validate on change
    if (value) {
      validatePhone(formatted);
    } else {
      setPhoneError('');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Validate all fields before submission
    const isNameValid = validateName(formData.name);
    const isEmailValid = validateEmail(formData.email);
    const isPhoneValid = formData.phone ? validatePhone(formData.phone) : true;
    
    if (!isNameValid || !isEmailValid || !isPhoneValid) {
      return;
    }
    
    setSubmitting(true);

    try {
      // Send data to Google Sheets
      const googleSheetsUrl = import.meta.env.VITE_GOOGLE_SHEETS_URL;
      
      if (googleSheetsUrl) {
        await fetch(googleSheetsUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone || 'Not provided',
            project_type: formData.project_type,
            message: formData.message,
            timestamp: new Date().toISOString()
          })
        });
      }

      // Create email content
      const subject = `New Project Inquiry from ${formData.name}`;
      const body = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Project Type: ${formData.project_type}

Message:
${formData.message}

---
This inquiry was submitted through the DPS Architecture website contact form.
Timestamp: ${new Date().toLocaleString()}
      `.trim();

      // Create mailto link
      const mailtoLink = `mailto:noniseb161@codgal.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Show success message
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', project_type: '', message: '' });
      setPhoneError('');
      setNameError('');
      setEmailError('');
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      // Still show success to user as email will open
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', project_type: '', message: '' });
      setPhoneError('');
      setNameError('');
      setEmailError('');
      setTimeout(() => setSubmitted(false), 5000);
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Office Location',
      content: ['123 Design Street', 'Creative District', 'New York, NY 10001'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: ['+1 (555) 123-4567'],
      color: 'from-green-500 to-green-600',
      link: 'tel:+15551234567'
    },
    {
      icon: Mail,
      title: 'Email',
      content: ['noniseb161@codgal.com'],
      color: 'from-purple-500 to-purple-600',
      link: 'mailto:noniseb161@codgal.com'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      content: ['Mon-Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM', 'Sun: Closed'],
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <Section id="contact" background="white" padding="xl" className="relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1 space-y-6"
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group bg-white rounded-2xl p-6 shadow-luxury hover:shadow-luxury-lg transition-all duration-500 border border-stone-100 hover:border-stone-200"
                >
                  <div className="flex items-start">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                      className={`w-12 h-12 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mr-4 shadow-lg`}
                    >
                      <Icon size={20} className="text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-stone-900 mb-2 text-lg">
                        {info.title}
                      </h3>
                      <div className="text-stone-600 space-y-1">
                        {info.content.map((line, i) => (
                          <p key={i} className="text-sm leading-relaxed">
                            {info.link ? (
                              <a 
                                href={info.link} 
                                className="text-stone-600 hover:text-stone-900 transition-colors duration-200"
                              >
                                {line}
                              </a>
                            ) : (
                              line
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl p-8 shadow-luxury border border-stone-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <label className="block text-stone-900 font-medium mb-3 text-sm uppercase tracking-wide">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none transition-all duration-300 bg-stone-50 focus:bg-white ${
                        nameError 
                          ? 'border-red-500 focus:border-red-500' 
                          : 'border-stone-200 focus:border-stone-900'
                      }`}
                      placeholder="Your full name"
                    />
                    {nameError && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm mt-2 flex items-center"
                      >
                        <span className="mr-1">⚠️</span>
                        {nameError}
                      </motion.p>
                    )}
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <label className="block text-stone-900 font-medium mb-3 text-sm uppercase tracking-wide">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none transition-all duration-300 bg-stone-50 focus:bg-white ${
                        emailError 
                          ? 'border-red-500 focus:border-red-500' 
                          : 'border-stone-200 focus:border-stone-900'
                      }`}
                      placeholder="your@email.com"
                    />
                    {emailError && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm mt-2 flex items-center"
                      >
                        <span className="mr-1">⚠️</span>
                        {emailError}
                      </motion.p>
                    )}
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <label className="block text-stone-900 font-medium mb-3 text-sm uppercase tracking-wide">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none transition-all duration-300 bg-stone-50 focus:bg-white ${
                        phoneError 
                          ? 'border-red-500 focus:border-red-500' 
                          : 'border-stone-200 focus:border-stone-900'
                      }`}
                      placeholder="98765-43210"
                    />
                    {phoneError && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm mt-2 flex items-center"
                      >
                        <span className="mr-1">⚠️</span>
                        {phoneError}
                      </motion.p>
                    )}
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    <label className="block text-stone-900 font-medium mb-3 text-sm uppercase tracking-wide">
                      Project Type *
                    </label>
                    <select
                      required
                      value={formData.project_type}
                      onChange={(e) => setFormData({ ...formData, project_type: e.target.value })}
                      className="w-full px-4 py-4 border-2 border-stone-200 rounded-xl focus:border-stone-900 focus:outline-none transition-all duration-300 bg-stone-50 focus:bg-white"
                    >
                      <option value="">Select a type *</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Institutional">Institutional</option>
                      <option value="Conceptual">Conceptual</option>
                      <option value="Other">Other</option>
                    </select>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <label className="block text-stone-900 font-medium mb-3 text-sm uppercase tracking-wide">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-4 border-2 border-stone-200 rounded-xl focus:border-stone-900 focus:outline-none transition-all duration-300 resize-none bg-stone-50 focus:bg-white"
                    placeholder="Tell us about your project..."
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  className="flex items-center justify-between pt-4"
                >
                  <motion.button
                    type="submit"
                    disabled={submitting || !!phoneError || !!nameError || !!emailError}
                    whileHover={{ scale: submitting || phoneError || nameError || emailError ? 1 : 1.05 }}
                    whileTap={{ scale: submitting || phoneError || nameError || emailError ? 1 : 0.95 }}
                    className={`px-8 py-4 rounded-full font-medium tracking-wide transition-all duration-300 flex items-center space-x-2 ${
                      submitting || phoneError || nameError || emailError
                        ? 'bg-stone-400 text-stone-200 cursor-not-allowed'
                        : 'bg-stone-900 text-white hover:bg-stone-800'
                    }`}
                  >
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                    <Send size={18} className={submitting ? 'animate-pulse' : ''} />
                  </motion.button>

                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center text-green-700 bg-green-50 px-4 py-2 rounded-full"
                    >
                      <Check size={20} className="mr-2" />
                      <span className="font-medium">Message sent successfully!</span>
                    </motion.div>
                  )}
                </motion.div>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="rounded-2xl overflow-hidden shadow-luxury"
        >
          <div className="w-full h-96 bg-stone-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095919355!2d-73.99288708459445!3d40.74114097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1644262070010!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
