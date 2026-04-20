import { Link } from 'react-router-dom'
import CourseCard from '../components/CourseCard'

const Home = () => {

  const tieupCompanies = [
    { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
    { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
    { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { name: 'Meta', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
    { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
    { name: 'Netflix', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg' },
  ]

  const topCourses = [
    { id: 1, name: 'Full Stack Web Development', image: '/images/course1.png', fees: '$499', rating: '4.9', badge: 'Bestseller' },
    { id: 2, name: 'Data Science & Analytics', image: '/images/course2.png', fees: '$599', rating: '4.8', badge: 'Popular' },
    { id: 3, name: 'Cloud Computing with AWS', image: '/images/course3.jpg', fees: '$449', rating: '4.7' },
    { id: 4, name: 'AI & Machine Learning', image: '/images/course4.jpg', fees: '$699', rating: '4.9', badge: 'New' },
  ]

  return (
    <div>

      {/* HERO */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-primary-100 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div className="space-y-8">
              <div className="space-y-4">
                <span className="inline-block bg-primary-100 text-primary-500 text-sm font-semibold px-4 py-2 rounded-full">
                  🚀 Transform Your Career Today
                </span>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cyan-950 leading-tight">
                  Learn Skills That
                  <span className="text-primary-600"> Drive Success</span>
                </h1>

                <p className="text-lg text-gray-600">
                  Windbreaker Tech offers industry-relevant online and offline courses 
                  designed for students, job seekers, and professionals.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses" className="bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-teal-800">
                  Explore Courses
                </Link>

                <Link to="/about" className="border border-teal-300 text-teal-600 px-6 py-3 rounded-lg text-center hover:bg-teal-100">
                  Learn More
                </Link>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold">50K+</div>
                  <div className="text-sm text-gray-600">Students</div>
                </div>

                <div className="w-px h-12 bg-gray-300"></div>

                <div>
                  <div className="text-3xl font-bold">200+</div>
                  <div className="text-sm text-gray-600">Instructors</div>
                </div>

                <div className="w-px h-12 bg-gray-300"></div>

                <div>
                  <div className="text-3xl font-bold">95%</div>
                  <div className="text-sm text-gray-600">Placement</div>
                </div>
              </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600"
                alt="Students learning"
                className="rounded-2xl shadow-2xl w-full object-cover"
              />
            </div>

          </div>
        </div>
      </section>

      {/* COMPANIES */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-3xl text-cyan-900 font-bold text-center mb-10">
            Our Tie-up Companies
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {tieupCompanies.map((company) => (
              <div key={company.name} className="flex justify-center items-center p-4">
                <img src={company.logo} alt={company.name} className="h-10 object-contain" />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* COURSES */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-3xl font-bold text-cyan-900 text-center mb-10">
            Top Courses
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {/* BUTTON */}
          <div className="text-center mt-10">
            <Link
              to="/courses"
              className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-800"
            >
              View All Courses
            </Link>
          </div>

          {/* ✅ FEATURE CARDS */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">

            <div className="bg-white p-6 rounded-xl shadow-md text-center 
                            hover:-translate-y-2 hover:shadow-xl 
                            transition-all duration-300 cursor-pointer 
                            border border-transparent hover:border-cyan-200">

              <div className="text-4xl mb-4">📘</div>

              <h3 className="font-semibold text-lg mb-2 text-cyan-900 hover:text-cyan-600 transition-colors">
                Daily MCQ
              </h3>

              <p className="text-gray-600 text-sm">
                Practice daily multiple-choice questions to strengthen your concepts.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center 
                            hover:-translate-y-2 hover:shadow-xl 
                            transition-all duration-300 cursor-pointer 
                            border border-transparent hover:border-cyan-200">

              <div className="text-4xl mb-4">📝</div>

              <h3 className="font-semibold text-lg mb-2 text-cyan-900 hover:text-cyan-600 transition-colors">
                Weekly Tasks
              </h3>

              <p className="text-gray-600 text-sm">
                Hands-on assignments every week to apply what you learn.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center 
                            hover:-translate-y-2 hover:shadow-xl 
                            transition-all duration-300 cursor-pointer 
                            border border-transparent hover:border-cyan-200">

              <div className="text-4xl mb-4">🎓</div>

              <h3 className="font-semibold text-lg mb-2 text-cyan-900 hover:text-cyan-600 transition-colors">
                Certification
              </h3>

              <p className="text-gray-600 text-sm">
                Get industry-recognized certificates after course completion.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  )
}

export default Home