import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

const departmentTabs = [
  {
    slug: 'basic-science',
    label: 'Basic Science',
    content: (
      <>
        <p>
          The Basic Science department at IIIT Nagpur lays the foundation for interdisciplinary research. Our laboratories are equipped with cutting‐edge technology to explore physics, chemistry, mathematics, and emerging scientific phenomena.
        </p>
        <ul className="list-disc pl-6">
          <li>State-of-the-art research labs and equipment.</li>
          <li>Collaborative projects across disciplines.</li>
          <li>Dedicated faculty with extensive research backgrounds.</li>
          <li>Regular seminars and publication in top journals.</li>
        </ul>
      </>
    ),
    image: 'https://source.unsplash.com/600x400/?science,lab'
  },
  {
    slug: 'computer-science',
    label: 'Computer Science',
    content: (
      <>
        <p>
          Our Computer Science department is at the forefront of technological innovation. Emphasizing both theory and practical application, the department offers rigorous courses and research opportunities in artificial intelligence, machine learning, cybersecurity, and software development.
        </p>
        <ul className="list-disc pl-6">
          <li>Advanced programming and algorithm design labs.</li>
          <li>Industry collaborations with leading tech giants.</li>
          <li>Hackathons, coding competitions, and innovation challenges.</li>
          <li>Cutting-edge research in AI, ML, and data science.</li>
        </ul>
      </>
    ),
    image: 'https://source.unsplash.com/600x400/?computer,code'
  },
  {
    slug: 'electronics-communication',
    label: 'Electronics & Communication',
    content: (
      <>
        <p>
          The Electronics &amp; Communication department focuses on both analog and digital communication systems. With modern laboratories and research initiatives in IoT, signal processing, and VLSI design, students gain hands-on experience and real-world skills.
        </p>
        <ul className="list-disc pl-6">
          <li>Modern labs with advanced instrumentation.</li>
          <li>Strong industry interface and internship opportunities.</li>
          <li>Workshops on emerging technologies like IoT and 5G.</li>
          <li>Robust curriculum updated with global trends.</li>
        </ul>
      </>
    ),
    image: 'https://source.unsplash.com/600x400/?electronics,communication'
  },
  {
    slug: 'doctoral-programme',
    label: 'Doctoral Programme',
    content: (
      <>
        <p>
          The Doctoral Programme at IIIT Nagpur is designed to nurture research excellence. Our PhD candidates work on innovative projects under the guidance of renowned scholars and collaborate with global research communities.
        </p>
        <ul className="list-disc pl-6">
          <li>Rigorous research methodology training.</li>
          <li>Interdisciplinary research opportunities.</li>
          <li>State-of-the-art research facilities and funding support.</li>
          <li>Regular international conferences and workshops.</li>
        </ul>
      </>
    ),
    image: 'https://source.unsplash.com/600x400/?research,phd'
  },
  {
    slug: 'programs',
    label: 'Programs',
    content: (
      <>
        <p>
          The Programs subpage details the diverse academic offerings at IIIT Nagpur. From undergraduate courses to advanced postgraduate and doctoral studies, our programs are designed to equip students with both theoretical foundations and practical expertise.
        </p>
        <ul className="list-disc pl-6">
          <li>B.Tech programs focused on emerging technologies.</li>
          <li>Postgraduate diploma courses for specialized skills.</li>
          <li>M.Tech and PhD programs fostering research and innovation.</li>
          <li>Regular curriculum updates aligned with industry needs.</li>
        </ul>
      </>
    ),
    image: 'https://source.unsplash.com/600x400/?education,university'
  }
];

const Department: React.FC = () => {
  const { subpage } = useParams<{ subpage?: string }>();
  const activeSlug = subpage || 'basic-science';

  const activeTab = departmentTabs.find((tab) => tab.slug === activeSlug);

  if (!activeTab) {
    return <Navigate to="/department/basic-science" />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">Departments at IIIT Nagpur</h1>
        </div>
      </header>

      {/* Subnavigation (Tabbed Navbar) */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-4">
          {departmentTabs.map((tab) => (
            <Link
              key={tab.slug}
              to={`/department/${tab.slug}`}
              className={`px-4 py-2 rounded-full transition-colors ${
                activeSlug === tab.slug ? 'bg-orange-600' : 'bg-gray-700 hover:bg-gray-600'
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

export default Department;
