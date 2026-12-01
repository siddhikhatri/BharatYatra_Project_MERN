import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';
import axios from 'axios';

export default function ContactUs() {
  const [error,setError] = useState("");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    msg: '',
  });

  const handleChange = (e) => {
    const {name, value }= e.target
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if(name === "phone")
    {
      if(value.length > 0 && !/^[789]/.test(value))
      {
        setError("Phone Number Must Start With 7,8,or 9")
      }
      else
      {
        setError("");
      }
    }
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if(error)
    {
      alert("Please Fix Phone Number");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/contactMail",formData);

      alert("Enquiry Submitted Successfully ✅");

      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        msg: '',
      });
      setError("");

    } catch (error) {
      console.error("Error submitting enquiry:", error);
      alert("Something went wrong ❌");
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Travel Plaza, CG Road,', 'Ahmedabad, Gujarat - 382350'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 98765 43210'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['ksidhi0234@gmail.com'],
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Mon - Sat: 9:00 AM - 7:00 PM', 'Sunday: 10:00 AM - 5:00 PM'],
    },
  ];

  return (
    <div id="contact" className="min-h-screen bg-white pt-20 pb-20">
      {/* Header */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <p className="text-primary font-semibold text-lg mb-4">GET IN TOUCH</p>
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Let's Plan Your
              <br />
              <span className="text-primary">Dream </span>
              <span className="text-secondary">Vacation</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Have questions about our packages or need a customized itinerary? Our travel experts are
              here to help you plan the perfect trip.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div className="space-y-8">
              {contactInfo.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-4 text-black"
                  >
                    <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark mb-2">{item.title}</h4>
                      {item.details.map((detail, i) => (
                        <p key={i} className="text-gray-600 text-m">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-dark mb-6">Send us a msg</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors"
                  required
                />
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    pattern="[0-9]*"
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors"
                    required
                  />
                  {
                    error && ( <p className="text-red-500 text-sm">{error} </p>)
                  }
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors"
                  required
                />
              </div>

              {/* msg */}
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  Your msg
                </label>
                <textarea
                  name="msg"
                  value={formData.msg}
                  onChange={handleChange}
                  placeholder="Tell us about your dream vacation..."
                  rows="6"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors resize-none"
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
              >
                <Send size={20} /> Send msg
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Section (Optional) */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="rounded-2xl overflow-hidden h-96 shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.8837276251575!2d72.555182373866!3d23.028041016126828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f9f38dec53%3A0xf88c617eb48b0674!2sChimanlal%20Girdharlal%20Rd%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1776318489153!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

