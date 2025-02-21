import React, { useState } from 'react';
import { Outlet } from "react-router-dom";
import Sidebar from './components/Sidebar';
// import Content from './components/Content';
import { MenuItem, Section } from './types';

const menuItems: MenuItem[] = [
  {
    id: 'about',
    title: 'About Us',
    icon: 'Info',
    subItems: [
      { id: 'about-history', title: 'History' },
      { id: 'about-mission', title: 'Mission & Vision' },
      { id: 'about-leadership', title: 'Leadership' }
    ]
  },

  {
    id: 'news-updates',
    title: 'News Updates',
    icon: 'Newspaper',
    subItems: [
        { id: 'news-latest', title: 'Latest News' },
        { id: 'news-events', title: 'Events' },
        { id: 'news-announcements', title: 'Announcements' }
    ]
},
//   {
//     id: 'governance',
//     title: 'Governance',
//     icon: 'Building2',
//     subItems: [
//       { id: 'governance-board', title: 'Board of Directors' },
//       { id: 'governance-committees', title: 'Committees' },
//       { id: 'governance-policies', title: 'Policies' }
//     ]
//   },
//   {
//     id: 'department',
//     title: 'Department',
//     icon: 'BookOpen',
//     subItems: [
//       { id: 'department-cs', title: 'Computer Science' },
//       { id: 'department-it', title: 'Information Technology' },
//       { id: 'department-mech', title: 'Mechanical' },
//       { id: 'department-civil', title: 'Civil' }
//     ]
//   },
//   {
//     id: 'admissions',
//     title: 'Admissions',
//     icon: 'UserPlus',
//     subItems: [
//       { id: 'admissions-process', title: 'Admission Process' },
//       { id: 'admissions-requirements', title: 'Requirements' },
//       { id: 'admissions-fees', title: 'Fees Structure' }
//     ]
//   },
//   {
//     id: 'alumni',
//     title: 'Alumni',
//     icon: 'Users',
//     subItems: [
//       { id: 'alumni-network', title: 'Alumni Network' },
//       { id: 'alumni-events', title: 'Events' },
//       { id: 'alumni-achievements', title: 'Notable Achievements' }
//     ]
//   },
//   {
//     id: 'placements',
//     title: 'Placements',
//     icon: 'Briefcase',
//     subItems: [
//       { id: 'placements-stats', title: 'Statistics' },
//       { id: 'placements-companies', title: 'Companies' },
//       { id: 'placements-preparation', title: 'Preparation' }
//     ]
//   },
  {
    id: 'students',
    title: 'Students',
    icon: 'GraduationCap',
    subItems: [
      { id: 'students-activities', title: 'Activities',path: "/students/activities" },
      { id: 'students-clubs', title: 'Clubs', path: "/students/clubs"  },
      { id: 'students-achievements', title: 'Scolarships', path: "/students/scholarships"  }
    ]
  },
//   {
//     id: 'nirf',
//     title: 'NIRF',
//     icon: 'BarChart',
//     subItems: [
//       { id: 'nirf-ranking', title: 'Current Ranking' },
//       { id: 'nirf-parameters', title: 'Parameters' },
//       { id: 'nirf-reports', title: 'Reports' }
//     ]
//   },
//   {
//     id: 'others',
//     title: 'Others',
//     icon: 'MoreHorizontal',
//     subItems: [
//       { id: 'others-facilities', title: 'Facilities' },
//       { id: 'others-infrastructure', title: 'Infrastructure' },
//       { id: 'others-contact', title: 'Contact Us' }
//     ]
//   }
];

const generateSections = (items: MenuItem[]): Section[] => {
  const sections: Section[] = [];
  items.forEach(item => {
    sections.push({
      id: item.id,
      title: item.title,
      content: `This is the main ${item.title} section.`
    });
    item.subItems?.forEach(subItem => {
      sections.push({
        id: subItem.id,
        title: `${item.title} - ${subItem.title}`,
        content: `This is the ${subItem.title} section under ${item.title}.`
      });
    });
  });
  return sections;
};

const sections = generateSections(menuItems);

function Front() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId)
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const currentSection = sections.find(section => section.id === activeSection) || sections[0];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar
        items={menuItems}
        activeItem={activeSection}
        expandedMenus={expandedMenus}
        onItemClick={handleSectionChange}
        onToggleMenu={toggleMenu}
      />
      <div className="flex-1 p-6">
        <Outlet /> {/* This loads different pages dynamically */}
      </div>
      {/* <Content activeSection={currentSection} /> */}
    </div>
  );
}

export default Front