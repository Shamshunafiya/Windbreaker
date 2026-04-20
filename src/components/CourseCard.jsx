import { useNavigate } from 'react-router-dom'

const CourseCard = ({ course, showLocation = false }) => {
  const navigate = useNavigate()

  const handleEnroll = () => {
    navigate('/enroll', { state: course })
  }

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">

      {/* IMAGE */}
      <div className="relative overflow-hidden">
        <img
          src={course.image}
          alt={course.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {course.badge && (
          <span className="absolute top-3 left-3 bg-teal-600 text-white text-xs px-3 py-1 rounded-full">
            {course.badge}
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-5 text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {course.name}
        </h3>

        {course.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {course.description}
          </p>
        )}  

        {/* LOCATION or PRICE */}
        <div className="flex items-center justify-between mb-4">
          {showLocation ? (
            <span className="text-gray-600 text-sm">📍 {course.location}</span>
          ) : (
            <>
              <span className="text-cyan-700 font-bold text-lg">
                {course.fees}
              </span>

              <div className="flex items-center">
                ⭐ <span className="ml-1 text-gray-600">{course.rating}</span>
              </div>
            </>
          )}
        </div>

        {/* ✅ COMMON FEES (for offline also) */}
        {showLocation && (
          <p className="text-cyan-700 text-lg font-bold ">{course.fees}</p>
        )}

        {/* BUTTON */}
        <button
          onClick={handleEnroll}
          className="bg-teal-600 text-white px-5 py-2 rounded-lg w-full hover:bg-teal-700"
        >
          Enroll Now
        </button>
      </div>
    </div>
  )
}

export default CourseCard