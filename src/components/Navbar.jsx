import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const toggleMobileMenu = () => setMobileMenuOpen((s) => !s);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    // close the menu when route changes on mobile
    setMobileMenuOpen(false);
  }, [pathname]);

  // helper to style active links
  const linkClass = (path) =>
    pathname === path
      ? 'text-yellow-400 font-semibold'
      : 'hover:text-yellow-300';

  return (
    <nav className="bg-gray-800 p-4 text-white fixed w-full z-10 top-0" style={{ cursor: 'default' }}>
      <div className="mx-auto text-center flex w-5/6 justify-between">

        {/* Left links */}
        <div className="hidden sm:flex space-x-4 items-center text-sm">
          <Link to='/' className={linkClass('/')}>Home</Link>
          <Link to='/about' className={linkClass('/about')}>About</Link>
        </div>

        {/* Brand */}
        <div className="text-3xl sm:text-2xl font-extrabold">
          <Link to="/">Gorapalli Snehitha</Link>
        </div>

        {/* Right links */}
        <div className="hidden sm:flex space-x-4 items-center text-sm">
          <Link to='/projects' className={linkClass('/projects')}>Projects</Link>
          <Link to='/experience' className={linkClass('/experience')}>Experience</Link>
          <Link to='/contact' className={linkClass('/contact')}>Contact</Link>
        </div>

        {/* Mobile menu button */}
        <div className="sm:hidden">
          <button
            onClick={toggleMobileMenu}
            className="text-xl focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile menu overlay */}
        <div
          className={`sm:hidden fixed top-0 left-0 w-full h-full bg-gray-800 text-center transition-all ${
            isMobileMenuOpen ? 'flex flex-col items-center justify-center' : 'hidden'
          }`}
        >
          <button
            onClick={closeMobileMenu}
            className="text-xl absolute top-4 right-4 focus:outline-none"
            aria-label="Close navigation menu"
          >
            ✕
          </button>
          <ul className="font-medium text-2xl space-y-4">
            <li><Link to='/' onClick={closeMobileMenu} className={linkClass('/')}>Home</Link></li>
            <li><Link to='/about' onClick={closeMobileMenu} className={linkClass('/about')}>About</Link></li>
            <li><Link to='/projects' onClick={closeMobileMenu} className={linkClass('/projects')}>Projects</Link></li>
            <li><Link to='/experience' onClick={closeMobileMenu} className={linkClass('/experience')}>Experience</Link></li>
            <li><Link to='/contact' onClick={closeMobileMenu} className={linkClass('/contact')}>Contact</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
