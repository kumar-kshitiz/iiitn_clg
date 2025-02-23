import React, { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import "../styles/navbar.css";


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);
  const navigate = useNavigate();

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
          links: ['Board Of Governors', 'Financial Committee', 'Senate', 'Building Works Committee'],
        },
        {
          title: 'Administration',
          links: ['Chairman', 'Director', 'Registrar', 'Staff'],
        },
      ],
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
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-sm z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="text-gray-800 hover:text-gray-600 transition-colors"
          >
            <Menu size={24} />
          </button>

          <a href="/" className="flex items-center gap-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/7/77/IIIT_Nagpur_Logo.png"
              alt="IIIT Nagpur"
              className="h-12 w-auto"
            />
            <div className="text-center">
              <h3 className="font-bold text-lg leading-tight">IIIT</h3>
              <span className="text-sm">Nagpur</span>
            </div>
          </a>

          <div className="relative">
            <input
              type="search"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>
      </nav>

      {/* Full Screen Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-[#151515] z-50 overflow-hidden">
          <button
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-4 left-4 text-white hover:text-gray-300 transition-colors"
          >
            <X size={24} />
          </button>

          <div className="flex h-full">
            {/* Main Menu (Left Panel) */}
            <div className="w-64 bg-[#151515] p-6 flex flex-col space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onMouseEnter={() => setActiveSubmenu(item.id)}
                  onClick={() => {
                    // Navigate immediately only if the item has a path and NO submenu options.
                    if (item.path && !item.links) {
                      navigate(item.path);
                      setIsMenuOpen(false);
                    }
                  }}
                  className={`text-white text-lg py-3 px-4 text-left hover:bg-white/20 transition-colors rounded-lg ${
                    activeSubmenu === item.id ? 'bg-white/20' : ''
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>

            {/* Submenu (Right Panel) */}
            <div className="flex-1 bg-[#151515]/90 p-8">
              {activeSubmenu && (
                <div className="h-full overflow-y-auto">
                  {menuItems.find(item => item.id === activeSubmenu)?.categories ? (
                    // For items with categories (grouped submenu)
                    <div className="grid grid-cols-2 gap-8">
                      {menuItems.find(item => item.id === activeSubmenu)?.categories?.map((category, idx) => (
                        <div key={idx} className="space-y-4">
                          <h4 className="text-white text-xl font-medium bg-orange-500 py-2 px-4 rounded-lg text-center">
                            {category.title}
                          </h4>
                          <div className="space-y-2">
                          {category.links.map((link, linkIdx) => {
                          // Make URL-friendly slugs
                          const linkSlug = link
                            .toLowerCase()
                            .replace(/\s+/g, '-')
                            .replace(/[^a-z0-9-]/g, '');

                          // Identify the main item (e.g., "GOVERNANCE", "DEPARTMENT")
                          const mainTitle = menuItems.find(item => item.id === activeSubmenu)?.title;

                          // Identify the category (e.g., "Committee", "Administration", "Basic Science", etc.)
                          const categorySlug = category.title
                            .toLowerCase()
                            .replace(/\s+/g, '-')
                            .replace(/[^a-z0-9-]/g, '');

                          // Decide the final path based on the main title & category
                          let finalPath = `/${mainTitle?.toLowerCase().replace(/\s+/g, '-')}/${linkSlug}`;

                          // For "GOVERNANCE", we want "/governance/committee/..." or "/governance/administration/..."
                          if (mainTitle === 'GOVERNANCE') {
                            if (category.title === 'Committee') {
                              // e.g. /governance/committee/board-of-governors
                              finalPath = `/governance/committee/${linkSlug}`;
                            } else if (category.title === 'Administration') {
                              // e.g. /governance/administration/chairman
                              finalPath = `/governance/administration/${linkSlug}`;
                            }
                          }

                          // For "DEPARTMENT", we want "/department/basic-science/about-department"
                          if (mainTitle === 'DEPARTMENT') {
                            // e.g. /department/basic-science/about-department
                            finalPath = `/department/${categorySlug}/${linkSlug}`;
                          }

                          // If you need special handling for "ADMISSIONS," "ALUMNI," etc., you can add more conditions here

                          return (
                            <Link
                              key={linkIdx}
                              to={finalPath}
                              onClick={() => setIsMenuOpen(false)}
                              className="block text-white py-3 px-4 hover:bg-white/20 transition-colors rounded-lg border-b border-white/20"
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
                    // For items with a simple links array
                    <div className="space-y-2">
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
                            className="block text-white py-3 px-4 hover:bg-white/20 transition-colors rounded-lg border-b border-white/20"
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

          {/* Bottom Bar */}
          <div className="absolute bottom-0 left-0 w-full bg-orange-500 px-6 py-3 flex justify-between items-center">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1186&q=80"
              alt="Campus"
              className="h-8 w-auto rounded"
            />
            <div className="flex items-center gap-2 text-white">
              <a href="#" className="hover:underline">Login</a>
              <span>/</span>
              <a href="#" className="hover:underline">Sign-Up</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
