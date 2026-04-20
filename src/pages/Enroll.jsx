import { useLocation } from 'react-router-dom'
import { useState } from 'react'

const Enroll = () => {
  const { state } = useLocation()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    mode: ''
  })

  const [submitted, setSubmitted] = useState(false)

  if (!state) {
    return <div className="p-10 text-center">No course selected</div>
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.phone || !formData.mode) {
      alert('Fill all fields')
      return
    }

    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">

      <div className="max-w-3xl mx-auto flex flex-col gap-8">

        {/* 🔥 COURSE DETAILS FIRST */}
        <div >

          <img
            src={state.image}
            alt={state.name}
            className="w-full h-48 object-cover rounded-lg"
          />

          <h2 className="text-2xl font-bold">{state.name}</h2>

          {/* 🔥 DETAILED DESCRIPTION */}
          <div className="space-y-4 text-gray-700">

            <p>
              {state.name} is a complete industry-focused training program designed
              to help you build strong fundamentals and gain real-world experience.
              This course is suitable for beginners as well as students looking to
              upgrade their technical skills.
            </p>

            <p>
              You will learn through a structured approach starting from basics and
              gradually moving to advanced concepts. The training includes practical
              sessions, real-time projects, and guidance from experienced mentors.
            </p>

            <p>
              By the end of this course, you will be confident in applying your
              knowledge to real-world problems and ready for job opportunities in
              the industry.
            </p>

          </div>

          {state.location && (
            <p className="text-gray-500">📍 {state.location}</p>
          )}

          <p className="text-teal-700 font-bold text-lg">
            {state.fees}
          </p>

          {/* 🔥 HIGHLIGHTS */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Key Highlights</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Hands-on real-time projects</li>
              <li>Step-by-step learning</li>
              <li>Industry tools</li>
              <li>Mentor support</li>
              <li>Interview preparation</li>
            </ul>
          </div>

        </div>

        {/* 🔥 FORM */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-teal-700">
            Confirm Enrollment
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
            />

            <select
              name="mode"
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-teal-500"
            >
              <option value="">Select Mode</option>
              <option>Online</option>
              <option>Offline</option>
            </select>

            <button
              type="submit"
              className="w-full bg-teal-700 text-white py-2 rounded hover:bg-teal-800 transition"
            >
              Confirm Enrollment
            </button>

          </form>
        </div>

        {/* 🔥 CONFIRMATION CARD (LAST) */}
        {submitted && (
          <div className="bg-green-50 border border-green-300 p-4 rounded-lg shadow">
            <h3 className="text-green-700 font-bold text-lg mb-2">
              Enrollment Successful 🎉
            </h3>

            <p className="text-sm text-gray-700">
              <strong>Name:</strong> {formData.name}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Email:</strong> {formData.email}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Phone:</strong> {formData.phone}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Mode:</strong> {formData.mode}
            </p>

            <p className="mt-3 text-green-700 font-medium">
              You enrolled in <span className="font-bold">{state.name}</span>
            </p>
          </div>
        )}

      </div>
    </div>
  )
}

export default Enroll