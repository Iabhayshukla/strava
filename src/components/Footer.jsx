import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaApple, FaGooglePlay } from 'react-icons/fa';
const FooterLink = ({ to, children }) => (
  <Link 
    to={to} 
    className="text-gray-500 hover:text-primary-500 transition-colors duration-300 text-sm"
  >
    {children}
  </Link>
);
const SocialIcon = ({ href, children }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-gray-500 hover:text-primary-500 transition-colors duration-300"
    aria-label={children.type?.displayName || 'Social link'}
  >
    {children}
  </a>
);
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerLinks = [
    {
      title: 'Product',
      links: [
        { text: 'Features', to: '/features' },
        { text: 'Pricing', to: '/premium' },
        { text: 'Download', to: '/download' },
        { text: 'Mobile App', to: '/mobile' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About Us', to: '/about' },
        { text: 'Careers', to: '/careers' },
        { text: 'Press', to: '/press' },
        { text: 'Blog', to: '/blog' },
      ],
    },
    {
      title: 'Support',
      links: [
        { text: 'Help Center', to: '/help' },
        { text: 'Contact Us', to: '/contact' },
        { text: 'Privacy Policy', to: '/privacy' },
        { text: 'Terms of Service', to: '/terms' },
      ],
    },
  ];
  const socialLinks = [
    { icon: 'facebook', url: 'https://facebook.com' },
    { icon: 'twitter', url: 'https://twitter.com' },
    { icon: 'instagram', url: 'https://instagram.com' },
    { icon: 'youtube', url: 'https://youtube.com' },
  ];
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2">
            <h3 className="text-2xl font-bold text-gray-900">
              STRAVA    <span className="text-primary-500"></span>
            </h3>
            <p className="mt-4 text-sm text-gray-500">
              The #1 app for runners and cyclists to track their activities, analyze performance, and connect with friends.
            </p>
            <div className="mt-6 flex space-x-4">
              <SocialIcon href="https://facebook.com">
                <FaFacebook className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon href="https://twitter.com">
                <FaTwitter className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon href="https://instagram.com">
                <FaInstagram className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon href="https://youtube.com">
                <FaYoutube className="h-5 w-5" />
              </SocialIcon>
            </div>
            <div className="mt-6 space-y-3">
              <a 
                href="#" 
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                <FaApple className="mr-2 h-4 w-4" />
                Download
              </a>
              <a 
                href="#" 
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-500 hover:bg-primary-600"
              >
                <FaGooglePlay className="mr-2 h-4 w-4" />
                Get the App
              </a>
            </div>
          </div>
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">
                {section.title}
              </h4>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={link.text}>
                    <FooterLink to={link.to}>
                      {link.text}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8">
          <div className="md:flex md:items-center md:justify-between">
            <p className="text-sm text-gray-500">
              &copy; {currentYear} Strava. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0">
              <div className="flex space-x-6">
                <FooterLink to="/terms">Terms</FooterLink>
                <FooterLink to="/privacy">Privacy</FooterLink>
                <FooterLink to="/cookies">Cookies</FooterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
