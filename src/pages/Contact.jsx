import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Contact form submitted:', formData)
    alert('Thank you for your message! We will respond shortly.')
    setFormData({ name: '', email: '', message: '' })
  }

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Visit Us',
      details: ['123 Tech Street', 'Chennai, India'],
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Email Us',
      details: ['info@windbreaker.tech', 'support@windbreaker.tech'],
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 91234 56789'],
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Office Hours',
      details: ['Monday - Friday: 9AM - 6PM', 'Saturday: 10AM - 4PM'],
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contact Us</h1>
          <p className="text-primary-100 text-xl text-cyan-800 max-w-3xl mx-auto">
            Have questions? We’re here to help you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">

          {/* LEFT SIDE */}
          <div>
            <span className="inline-block bg-primary-100 text-cyan-800 text-sm font-semibold  py-2 rounded-full mb-4">
              Get In Touch
            </span>

            <h2 className="text-3xl font-bold text-cyan-900 mb-6">
              We'd Love to Hear From You
            </h2>

            <p className="text-gray-600 mb-8">
              Fill out the form and we’ll contact you within 24 hours.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex items-start space-x-4 p-4 bg-cyan-50 rounded-xl">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    {item.details.map((d, i) => (
                      <p key={i} className="text-sm text-gray-600">{d}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* ✅ MAP ADDED HERE */}
            <div className="mt-8 rounded-xl overflow-hidden h-72 shadow">
              <iframe
                src="https://www.google.com/maps?q=Chennai&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Location Map"
              ></iframe>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div>
            <div className="bg-white border rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl text-cyan-800 font-bold mb-6">Send Message</h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full p-3 border rounded-lg"
                  required
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full p-3 border rounded-lg"
                  required
                />

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  className="w-full p-3 border rounded-lg"
                  rows="5"
                  required
                />

                <button className="w-full bg-teal-600 text-white p-3 rounded-lg hover:bg-teal-700">
                  Submit
                </button>
              </form>
            </div>

            {/* FAQ Teaser */}
            <div className="mt-8 p-6 bg-primary-50 rounded-xl">
              <h4 className="font-semibold text-cyan-900 mb-2">Looking for quick answers?</h4>
              <p className="text-gray-600 text-sm mb-4">
                Check our FAQ section for common questions.
              </p>
              <button className="text-cyan-600 font-semibold text-sm hover:text-primary-700">
                View FAQ →
              </button>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}

export default Contact