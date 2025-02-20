import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

const governanceData = {
  committee: [
    {
      slug: 'board-of-governors',
      label: 'Board Of Governors',
      content: (
        <>
          <p>
            The Board of Governors at IIIT Nagpur is comprised of eminent academicians and industry leaders who provide strategic direction to the institute. They meet quarterly to review progress and plan for the future.
          </p>
          <p>
            Responsibilities include setting long-term goals, ensuring academic and operational excellence, and aligning the institute’s vision with industry trends. They also ensure adherence to high standards of transparency and accountability.
          </p>
          <ul className="list-disc pl-6">
            <li>Review overall institute performance.</li>
            <li>Set strategic and academic policies.</li>
            <li>Engage in long-term planning and resource allocation.</li>
          </ul>
        </>
      ),
      image: 'https://source.unsplash.com/600x400/?governance,board'
    },
    {
      slug: 'financial-committee',
      label: 'Financial Committee',
      content: (
        <>
          <p>
            The Financial Committee is tasked with ensuring robust financial planning and management at IIIT Nagpur. They carefully review budgets, manage expenditures, and recommend efficient resource allocation.
          </p>
          <p>
            Their efforts guarantee that funds are used effectively to support both infrastructural and academic initiatives. Transparency and fiscal discipline remain their top priorities.
          </p>
          <ul className="list-disc pl-6">
            <li>Budget review and approval.</li>
            <li>Monitoring of financial performance.</li>
            <li>Implementing cost-effective measures.</li>
          </ul>
        </>
      ),
      image: 'https://source.unsplash.com/600x400/?finance,committee'
    },
    {
      slug: 'senate',
      label: 'Senate',
      content: (
        <>
          <p>
            The Senate plays a crucial role in academic governance at IIIT Nagpur. It is composed of senior faculty members and industry experts who work together to update curricula, drive research initiatives, and enhance academic standards.
          </p>
          <p>
            Regular meetings, rigorous discussions, and policy reviews ensure that the institute stays at the forefront of technological education.
          </p>
          <ul className="list-disc pl-6">
            <li>Review and update academic policies.</li>
            <li>Drive interdisciplinary research initiatives.</li>
            <li>Ensure alignment with global academic standards.</li>
          </ul>
        </>
      ),
      image: 'https://source.unsplash.com/600x400/?university,senate'
    },
    {
      slug: 'building-works-committee',
      label: 'Building Works Committee',
      content: (
        <>
          <p>
            The Building Works Committee oversees all infrastructural development projects at the institute. Their role is to ensure that construction and renovation projects adhere to modern standards of safety, sustainability, and design.
          </p>
          <p>
            They work closely with architects, engineers, and external contractors to create an environment that is both inspiring and conducive to learning.
          </p>
          <ul className="list-disc pl-6">
            <li>Oversee campus infrastructure projects.</li>
            <li>Maintain and upgrade facilities.</li>
            <li>Ensure adherence to safety and sustainability standards.</li>
          </ul>
        </>
      ),
      image: 'https://source.unsplash.com/600x400/?construction,university'
    }
  ],
  administration: [
    {
      slug: 'chairman',
      label: 'Chairman',
      content: (
        <>
          <p>
            The Chairman is the highest authority on the board, providing visionary leadership and strategic oversight. This role is crucial for maintaining the institute’s direction and ensuring that all decisions align with the long-term goals.
          </p>
          <p>
            The Chairman also represents the institute in national and international forums, building partnerships and driving collaborative initiatives.
          </p>
          <ul className="list-disc pl-6">
            <li>Provide strategic leadership.</li>
            <li>Represent the institute externally.</li>
            <li>Foster collaborative relationships with stakeholders.</li>
          </ul>
        </>
      ),
      image: 'https://source.unsplash.com/600x400/?chairman,leadership'
    },
    {
      slug: 'director',
      label: 'Director',
      content: (
        <>
          <p>
            The Director is responsible for managing the day-to-day operations and academic affairs of IIIT Nagpur. With a focus on innovation and efficiency, the Director ensures that academic programs and research initiatives remain at the cutting edge.
          </p>
          <p>
            Their leadership style fosters a culture of collaboration, excellence, and continuous improvement throughout the institute.
          </p>
          <ul className="list-disc pl-6">
            <li>Oversee academic and administrative functions.</li>
            <li>Drive innovation and research.</li>
            <li>Coordinate interdisciplinary projects and initiatives.</li>
          </ul>
        </>
      ),
      image: 'https://source.unsplash.com/600x400/?director,university'
    },
    {
      slug: 'registrar',
      label: 'Registrar',
      content: (
        <>
          <p>
            The Registrar manages critical administrative functions including admissions, examinations, and academic record maintenance. This role is vital for ensuring transparency, accuracy, and efficiency in the institute’s administrative processes.
          </p>
          <p>
            By maintaining meticulous records and streamlined processes, the Registrar supports a robust academic environment.
          </p>
          <ul className="list-disc pl-6">
            <li>Maintain academic records and documentation.</li>
            <li>Coordinate admissions and examination processes.</li>
            <li>Facilitate effective communication between departments.</li>
          </ul>
        </>
      ),
      image: 'https://source.unsplash.com/600x400/?registrar,office'
    },
    {
      slug: 'staff',
      label: 'Staff',
      content: (
        <>
          <p>
            The institute’s staff comprises dedicated professionals who provide essential administrative, technical, and support services. They play a key role in ensuring that the campus runs smoothly and efficiently.
          </p>
          <p>
            Their commitment to excellence creates a nurturing and supportive environment that enhances both academic and extracurricular activities.
          </p>
          <ul className="list-disc pl-6">
            <li>Provide essential administrative support.</li>
            <li>Ensure smooth campus operations.</li>
            <li>Foster a collaborative and inclusive environment.</li>
          </ul>
        </>
      ),
      image: 'https://source.unsplash.com/600x400/?staff,team'
    }
  ]
};

// Combine all governance subpages into a single array.
const governanceTabs = [...governanceData.committee, ...governanceData.administration];

const Governance: React.FC = () => {
  // Get the subpage slug from the URL (e.g., "board-of-governors")
  const { subpage } = useParams<{ subpage?: string }>();
  const activeSlug = subpage || 'board-of-governors';

  // Find the active governance tab
  const activeTab = governanceTabs.find((tab) => tab.slug === activeSlug);

  if (!activeTab) {
    return <Navigate to="/governance/board-of-governors" />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">Governance at IIIT Nagpur</h1>
        </div>
      </header>

      {/* Subnavigation (Tabbed Navbar) */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-4">
          {governanceTabs.map((tab) => (
            <Link
              key={tab.slug}
              to={`/governance/${tab.slug}`}
              className={`px-4 py-2 rounded-full transition-colors ${
                activeSlug === tab.slug
                  ? 'bg-orange-600'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <img
              src={activeTab.image}
              alt={activeTab.label}
              className="rounded-lg shadow-lg w-full object-cover transform hover:scale-105 transition duration-300"
            />
          </div>
          <div className="flex-1 space-y-4">
            <h2 className="text-3xl font-bold">{activeTab.label}</h2>
            <div className="text-lg space-y-2">{activeTab.content}</div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 py-4">
        <div className="container mx-auto text-center text-gray-500">
          &copy; {new Date().getFullYear()} IIIT Nagpur. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Governance;
