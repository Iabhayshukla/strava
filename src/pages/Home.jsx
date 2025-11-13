import { Link } from 'react-router-dom';
import { FaArrowRight, FaRegClock, FaRegMap, FaUsers, FaRunning, FaBiking, FaTrophy } from 'react-icons/fa';
import { useState, useEffect } from 'react';

// CSS classes for animations
const fadeIn = 'animate-fadeIn';
const slideUp = 'animate-slideUp';
const scaleIn = 'animate-scaleIn';

// Add icon to stats
const stats = [
  { 
    value: '100', 
    suffix: 'M+', 
    label: 'Activities Logged',
    icon: <FaRunning className="w-12 h-12 mx-auto mb-4" />
  },
  { 
    value: '42', 
    suffix: 'K+', 
    label: 'Active Communities',
    icon: <FaUsers className="w-12 h-12 mx-auto mb-4" />
  },
  { 
    value: '95', 
    suffix: '%', 
    label: 'User Satisfaction',
    icon: <FaTrophy className="w-12 h-12 mx-auto mb-4" />
  },
];

const Home = () => {
  const stats = [
    { value: '100', suffix: 'M+', label: 'Activities Logged' },
    { value: '42', suffix: 'K+', label: 'Active Communities' },
    { value: '95', suffix: '%', label: 'User Satisfaction' },
  ];

  const features = [
    {
      icon: <FaRegMap className="w-8 h-8 text-primary-500" />,
      title: 'Track Your Activities',
      description: 'Record your runs, rides, and other activities with GPS, join challenges, and share your adventures with friends.',
    },
    {
      icon: <FaRegClock className="w-8 h-8 text-primary-500" />,
      title: 'Analyze Performance',
      description: 'Get detailed stats about your activities, track your progress over time, and discover new personal bests.',
    },
    {
      icon: <FaUsers className="w-8 h-8 text-primary-500" />,
      title: 'Join the Community',
      description: 'Connect with friends, join clubs, and compete on leaderboards with athletes around the world.',
    },
  ];

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className={`relative bg-gradient-to-br from-blue-900 to-blue-700 text-white overflow-hidden ${fadeIn}`}>
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMjEgMTNjMC0yLjc2Mi0yLjIzOS01LTUtNXMtNSAyLjIzOC01IDUgMi4yMzkgNSA1IDUgNS0yLjIzOCA1LTV6Ii8+PC9nPjwvZz48L3N2Zz4=')]"
          ></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
          <h1 
            className={`text-4xl md:text-6xl font-bold leading-tight mb-6 ${slideUp}`}
            style={{ animationDelay: '0.2s' }}
          >
            The #1 app for runners and cyclists
          </h1>
          <p 
            className={`text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10 ${slideUp}`}
            style={{ animationDelay: '0.4s' }}
          >
            Track your activities, analyze your performance, and connect with friends. Join millions of athletes on the world's largest sports community.
          </p>
          <div 
            className={`flex flex-col sm:flex-row justify-center gap-4 ${slideUp}`}
            style={{ animationDelay: '0.6s' }}
          >
            <div className="transition-transform hover:scale-105 active:scale-95">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started for Free
                <span className="ml-2 animate-bounce-right">
                  <FaArrowRight />
                </span>
              </Link>
            </div>
            <div className="transition-transform hover:scale-105 active:scale-95">
              <Link
                to="/features"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full border border-white/30 hover:border-white/50 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>

          <div
            className={`mt-16 max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-8 border-white/10 bg-gray-900 relative ${scaleIn}`}
            style={{
              aspectRatio: '16/9',
              maxHeight: '600px',
              minHeight: '400px',
              animationDelay: '0.8s'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/30 z-10" />
            <img
              src="https://images.unsplash.com/photo-1601625193660-86f2807b024b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGN5Y2xpbmd8ZW58MHx8MHx8fDA%3D"
              alt="Cyclist"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 30%' }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1625027589035-0844e7f91b1b?w=1800&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U1RSQVZBfGVufDB8fDB8fHww';
              }}
            />
          </div>
        </div>
        <div
          className={`absolute bottom-0 left-0 right-0 ${slideUp}`}
          style={{ animationDelay: '1s' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#ffffff"
              fillOpacity="1"
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
            ></path>
          </svg>
        </div>
      </div>
    </div>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`p-6 rounded-xl bg-white/10 backdrop-blur-sm ${slideUp}`}
                style={{ animationDelay: `${0.1 + (index * 0.1)}s` }}
              >
                <div 
                  className="feature-icon"
                >
                  {stat.icon}
                </div>
                <div className="mt-4">
                  <div className="text-4xl font-bold">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="mt-2 text-blue-100">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Athletes Love Strava</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join millions of athletes who use Strava to track their activities, analyze performance, and connect with friends.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:-translate-y-1 ${slideUp}`}
                style={{ animationDelay: `${0.1 + (index * 0.1)}s` }}
              >
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/features" className="inline-flex items-center text-primary-500 font-medium hover:text-primary-600">
              Explore all features
              <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-primary-500 to-primary-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMjEgMTNjMC0yLjc2Mi0yLjIzOS01LTUtNXMtNSAyLjIzOC01IDUgMi4yMzkgNSA1IDUgNS0yLjIzOCA1LTV6Ii8+PC9nPjwvZz48L3N2Zz4=')]"
          ></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Join millions of athletes on Strava and take your training to the next level.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 hover:bg-gray-100 font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Sign Up Free
            </Link>
            <Link
              to="/premium"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full border border-white/30 hover:border-white/50 transition-all duration-300"
            >
              Try Premium
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

