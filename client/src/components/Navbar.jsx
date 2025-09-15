import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LogOut, Menu, X, ChevronDown, User } from "lucide-react";
import { authService } from "../services/authService";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getUserInitials } from "@/utils";
import Logo from "/images/logo_mkh.png";

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [dropdowns, setDropdowns] = useState({
    education: false,
    treatment: false,
    payment: false,
    setup: false,
  });
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = authService.getUserInfo();

    if (userData) {
      setUser(userData);
    }
  }, []);

  const toggleDropdown = (name) => {
    setDropdowns((prev) => {
      const newState = Object.keys(prev).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {});

      newState[name] = !prev[name];
      return newState;
    });
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    authService.removeToken();
    navigate("/login");
  };

  const navItems = [
    {
      name: "Dashboard",
      path: "/",
      key: "dashboard",
    },
    {
      name: "Contacts",
      path: "/contact",
      key: "contacts",
    },
    {
      name: "Appointments",
      path: "/appointments",
      key: "appointments",
    },
    {
      name: "E-Card Manage",
      path: "/ecardmanage",
      key: "ecardmanage",
    },
    {
      name: "Clinic",
      path: "/clinic",
      key: "clinic",
    },
  ];

  return (
    <div className='bg-white border-b border-gray-200 shadow-xl sticky top-0 z-50'>
      <div className='max-w-full mx-auto px-4'>
        <div className='flex items-center justify-between h-16 md:h-20'>
          {/* Logo */}
          <div className='flex-shrink-0 transition-transform hover:scale-105'>
            <Link to='/' className='flex items-center'>
              <img
                src={Logo}
                alt='MKH Logo'
                className='h-10 md:h-12 w-auto rounded-md'
              />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className='md:hidden'>
            <button
              onClick={toggleMenu}
              className='p-2 rounded-md text-primary hover:text-primary/80 font-medium  transition-colors duration-200'
              aria-label='Toggle menu'>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center space-x-1 ml-auto'>
            <nav className='flex items-center'>
              {navItems.map((item) => (
                <div key={item.name} className='relative'>
                  {item.dropdown ? (
                    <div className='relative group' key={item.name}>
                      <button
                        className={`flex items-center space-x-1 px-4 py-2 rounded-md text-sm  transition-all duration-200 text-primary ${
                          location.pathname.startsWith(
                            item.children[0].path
                              .split("/")
                              .slice(0, -1)
                              .join("/")
                          )
                            ? "font-extrabold"
                            : "hover:text-primary/80 font-medium "
                        }`}
                        onClick={() => toggleDropdown(item.key)}>
                        <span>{item.name}</span>
                        <ChevronDown size={16} className='ml-1' />
                      </button>
                      {dropdowns[item.key] && (
                        <div className='absolute invisible group-hover:visible opacity-0 group-hover:opacity-100 right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 transition-all duration-200 z-50'>
                          <div className='flex flex-col py-2 min-w-40'>
                            {item.children.map((child) => (
                              <Link
                                key={child.name}
                                to={child.path}
                                className={`block px-4 py-2 text-sm transition-colors rounded-md duration-200 text-primary ${
                                  location.pathname === child.path
                                    ? "font-extrabold"
                                    : "hover:text-primary/80 font-medium "
                                }`}>
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`flex items-center px-4 py-2 rounded-md text-sm  transition-all duration-200 text-primary ${
                        location.pathname === item.path
                          ? "font-extrabold"
                          : "hover:text-primary/80 font-medium "
                      }`}>
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* User Profile */}
            <div className='relative ml-4'>
              <div
                className='flex items-center cursor-pointer group'
                onClick={() => toggleDropdown("profile")}>
                <Avatar className='h-8 w-8 ring-2 ring-primary/80 group-hover:ring-primary transition-all duration-200'>
                  <AvatarImage
                    src={user?.picture || "/api/placeholder/32/32"}
                    alt='Profile'
                  />
                  <AvatarFallback className='bg-primary text-white'>
                    {getUserInitials(user?.userName)}
                  </AvatarFallback>
                </Avatar>
              </div>

              {dropdowns.profile && (
                <div className='absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50 border border-gray-200'>
                  <Button
                    variant='ghost'
                    className='w-full flex items-center space-x-2 justify-start text-primary hover:text-green-600 hover:rounded-md'
                    onClick={() => {
                      toggleDropdown("profile");
                      navigate("/profile");
                    }}>
                    <User size={16} className='shrink-0' />
                    <span>Profile</span>
                  </Button>
                  <Button
                    variant='ghost'
                    className='w-full flex items-center space-x-2 justify-start text-primary hover:text-red-600  hover:rounded-md'
                    onClick={handleLogout}>
                    <LogOut size={16} className='shrink-0' />
                    <span>Logout</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className='md:hidden border-t border-gray-200'>
            <nav className='flex flex-col'>
              {navItems.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <div>
                      <button
                        className={`w-full flex items-center justify-between px-4 py-2 rounded-md text-sm transition-colors duration-200 text-primary ${
                          dropdowns[item.key]
                            ? "font-extrabold"
                            : "hover:text-primary/80 font-medium"
                        }`}
                        onClick={() => toggleDropdown(item.key)}>
                        <span>{item.name}</span>
                        <ChevronDown
                          size={16}
                          className='transform transition-transform duration-200'
                        />
                      </button>
                      {dropdowns[item.key] && (
                        <div className='pl-4 mt-1 space-y-1'>
                          {item.children.map((child) => (
                            <Link
                              key={child.name}
                              to={child.path}
                              className={`block px-4 py-2 rounded-md text-sm transition-colors duration-200 text-primary ${
                                location.pathname === child.path
                                  ? "font-extrabold"
                                  : "hover:text-primary/80 font-medium"
                              }`}
                              onClick={() => setIsMenuOpen(false)}>
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`block px-4 py-2 rounded-md text-sm transition-colors duration-200 text-primary ${
                        location.pathname === item.path
                          ? "font-extrabold"
                          : "hover:text-primary/80 font-medium"
                      }`}
                      onClick={() => setIsMenuOpen(false)}>
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Mobile User Profile */}
            <div className='mt-4 border-t border-primary'>
              <Button
                variant='ghost'
                className='mt-2 w-full flex items-center space-x-2 justify-start text-primary hover:text-green-600 hover:rounded-md'
                onClick={() => {
                  setIsMenuOpen(false);
                  navigate("/profile");
                }}>
                <User size={16} className='shrink-0' />
                <span>Profile</span>
              </Button>
              <Button
                variant='ghost'
                className='mb-2 w-full flex items-center space-x-2 justify-start text-primary hover:text-red-600 hover:rounded-md'
                onClick={() => {
                  setIsMenuOpen(false);
                  handleLogout();
                }}>
                <LogOut size={16} className='shrink-0' />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
