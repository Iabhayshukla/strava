import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaRoute, FaDumbbell, FaChartBar, FaUsers, FaTrophy, FaCheckCircle, FaArrowRight, FaMapMarkedAlt } from 'react-icons/fa';
import { FeatureVisualization } from '../components/FeatureVisualization';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

const features = [
  {
    title: 'Activity Tracking',
    description: 'Record every run, ride, swim, and more with advanced GPS tracking, heart rate monitoring, and power meter support.',
    icon: <FaRoute className="w-12 h-12" />,
    highlights: [
      'GPS route mapping',
      'Heart rate zones',
      'Cadence & power metrics',
      'Pace and speed analysis',
      'Elevation profiles'
    ]
  },
  {
    title: 'Training Plans',
    description: 'Personalized training plans tailored to your fitness level and goals, with adaptive adjustments based on your progress.',
    icon: <FaDumbbell className="w-12 h-12" />,
    highlights: [
      'Custom workout plans',
      'Race training programs',
      'Adaptive adjustments',
      'Workout library',
      'Training load analysis'
    ]
  },
  {
    title: 'Performance Analytics',
    description: 'Dive deep into your performance with comprehensive analytics and insights to help you improve.',
    icon: <FaChartBar className="w-12 h-12" />,
    highlights: [
      'Fitness & freshness',
      'VO2 max estimates',
      'Power curve analysis',
      'Training stress score',
      'Recovery advisor'
    ]
  },
  {
    title: 'Community & Social',
    description: 'Connect with athletes worldwide, join clubs, and participate in challenges to stay motivated.',
    icon: <FaUsers className="w-12 h-12" />,
    highlights: [
      'Join local clubs',
      'Follow friends',
      'Share activities',
      'Kudos & comments',
      'Group challenges'
    ]
  },
  {
    title: 'Segments & Challenges',
    description: 'Compete on segments, join challenges, and earn achievements to push your limits.',
    icon: <FaTrophy className="w-12 h-12" />,
    highlights: [
      'Segment leaderboards',
      'Personal records',
      'Monthly challenges',
      'Virtual races',
      'Achievement badges'
    ]
  },
  {
    title: 'Route Planning',
    description: 'Discover and create routes with our global heatmap and turn-by-turn navigation.',
    icon: <FaMapMarkedAlt className="w-12 h-12" />,
    highlights: [
      'Route builder',
      'Popular routes',
      'Surface type analysis',
      'Elevation profiles',
      'Offline maps'
    ]
  }
];

const Features = ({ defaultTab = 0 }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const mountRef = useRef(null);
  const [tabValue, setTabValue] = useState(defaultTab);
  
  // Update tab when URL changes
  useEffect(() => {
    const path = location.pathname;
    if (path.includes('community')) setTabValue(2);
    else if (path.includes('tracking')) setTabValue(1);
    else if (path.endsWith('/features') || path.endsWith('/features/')) setTabValue(0);
  }, [location.pathname]);

  const handleTabChange = (newValue) => {
    setTabValue(newValue);
    // Update URL when tab changes
    const paths = {
      0: '/features',
      1: '/features/tracking',
      2: '/features/community'
    };
    if (location.pathname !== paths[newValue]) {
      navigate(paths[newValue]);
    }
  };

  // Check if mobile view
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkIfMobile();

    // Add event listener for window resize
    window.addEventListener('resize', checkIfMobile);

    // Cleanup
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);

  // Filter features based on active tab
  const filteredFeatures = tabValue === 0 
    ? features 
    : tabValue === 1 
      ? features.slice(0, 3) 
      : features.slice(3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 3D Visualization Section */}
      <div className="relative bg-gray-900 text-white">
        <FeatureVisualization 
          activeFeature={activeFeature} 
          setActiveFeature={setActiveFeature}
          className="z-10" 
        />
      </div>
      
      {/* Features Grid */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 -mt-16 z-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features for Every Athlete
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how our comprehensive set of tools can help you train smarter, connect with others, and achieve your fitness goals.
          </p>
        </div>

        {/* Tabs for filtering */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-lg bg-white p-1 shadow-md">
            <Link
              to="/features"
              className={`px-6 py-3 rounded-md text-sm font-medium transition-colors ${
                tabValue === 0 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
              onClick={(e) => {
                e.preventDefault();
                handleTabChange(0);
              }}
            >
              All Features
            </Link>
            <Link
              to="/features/tracking"
              className={`px-6 py-3 rounded-md text-sm font-medium transition-colors ${
                tabValue === 1 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
              onClick={(e) => {
                e.preventDefault();
                handleTabChange(1);
              }}
            >
              Tracking
            </Link>
            <Link
              to="/features/community"
              className={`px-6 py-3 rounded-md text-sm font-medium transition-colors ${
                tabValue === 2 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
              onClick={(e) => {
                e.preventDefault();
                handleTabChange(2);
              }}
            >
              Community
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredFeatures.map((feature, index) => (
            <div 
              key={index}
              onClick={() => setActiveFeature(index)}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 cursor-pointer ${
                activeFeature === index 
                  ? 'ring-2 ring-primary-500 transform -translate-y-2' 
                  : 'hover:shadow-xl hover:-translate-y-1'
              }`}
            >
              <div className="p-6">
                <div className={`${
                  activeFeature === index ? 'text-primary-500' : 'text-gray-400'
                } mb-4 transition-colors duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                <ul className="space-y-1.5">
                  {feature.highlights.slice(0, 3).map((highlight, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-700">
                      <FaCheckCircle className={`${
                        activeFeature === index ? 'text-primary-500' : 'text-green-500'
                      } mr-2 flex-shrink-0 text-xs`} />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-20 text-center bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-gray-100">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Ready to elevate your training?
        </h3>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Join millions of athletes who are already using our platform to achieve their fitness goals.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-full transition-colors duration-300">
            Get Started for Free
          </button>
          <button className="px-8 py-3 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-full border border-gray-200 hover:border-gray-300 transition-colors duration-300">
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
};

export default Features;
