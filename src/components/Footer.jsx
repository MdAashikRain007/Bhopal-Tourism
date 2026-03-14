/**
 * Footer component displayed at the bottom of every page.
 */
const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Bhopal Tourism Guide. All rights reserved.
        </p>
        <p className="mt-2 text-xs">
          Designed for educational purposes. Built with Spring Boot and React.
        </p>
      </div>
    </footer>
  );
};

export default Footer;