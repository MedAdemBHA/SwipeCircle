import { useSelector, useDispatch } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { RootState, AppDispatch } from "../store/store";
import { removeUser } from "../store/userSlice";
import { Search, Grid, LogOut, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const Navbar = () => {
  const currentUser = useSelector((state: RootState) => state.user.currentUser);
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const isAdmin = currentUser?.user?.role === "admin";

  // Handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(removeUser());
    localStorage.removeItem("swap_token");
    toast.success("Logged out successfully!");
    setIsMobileMenuOpen(false);
  };

  // Navigation links based on role
  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Store", path: "/products" },
    { label: "Gallery", path: "/my-collection", requireAuth: true },
    { label: "Reviews", path: "/exchange-requests", requireAuth: true },
  ];

  const adminLinks = [
    { label: "Dashboard", path: "/admin-dashboard" },
    { label: "Users", path: "/admin-users" },
  ];

  const filteredLinks = navLinks.filter(link => {
    if (link.requireAuth && !currentUser) return false;
    return true;
  });

  const displayLinks = isAdmin ? [...filteredLinks, ...adminLinks] : filteredLinks;

  return (
    <nav className={`bg-white/100 backdrop-blur-md shadow-sm border-b border-gray-200 w-full flex items-center z-50 fixed top-0 left-0 right-0 px-4 sm:px-8 transition-all duration-300 ${
      isScrolled ? "h-16 shadow-md" : "h-20"
    }`} style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="BookMate Logo" 
            className={`transition-all duration-300 ${
              isScrolled ? "h-10" : "h-12"
            }`}
          />
         
        </Link>

        {/* Desktop Navigation - Center */}
        <div className="hidden lg:flex items-center gap-0 absolute left-1/2 transform -translate-x-1/2">
          <div className="relative flex items-center">
            {/* Animated selector background */}
            {displayLinks.findIndex(link => link.path === location.pathname) >= 0 && (
              <div 
                className="absolute top-0 transition-all duration-500 ease-in-out pointer-events-none" 
                style={{
                  left: `${displayLinks.findIndex(link => link.path === location.pathname) * 100}px`,
                  top: '-20px'
                }}>
                <svg width="100" height="16" viewBox="0 0 100 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
                  {/* Simple trapezoid with rounded bottom */}
                  <path d="M8 0 L92 0 L88 10 Q88 16 50 16 Q12 16 12 10 Z" fill="#ea580c"/>
                  {/* White line */}
                  <line x1="28" y1="8" x2="72" y2="8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
            )}
            
            {displayLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-6 py-2 text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? "text-gray-900 font-semibold"
                    : "text-gray-500 hover:text-gray-900"
                }`}
                style={{ width: '100px', textAlign: 'center' }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search Icon */}
          <Link
            to="/products"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Search size={20} className="text-gray-600" />
          </Link>

          {/* User Section */}
          {currentUser ? (
            <>
              {/* Desktop User Menu */}
              <div className="hidden lg:flex items-center gap-3">
                <Link
                  to="/add-product"
                  className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <Grid size={20} className="text-gray-600" />
                </Link>
                
                <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {currentUser.user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="hidden xl:block">
                      <p className="text-sm font-semibold text-gray-900 capitalize">
                        {currentUser.user.name}
                      </p>
                      {isAdmin && (
                        <p className="text-xs text-orange-600 font-medium">Admin</p>
                      )}
                    </div>
                  </div>
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-red-50 transition-colors group"
                    title="Logout"
                  >
                    <LogOut size={18} className="text-gray-600 group-hover:text-red-600" />
                  </button>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-6 py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              Log in
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && currentUser && (
        <div className={`lg:hidden absolute left-0 right-0 bg-white border-b border-gray-200 shadow-lg transition-all duration-300 ${
          isScrolled ? "top-16" : "top-20"
        }`}>
          <div className="flex flex-col p-4 space-y-2">
            {filteredLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <Link
              to="/add-product"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              Add Product
            </Link>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center gap-3 px-4 py-2 mb-2">
                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center">
                  <span className="text-white font-bold">
                    {currentUser.user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 capitalize">
                    {currentUser.user.name}
                  </p>
                  <p className="text-xs text-gray-500">{currentUser.user.email}</p>
                  {isAdmin && (
                    <span className="inline-block mt-1 text-xs text-orange-600 font-medium">
                      Admin
                    </span>
                  )}
                </div>
              </div>
              
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <LogOut size={18} />
                <span>Log out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
