const About = () => {
  const leaders = [
    {
      name: 'Kevin Beryl',
      role: 'CEO',
      image: '/images/CEO.jpg',
      bio: 'Visionary leader with 20+ years in EdTech, driving innovation and student success.',
    },
    {
      name: 'Arjun',
      role: 'CFO',
      image: '/images/CFO.jpg',
      bio: 'Financial strategist ensuring sustainable growth and value for students.',
    },
    {
      name: 'Nafiya',
      role: 'COO',
      image: '/images/COO.jpg',
      bio: 'Operations expert delivering excellence in learning experiences.',
    },
  ]

  return (
    <div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Us</h1>
          <p className="text-cyan-400 text-lg max-w-3xl mx-auto">
            Empowering the next generation of tech professionals through 
            world-class education and industry partnerships.
          </p>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="relative order-2 lg:order-1">
            <img
              src="/images/journey.jpg"
              alt="Our journey"
              className="rounded-2xl shadow-xl w-full"
            />
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl font-bold text-cyan-900">Our Journey</h2>
            <p className="text-gray-600 leading-relaxed">
              Windbreaker Tech was founded in 2018 with a clear vision — to close the gap between traditional education and real-world industry demands. 
              What started as a small initiative has now evolved into a global learning platform helping thousands of students transform their careers.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Over the years, we have collaborated with industry experts, built practical learning programs, and created a strong ecosystem where 
              students gain hands-on experience instead of just theoretical knowledge.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we continue to grow with one mission in mind — making quality tech education accessible, practical, and career-focused.
            </p>
          </div>
        </div>
      </section>

      {/* Success Story */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-cyan-900">
              Our Sccuess
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Our success is measured by the success of our students. From fresh graduates to working professionals, 
              thousands have upskilled with us and secured positions in top companies.
            </p>

            <p className="text-gray-600 leading-relaxed">
              We focus on real-world projects, mentorship, and career guidance, ensuring every learner is industry-ready. 
              Our placement-driven approach has helped students achieve consistent career growth.
            </p>

            <p className="text-gray-600 leading-relaxed">
              With a strong alumni network and industry connections, we continue to create opportunities that truly impact lives.
            </p>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="Graduate"
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                ))}
              </div>
              <span className="text-gray-600">
                <strong className="text-primary-900">50,000+</strong> students trained
              </span>
            </div>
          </div>

          <div>
            <img
              src="/images/success.jpg"
              alt="Success"
              className="rounded-2xl shadow-xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 text-center">

          <div className="p-8 border rounded-xl shadow-sm">
            <h3 className="text-2xl font-bold text-cyan-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide industry-relevant, practical education that empowers individuals 
              to build successful careers in technology and beyond.
            </p>
          </div>

          <div className="p-8 border rounded-xl shadow-sm">
            <h3 className="text-2xl font-bold text-cyan-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To become a global leader in tech education by creating skilled professionals 
              who drive innovation and make a meaningful impact in the world.
            </p>
          </div>

        </div>
      </section>

      {/* Leaders */}
      <section className="py-20 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-cyan-900 mb-10">
            Pillars of Organization
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {leaders.map((leader) => (
              <div key={leader.name}>
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-72 object-cover rounded-xl"
                />
                <h3 className="mt-4 text-xl text-cyan-950 font-bold">{leader.name}</h3>
                <p className="text-cyan-600 font-bold">{leader.role}</p>
                <p className="text-gray-600 text-sm">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-cyan-100 text-white text-center">
        <h2 className="text-3xl text-purple-950 font-bold mb-10">Our Core Values</h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { title: 'Excellence', icon: '🎯' },
            { title: 'Integrity', icon: '🤝' },
            { title: 'Innovation', icon: '💡' },
            { title: 'Impact', icon: '🌍' },
          ].map((val) => (
            <div key={val.title} className="bg-cyan-500 p-6 rounded-xl hover:shadow-2xl">
              <div className="text-3xl">{val.icon}</div>
              <h3 className="mt-3 font-semibold">{val.title}</h3>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default About