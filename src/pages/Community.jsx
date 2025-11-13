import { FaUserFriends, FaMapMarkerAlt, FaArrowRight, FaSearch, FaTrophy, FaUsers, FaRunning, FaBiking } from 'react-icons/fa';

const Community = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Marathon Runner',
      avatar: 'SJ',
      content: 'Strava helped me train for my first marathon. The community support kept me motivated throughout my journey!',
      location: 'Portland, OR',
    },
    {
      name: 'Michael Chen',
      role: 'Cyclist',
      avatar: 'MC',
      content: 'Found my cycling crew through Strava. We ride together every weekend and push each other to be better.',
      location: 'Boulder, CO',
    },
    {
      name: 'Emma Wilson',
      role: 'Triathlete',
      avatar: 'EW',
      content: 'The training plans and community challenges helped me complete my first Ironman. Couldn\'t have done it without Strava!',
      location: 'San Diego, CA',
    },
  ];

  const stats = [
    { number: '100M+', label: 'Athletes', icon: <FaUsers className="w-8 h-8" /> },
    { number: '30B+', label: 'Activities Shared', icon: <FaRunning className="w-8 h-8" /> },
    { number: '3M+', label: 'Clubs', icon: <FaUserFriends className="w-8 h-8" /> },
    { number: '200+', label: 'Countries', icon: <FaMapMarkerAlt className="w-8 h-8" /> },
  ];

  const features = [
    {
      title: 'Join Local Clubs',
      description: 'Connect with local athletes, join group activities, and discover new routes in your area.',
      icon: <FaUsers className="w-6 h-6 text-primary-500" />,
    },
    {
      title: 'Compete in Challenges',
      description: 'Participate in community challenges and compete with athletes worldwide.',
      icon: <FaTrophy className="w-6 h-6 text-primary-500" />,
    },
    {
      title: 'Find Training Partners',
      description: 'Connect with like-minded athletes who share your fitness goals and training style.',
      icon: <FaUserFriends className="w-6 h-6 text-primary-500" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMjEgMTNjMC0yLjc2Mi0yLjIzOS01LTUtMXMtNSAyLjIzOC01IDUgMi4yMzkgNSA1IDUgNS0yLjIzOCA1LTV6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Join the World's Largest Athlete Community
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10">
            Connect with athletes around the world, join clubs, and participate in challenges to stay motivated.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
              Join the Community
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full border border-white/30 hover:border-white/50 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 flex items-center justify-center text-primary-500">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900">{stat.number}</div>
                <div className="text-lg text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            What Our Community Says
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden h-full flex flex-col border border-gray-100"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center mb-4">
                    <div className="w-14 h-14 rounded-full bg-primary-500 text-white flex items-center justify-center text-xl font-semibold mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                  <blockquote className="text-gray-700 italic mb-4 flex-1">"{testimonial.content}"</blockquote>
                  <div className="flex items-center text-sm text-gray-500 mt-auto">
                    <FaMapMarkerAlt className="mr-1" />
                    <span>{testimonial.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Connect with Athletes Worldwide
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Join millions of athletes who are training, competing, and achieving their fitness goals together. 
                Whether you're a beginner or a pro, our community is here to support you every step of the way.
              </p>
              
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary-100 text-primary-500">
                        {feature.icon}
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">{feature.title}</h3>
                      <p className="mt-1 text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8">
                <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-primary-500 hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                  Explore Community Features
                  <FaArrowRight className="ml-2" />
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <FaSearch className="w-16 h-16" />
                    <span className="sr-only">Community activity map</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white">Global Community</h3>
                    <p className="text-white/80">Athletes from 200+ countries</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-10 w-10 rounded-full bg-primary-100 border-2 border-white"></div>
                    ))}
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">Join 100M+ athletes</p>
                    <p className="text-xs text-gray-500">Already on Strava</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Ready to join the community?
            </h2>
            <p className="mt-4 text-lg leading-6 text-white/90 max-w-2xl mx-auto">
              Sign up for free and start connecting with athletes around the world today.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="inline-flex rounded-md shadow">
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  Get Started for Free
                </a>
              </div>
              <div className="ml-3 inline-flex">
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-500 hover:bg-primary-600 md:py-4 md:text-lg md:px-10"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
