import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bus, Menu, X, User, ShieldCheck } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Bus Tickets', path: '/search' },
    { name: 'Offers', path: '/offers' },
    { name: 'My Bookings', path: '/my-bookings' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        isScrolled || !isHome
          ? 'bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-100 py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary-600 p-2 rounded-xl group-hover:bg-primary-700 transition-colors">
              <Bus className="w-6 h-6 text-white" />
            </div>
            <span className={cn(
              "font-bold text-2xl tracking-tight",
              (isScrolled || !isHome) ? "text-gray-900" : "text-white"
            )}>
              Bus<span className="text-primary-500">Go</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "font-medium transition-colors hover:text-primary-500",
                  (isScrolled || !isHome) ? "text-gray-600" : "text-gray-100"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/login"
              className={cn(
                "font-medium transition-colors hover:text-primary-500",
                (isScrolled || !isHome) ? "text-gray-700" : "text-white"
              )}
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-primary-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30 flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={cn("w-6 h-6", (isScrolled || !isHome) ? "text-gray-900" : "text-white")} />
            ) : (
              <Menu className={cn("w-6 h-6", (isScrolled || !isHome) ? "text-gray-900" : "text-white")} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 flex flex-col px-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-gray-700 font-medium py-2 hover:text-primary-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
            <Link
              to="/login"
              className="text-center py-2 text-gray-700 font-medium border border-gray-200 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-center py-2 bg-primary-600 text-white font-medium rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
