import axios from 'axios'
import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post('http://localhost:8080/contact', formData)
      if (response.status === 200 || response.status === 201) {
        toast.success("Message sent!")
        setFormData({ name: '', email: '', subject: '', message: '' })
      }
    } catch (error) {
      console.error('Error sending contact form:', error)
      toast.error("error")
    }
  }

  return (
    <>
      <ToastContainer />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <section className="mb-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Contact
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> ForestGuard</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Get in touch to report deforestation, partner with us, or join our conservation efforts
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
     
          <div>
            <div className="bg-white rounded-xl border border-green-200 p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    required
                    placeholder="Enter message subject"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    required
                    placeholder="Tell us about your concern or how you'd like to help..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg font-semibold text-base hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

         
          <div className="space-y-6">
       
            <div className="rounded-xl overflow-hidden shadow-lg border border-green-200">
              <iframe
                title="ForestGuard Headquarters"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.049915949718!2d73.78330697468793!3d20.006419622106883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb12b03b2167%3A0xa2f4b4babd01a24c!2sSoftCrowd%20Technologies!5e0!3m2!1sen!2sin!4v1749876506782!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

    
            <div className="bg-white rounded-xl border border-green-200 p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 text-lg">📍</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Address</h4>
                    <p className="text-gray-600 text-sm">
                      2nd Floor, Kaveri Sankul, Wakilwadi Corner,<br />
                      Ashok Stambh, Nashik,<br />
                      Maharashtra 422001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 text-lg">📞</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Phone</h4>
                    <p className="text-gray-600 text-sm">+91 7447444874</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 text-lg">📧</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Email</h4>
                    <p className="text-gray-600 text-sm">support@forestguard.org</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 text-lg">🕒</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Business Hours</h4>
                    <p className="text-gray-600 text-sm">Monday-Friday: 9AM - 5PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact