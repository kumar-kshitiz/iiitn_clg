import React, { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronRight, Home } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { 
      id: 1, 
      title: 'ABOUT US', 
      links: ['Act (PPP)', 'Statute', 'Institute Profile', 'Facilities', 'Annual Report', 'MoU'] 
    },
    { 
      id: 2, 
      title: 'GOVERNANCE', 
      categories: [
        {
          title: 'Committee',
          links: ['Board Of Governors', 'Financial Committee', 'Senate', 'Building Works Committee']
        },
        {
          title: 'Administration',
          links: ['Chairman', 'Director', 'Registrar', 'Staff']
        }
      ]
    },
    {
      id: 3,
      title: 'DEPARTMENT',
      categories: [
        {
          title: 'Basic Science',
          links: ['About Department', 'BoS', 'Achievements', 'Research', 'Faculty', 'Staff', 'Projects', 'Laboratory', 'Events']
        },
        {
          title: 'Computer Science',
          links: ['About Department', 'BoS', 'Achievements', 'Research', 'Faculty', 'Staff', 'Projects', 'Laboratory', 'Events']
        },
        {
          title: 'Electronics & Communication',
          links: ['About Department', 'BoS', 'Achievements', 'Research', 'Faculty', 'Staff', 'Projects', 'Laboratory', 'Events']
        },
        {
          title: 'Doctoral Programme',
          links: ['Overview (PhD)', 'Doctoral Programmer Features', 'Research Areas', 'Operational Details', 'Important Proformas', 'CheckLists', 'Contact Us']
        },
        {
          title: 'Programs',
          links: ['B. Tech', 'PG Diploma', 'PHD', 'M. Tech', 'Curriculum', 'Reports']
        }
      ]
    },
    {
      id: 4,
      title: 'ADMISSIONS',
      links: ['Undergraduate B.Tech', 'Postgraduate', 'UG Academic Rule Book', 'PG Academic Rule Book']
    },
    {
      id: 5,
      title: 'ALUMNI',
      links: ['Member Login', 'Members', 'About Us']
    },
    {
      id: 6,
      title: 'PLACEMENTS',
      path: '/placements',
      links: [
        'About Us',
        'Why Recruit from IIITN Nagpur?',
        'Placement Statistics',
        'For Companies',
        'For Students',
        'Contact T&P',
        'Internships'
      ]
    },
    {
      id: 7,
      title: 'STUDENTS',
      links: ['Activities', 'Achievements', 'Clinical Counselling', 'Scholarships', 'Hostel', 'Students Mess','Facilities', 'Download', 'Convocation 2023', 'Fees']
    },
    {
      id: 8,
      title: 'NIRF',
      links: ['NIRF 2025', 'NIRF 2024', 'NIRF 2023']
    },
    {
      id: 9,
      title: 'OTHERS',
      links: ['Consultancy', 'Institution Innovation Council', 'Official Documents', 'Electoral Literacy Club', 'Guess House', 'Press Release']
    }
  ];

  return (
    <>
      {/* Top Navbar */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md' : 'bg-white/80 backdrop-blur-sm'
        }`}
        style={{
          backgroundImage: 'url("./images/IIITN.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          height: '70px'
        }}
      >
        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm"></div>
        <div className="relative w-full px-4 md:px-8 lg:px-12 py-2 md:py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="text-gray-800 hover:text-orange-500 transition-colors p-2 rounded-lg hover:bg-gray-100"
              aria-label="Open Menu"
            >
              <Menu size={24} />
            </button>

            <button
              onClick={() => navigate('/')}
              className="text-gray-800 hover:text-orange-500 transition-colors p-2 rounded-lg hover:bg-gray-100"
              aria-label="Go to Home"
            >
              <Home size={24} />
            </button>

            <a href="/" className="flex items-center gap-3">
              <img
                src="./images/IIITN.png"
                alt="IIIT Nagpur"
                className="h-10 md:h-12 w-auto"
              />
              <div className="hidden md:block text-center">
                <h3 className="font-bold text-lg leading-tight">IIIT</h3>
                <span className="text-sm">Nagpur</span>
              </div>
            </a>
          </div>

          <div className="relative w-[200px] md:w-[300px] lg:w-[400px]">
            <input
              type="search"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-shadow"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>
      </nav>

      {/* Full Screen Menu */}
      <div className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
        isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        <div className={`fixed inset-y-0 left-0 w-full bg-[#151515] transform transition-transform duration-300 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:text-orange-500 transition-colors p-2 rounded-lg hover:bg-white/10"
                aria-label="Close Menu"
              >
                <X size={24} />
              </button>
              <div className="flex items-center gap-2">
                <a href="/login" className="text-white hover:text-orange-500 transition-colors">Login</a>
                <span className="text-white/50">/</span>
                <a href="/signup" className="text-white hover:text-orange-500 transition-colors">Sign Up</a>
              </div>
            </div>

            {/* Menu Content */}
            <div className="flex flex-1 overflow-hidden">
              {/* Main Menu (Left Panel) */}
              <div className="w-full md:w-80 lg:w-96 bg-[#151515] p-4 overflow-y-auto border-r border-white/10">
                <div className="space-y-1">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onMouseEnter={() => setActiveSubmenu(item.id)}
                      onClick={() => {
                        if (item.path && !item.links) {
                          navigate(item.path);
                          setIsMenuOpen(false);
                        }
                      }}
                      className={`w-full flex items-center justify-between text-white text-sm md:text-base py-3 px-4 hover:bg-white/10 transition-colors rounded-lg ${
                        activeSubmenu === item.id ? 'bg-white/10 text-orange-500' : ''
                      }`}
                    >
                      {item.title}
                      <ChevronRight size={16} className={`transform transition-transform ${
                        activeSubmenu === item.id ? 'rotate-90' : ''
                      }`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Submenu (Right Panel) */}
              <div className="hidden md:block flex-1 bg-[#151515]/90 p-6 overflow-y-auto">
                {activeSubmenu && (
                  <div className="h-full">
                    {menuItems.find(item => item.id === activeSubmenu)?.categories ? (
                      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {menuItems.find(item => item.id === activeSubmenu)?.categories?.map((category, idx) => (
                          <div key={idx} className="space-y-4">
                            <h4 className="text-white text-lg font-medium bg-orange-500 py-2 px-4 rounded-lg">
                              {category.title}
                            </h4>
                            <div className="space-y-1">
                              {category.links.map((link, linkIdx) => {
                                const slug = link
                                  .toLowerCase()
                                  .replace(/\s+/g, '-')
                                  .replace(/[^a-z0-9\-]/g, '');
                                return (
                                  <Link
                                    key={linkIdx}
                                    to={`/${menuItems.find(item => item.id === activeSubmenu)?.title.toLowerCase().replace(/\s+/g, '-')}/${slug}`}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block text-white text-sm py-2 px-4 hover:bg-white/10 transition-colors rounded-lg"
                                  >
                                    {link}
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {menuItems.find(item => item.id === activeSubmenu)?.links?.map((link, idx) => {
                          const slug = link
                            .toLowerCase()
                            .replace(/\s+/g, '-')
                            .replace(/[^a-z0-9\-]/g, '');
                          return (
                            <Link
                              key={idx}
                              to={`/${menuItems.find(item => item.id === activeSubmenu)?.title.toLowerCase().replace(/\s+/g, '-')}/${slug}`}
                              onClick={() => setIsMenuOpen(false)}
                              className="block text-white text-sm py-2 px-4 hover:bg-white/10 transition-colors rounded-lg"
                            >
                              {link}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Submenu */}
            <div className="md:hidden">
              {activeSubmenu && (
                <div className="p-4 border-t border-white/10 bg-[#1a1a1a] overflow-y-auto max-h-[60vh]">
                  {menuItems.find(item => item.id === activeSubmenu)?.categories ? (
                    <div className="space-y-6">
                      {menuItems.find(item => item.id === activeSubmenu)?.categories?.map((category, idx) => (
                        <div key={idx} className="space-y-3">
                          <h4 className="text-white text-lg font-medium bg-orange-500 py-2 px-4 rounded-lg">
                            {category.title}
                          </h4>
                          <div className="space-y-1 pl-2">
                            {category.links.map((link, linkIdx) => {
                              const slug = link
                                .toLowerCase()
                                .replace(/\s+/g, '-')
                                .replace(/[^a-z0-9\-]/g, '');
                              return (
                                <Link
                                  key={linkIdx}
                                  to={`/${menuItems.find(item => item.id === activeSubmenu)?.title.toLowerCase().replace(/\s+/g, '-')}/${slug}`}
                                  onClick={() => setIsMenuOpen(false)}
                                  className="block text-white text-sm py-2 px-4 hover:bg-white/10 transition-colors rounded-lg"
                                >
                                  {link}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {menuItems.find(item => item.id === activeSubmenu)?.links?.map((link, idx) => {
                        const slug = link
                          .toLowerCase()
                          .replace(/\s+/g, '-')
                          .replace(/[^a-z0-9\-]/g, '');
                        return (
                          <Link
                            key={idx}
                            to={`/${menuItems.find(item => item.id === activeSubmenu)?.title.toLowerCase().replace(/\s+/g, '-')}/${slug}`}
                            onClick={() => setIsMenuOpen(false)}
                            className="block text-white text-sm py-2 px-4 hover:bg-white/10 transition-colors rounded-lg"
                          >
                            {link}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-orange-500 text-white flex items-center justify-between">
              {/* <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1186&q=80"
                alt="Campus"
                className="h-8 w-auto rounded object-cover"
              /> */}
              <p className="text-sm font-medium">© 2025 IIIT Nagpur</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;