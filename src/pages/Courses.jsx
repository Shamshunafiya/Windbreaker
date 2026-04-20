import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CourseCard from '../components/CourseCard'

const Courses = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    description: '',
  })

  const onlineCourses = [
    { id: 1, name: 'Full Stack Web Development', image: '/images/course1.png', fees: '₹35,000', rating: '4.9', description: 'Master HTML, CSS, JavaScript, React, Node.js and more' },
    { id: 2, name: 'Data Science & Analytics', image: '/images/course2.png', fees: '₹45,000', rating: '4.8', description: 'Python, Machine Learning, Statistics, and Data Visualization' },
    { id: 3, name: 'Cloud Computing with AWS', image: '/images/course3.jpg', fees: '₹25,500', rating: '4.7', description: 'AWS services, architecture, and deployment strategies' },
    { id: 4, name: 'AI & Machine Learning', image: '/images/course4.jpg', fees: '₹28,400', rating: '4.9', description: 'Deep learning, neural networks, and AI applications' },
    { id: 5, name: 'Mobile App Development', image: '/images/course5.jpg', fees: '₹50,000', rating: '4.8', description: 'React Native and Flutter for cross-platform development' },
    { id: 6, name: 'Cyber Security', image: '/images/course6.jpg', fees: '₹60,000', rating: '4.7', description: 'Network security, ethical hacking, and threat prevention' },
    { id: 7, name: 'DevOps Engineering', image: '/images/course7.jpg', fees: '₹22,000', rating: '4.8', description: 'CI/CD, Docker, Kubernetes, and infrastructure automation' },
    { id: 8, name: 'UI/UX Design', image: '/images/course8.jpg', fees: '₹46,000', rating: '4.6', description: 'Design thinking, Figma, prototyping, and user research' },
    { id: 9, name: 'Blockchain Development', image: '/images/course9.jpg', fees: '₹47,000', rating: '4.5', description: 'Smart contracts, DApps, and cryptocurrency fundamentals' },
    { id: 10, name: 'Digital Marketing', image: '/images/course10.jpg', fees: '₹25,000', rating: '4.7', description: 'SEO, social media, content marketing, and analytics' },
  ]

  const offlineCourses = [
    { id: 1, name: 'Full Stack Bootcamp', image: '/images/course1.png', location: 'Chennai', fees: '₹55,000', description: '12-week intensive program with job placement support' },
    { id: 2, name: 'Data Science Immersive', image: '/images/offline2.jpg', location: 'Bangalore', fees: '₹65,000', description: '16-week hands-on data science training' },
    { id: 3, name: 'Cloud Architecture', image: '/images/offline3.jpg', location: 'Hyderabad', fees: '₹60,000', description: 'Advanced cloud infrastructure and design patterns' },
    { id: 4, name: 'AI/ML Program', image: '/images/offline4.jpg', location: 'Mumbai', fees: '₹70,000', description: 'Build production-ready ML models and systems' },
    { id: 5, name: 'Cyber Security', image: '/images/offline5.jpg', location: 'Delhi', fees: '₹68,000', description: 'Industry certifications and practical security skills' },
  ]

  const branches = [
    { name: 'Chennai', image: '/images/chennai2.jpg' },
    { name: 'Bangalore', image: '/images/banglore.jpg' },
    { name: 'Hyderabad', image: '/images/hyderabad.jpg' },
    { name: 'Mumbai', image: '/images/mumbai.jpg' },
    { name: 'Delhi', image: '/images/delhi.jpg' },
    { name: 'Pune', image: '/images/pune.jpg' },
  ]

  const handleEnroll = (course) => {
    navigate('/enroll', { state: course })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your enquiry!')
    setFormData({ name: '', phone: '', email: '', description: '' })
  }

  return (
    <div>

      {/* HERO */}
      <section className="bg-cyan-900 py-10 text-center text-white">
        <h1 className="text-4xl font-bold">Our Courses</h1>
        <p className="mt-4">Learn from industry experts</p>
      </section>

      {/* ONLINE COURSES */}
      <section className="p-10">
        <h2 className="text-2xl text-cyan-800 font-bold mb-6">Online Courses</h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {onlineCourses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              onEnroll={handleEnroll}
            />
          ))}
        </div>
      </section>

      {/* OFFLINE COURSES */}
      <section className="p-10">
        <h2 className="text-2xl text-cyan-800 font-bold mb-6">Offline Courses</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {offlineCourses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              showLocation={true}
              onEnroll={handleEnroll}
            />
          ))}
        </div>
      </section>

      {/* BRANCHES */}
      <section className="p-10 text-center">
        <h2 className="text-2xl text-cyan-800 font-bold mb-6">
          Branches
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {branches.map((branch) => (
            <div key={branch.name}>
              <img
                src={branch.image}
                alt={branch.name}
                className="w-24 h-24 rounded-full object-cover mx-auto"
              />
              <p className="text-cyan-700">{branch.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section className="p-10 bg-cyan-100">
        <h2 className="text-2xl text-cyan-800 font-bold mb-6 text-center">
          Any Enquiry : Contact us
        </h2>

        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
            />

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
            />

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
              rows={4}
              className="p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
            />

            <button
              type="submit"
              className="bg-teal-700 text-white py-2 rounded-md hover:bg-teal-800"
            >
              Submit
            </button>

          </form>
        </div>
      </section>

    </div>
  )
}

export default Courses