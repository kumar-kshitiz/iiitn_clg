import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';

/**
 * Full department data structure:
 *  - Each department has a slug, label, and an array of subpages.
 *  - Each subpage has its own slug, label, and JSX content.
 */
const departments = [
  {
    slug: 'basic-science',
    label: 'Basic Science',
    subpages: [
      {
        slug: 'about-department',
        label: 'About Department',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">About Basic Science Department</h2>
            <p>
              The Basic Science department lays the foundation for all engineering disciplines,
              covering Mathematics, Physics, and Chemistry. It emphasizes strong analytical and
              problem-solving skills.
            </p>
          </div>
        ),
      },
      {
        slug: 'bos',
        label: 'BoS',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Board of Studies (BoS)</h2>
            <p>
              The Board of Studies reviews and updates the curriculum, ensuring alignment with
              academic and industry standards. It includes senior faculty and external experts.
            </p>
          </div>
        ),
      },
      {
        slug: 'achievements',
        label: 'Achievements',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Achievements</h2>
            <p>
              Our faculty and students in Basic Science have published numerous research papers in
              reputed journals, received grants, and contributed significantly to interdisciplinary
              projects.
            </p>
          </div>
        ),
      },
      {
        slug: 'research',
        label: 'Research',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Research Areas</h2>
            <p>
              From advanced material science to applied mathematics, the department fosters
              innovative research that bridges theory and real-world applications.
            </p>
          </div>
        ),
      },
      {
        slug: 'faculty',
        label: 'Faculty',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Our Faculty</h2>
            <p>
              Our faculty includes PhD holders from prestigious institutions, bringing extensive
              teaching and research experience in their respective fields.
            </p>
          </div>
        ),
      },
      {
        slug: 'staff',
        label: 'Staff',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Supporting Staff</h2>
            <p>
              Dedicated laboratory assistants, administrative staff, and technical experts
              contribute to the smooth operation of the department.
            </p>
          </div>
        ),
      },
      {
        slug: 'projects',
        label: 'Projects',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Ongoing Projects</h2>
            <p>
              The Basic Science department collaborates with industry and government agencies on
              projects ranging from environmental monitoring to computational modeling.
            </p>
          </div>
        ),
      },
      {
        slug: 'laboratory',
        label: 'Laboratory',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Laboratory Facilities</h2>
            <p>
              Equipped with modern instruments for Physics, Chemistry, and interdisciplinary
              experiments, our labs offer hands-on experience to students.
            </p>
          </div>
        ),
      },
      {
        slug: 'events',
        label: 'Events',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Departmental Events</h2>
            <p>
              Seminars, workshops, and guest lectures by leading scientists and industry
              professionals are regularly organized for knowledge sharing.
            </p>
          </div>
        ),
      },
    ],
  },
  {
    slug: 'computer-science',
    label: 'Computer Science',
    subpages: [
      {
        slug: 'about-department',
        label: 'About Department',
        content: (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">About Computer Science Department</h2>
            <p>
              The Computer Science department focuses on AI, ML, Data Science, and software
              engineering. Students gain practical exposure through projects and industry
              internships.
            </p>
          </div>
        ),
      },
      {
        slug: 'bos',
        label: 'BoS',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Board of Studies (BoS)</h2>
            <p>
              The Board of Studies continually refines the curriculum to stay ahead of technological
              trends, ensuring graduates are industry-ready.
            </p>
          </div>
        ),
      },
      {
        slug: 'achievements',
        label: 'Achievements',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Achievements</h2>
            <p>
              The department has secured top ranks in coding competitions and produced numerous
              patents and high-impact publications.
            </p>
          </div>
        ),
      },
      {
        slug: 'research',
        label: 'Research',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Research Areas</h2>
            <p>
              Ongoing research includes AI-driven healthcare, cloud computing optimizations, and
              blockchain-based security frameworks.
            </p>
          </div>
        ),
      },
      {
        slug: 'faculty',
        label: 'Faculty',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Our Faculty</h2>
            <p>
              Expert faculty with extensive research backgrounds in machine learning, data mining,
              systems, and more.
            </p>
          </div>
        ),
      },
      {
        slug: 'staff',
        label: 'Staff',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Supporting Staff</h2>
            <p>
              Skilled lab technicians and administrative personnel ensure efficient department
              operations.
            </p>
          </div>
        ),
      },
      {
        slug: 'projects',
        label: 'Projects',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Ongoing Projects</h2>
            <p>
              Collaborative research with tech giants and government bodies on cutting-edge
              technologies, from autonomous systems to big data analytics.
            </p>
          </div>
        ),
      },
      {
        slug: 'laboratory',
        label: 'Laboratory',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Laboratory Facilities</h2>
            <p>
              State-of-the-art computing labs equipped with high-performance servers, GPU clusters,
              and specialized software tools.
            </p>
          </div>
        ),
      },
      {
        slug: 'events',
        label: 'Events',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Departmental Events</h2>
            <p>
              Hackathons, coding marathons, and tech talks featuring experts from industry and
              academia.
            </p>
          </div>
        ),
      },
    ],
  },
  {
    slug: 'electronics-communication',
    label: 'Electronics & Communication',
    subpages: [
      {
        slug: 'about-department',
        label: 'About Department',
        content: (
          <div>
            <h2 className="text-2xl font-bold">About ECE Department</h2>
            <p>
              The ECE department focuses on VLSI, embedded systems, communication protocols, and
              signal processing, providing a blend of theory and practical labs.
            </p>
          </div>
        ),
      },
      {
        slug: 'bos',
        label: 'BoS',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Board of Studies (BoS)</h2>
            <p>
              The BoS ensures the ECE curriculum remains current with evolving industry standards,
              covering topics like 5G, IoT, and more.
            </p>
          </div>
        ),
      },
      {
        slug: 'achievements',
        label: 'Achievements',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Achievements</h2>
            <p>
              Students and faculty have filed patents in antenna design and contributed to
              high-impact journals in communications technology.
            </p>
          </div>
        ),
      },
      {
        slug: 'research',
        label: 'Research',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Research Areas</h2>
            <p>
              Active research in wireless communications, sensor networks, and hardware
              accelerators for real-time processing.
            </p>
          </div>
        ),
      },
      {
        slug: 'faculty',
        label: 'Faculty',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Our Faculty</h2>
            <p>
              Experienced professors with international exposure and specialization in cutting-edge
              ECE domains.
            </p>
          </div>
        ),
      },
      {
        slug: 'staff',
        label: 'Staff',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Supporting Staff</h2>
            <p>
              Laboratory engineers and administrative staff support the department’s day-to-day
              academic and research activities.
            </p>
          </div>
        ),
      },
      {
        slug: 'projects',
        label: 'Projects',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Ongoing Projects</h2>
            <p>
              Industry-sponsored research in IoT-enabled devices, sensor integration, and energy
              harvesting technologies.
            </p>
          </div>
        ),
      },
      {
        slug: 'laboratory',
        label: 'Laboratory',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Laboratory Facilities</h2>
            <p>
              Fully equipped labs for circuit design, signal processing, robotics, and microcontroller
              programming.
            </p>
          </div>
        ),
      },
      {
        slug: 'events',
        label: 'Events',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Departmental Events</h2>
            <p>
              Seminars on cutting-edge ECE topics, design contests, and industrial visits for
              hands-on exposure.
            </p>
          </div>
        ),
      },
    ],
  },
  {
    slug: 'doctoral-programme',
    label: 'Doctoral Programme',
    subpages: [
      {
        slug: 'overview-phd',
        label: 'Overview (PhD)',
        content: (
          <div>
            <h2 className="text-2xl font-bold">PhD Overview</h2>
            <p>
              Our Doctoral Programme fosters advanced research in interdisciplinary fields. Scholars
              work closely with faculty and collaborate with global universities.
            </p>
          </div>
        ),
      },
      {
        slug: 'doctoral-programmer-features',
        label: 'Doctoral Programme Features',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Key Features</h2>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>Flexible Coursework &amp; Research Plans</li>
              <li>Scholarships &amp; Stipends for Full-Time Scholars</li>
              <li>Access to Cutting-Edge Labs &amp; Computing Resources</li>
              <li>Regular Seminars &amp; Conference Participation</li>
            </ul>
          </div>
        ),
      },
      {
        slug: 'research-areas',
        label: 'Research Areas',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Focus Areas</h2>
            <p>
              Scholars can specialize in AI, ECE, Data Science, or interdisciplinary fields bridging
              multiple engineering domains.
            </p>
          </div>
        ),
      },
      {
        slug: 'operational-details',
        label: 'Operational Details',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Programme Structure</h2>
            <p>
              A typical PhD requires coursework, a comprehensive exam, and original research leading
              to a dissertation. Scholars must maintain consistent progress reviews.
            </p>
          </div>
        ),
      },
      {
        slug: 'important-proformas',
        label: 'Important Proformas',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Documents &amp; Forms</h2>
            <p>
              Download the required forms for PhD registration, thesis submission, and progression
              reviews.
            </p>
          </div>
        ),
      },
      {
        slug: 'checklists',
        label: 'CheckLists',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Progress Checklists</h2>
            <p>
              Ensure timely submission of research proposals, progress reports, and dissertation
              drafts using our official checklists.
            </p>
          </div>
        ),
      },
      {
        slug: 'contact-us',
        label: 'Contact Us',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Get in Touch</h2>
            <p>
              For any queries regarding the Doctoral Programme, email us at
              <span className="text-orange-400"> phdadmissions@iiitn.ac.in</span>.
            </p>
          </div>
        ),
      },
    ],
  },
  {
    slug: 'programs',
    label: 'Programs',
    subpages: [
      {
        slug: 'b-tech',
        label: 'B. Tech',
        content: (
          <div>
            <h2 className="text-2xl font-bold">B.Tech Programs</h2>
            <p>
              Comprehensive undergraduate courses in CS and ECE, combining theoretical fundamentals
              with practical labs.
            </p>
          </div>
        ),
      },
      {
        slug: 'pg-diploma',
        label: 'PG Diploma',
        content: (
          <div>
            <h2 className="text-2xl font-bold">PG Diploma</h2>
            <p>
              Short-term, industry-focused programs designed for working professionals seeking
              specialized skills.
            </p>
          </div>
        ),
      },
      {
        slug: 'phd',
        label: 'PHD',
        content: (
          <div>
            <h2 className="text-2xl font-bold">PhD Programs</h2>
            <p>
              Doctoral studies under various departments, emphasizing high-impact research and
              global collaborations.
            </p>
          </div>
        ),
      },
      {
        slug: 'm-tech',
        label: 'M. Tech',
        content: (
          <div>
            <h2 className="text-2xl font-bold">M.Tech Programs</h2>
            <p>
              Advanced postgraduate curriculum focusing on research, innovation, and practical
              applications in engineering fields.
            </p>
          </div>
        ),
      },
      {
        slug: 'curriculum',
        label: 'Curriculum',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Curriculum</h2>
            <p>
              Detailed course structures, elective options, and credit requirements for each program
              offered at IIIT Nagpur.
            </p>
          </div>
        ),
      },
      {
        slug: 'reports',
        label: 'Reports',
        content: (
          <div>
            <h2 className="text-2xl font-bold">Program Reports</h2>
            <p>
              Periodic academic and outcome-based reports highlighting the success and improvements
              in our programs.
            </p>
          </div>
        ),
      },
    ],
  },
];

const Department: React.FC = () => {
  const { deptSlug, subSlug } = useParams<{
    deptSlug?: string;
    subSlug?: string;
  }>();

  // 1. If no deptSlug is provided, redirect to the first department (basic-science)
  if (!deptSlug) {
    return <Navigate to="/department/basic-science" replace />;
  }

  // 2. Find the department by slug
  const department = departments.find((d) => d.slug === deptSlug);
  if (!department) {
    // If deptSlug doesn't match any department, redirect to basic-science
    return <Navigate to="/department/basic-science" replace />;
  }

  // 3. If no subSlug is provided, redirect to the first subpage of that department
  if (!subSlug) {
    const firstSubpage = department.subpages[0];
    return <Navigate to={`/department/${deptSlug}/${firstSubpage.slug}`} replace />;
  }

  // 4. Find the subpage by subSlug
  const page = department.subpages.find((p) => p.slug === subSlug);
  if (!page) {
    // If subSlug doesn't match any subpage, redirect to the first subpage
    const firstSubpage = department.subpages[0];
    return <Navigate to={`/department/${deptSlug}/${firstSubpage.slug}`} replace />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">Department</h1>
        </div>
      </header>

      {/* Top-Level Department Navigation */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-3 flex flex-wrap gap-3">
          {departments.map((dept) => (
            <Link
              key={dept.slug}
              to={`/department/${dept.slug}/${dept.subpages[0].slug}`}
              className={`px-4 py-2 rounded-full transition-colors ${
                deptSlug === dept.slug ? 'bg-orange-600' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {dept.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Sub-Level Navigation (for the active department) */}
      <nav className="bg-gray-800">
        <div className="container mx-auto px-4 py-3 flex flex-wrap gap-3 justify-center">
          {department.subpages.map((sp) => (
            <Link
              key={sp.slug}
              to={`/department/${deptSlug}/${sp.slug}`}
              className={`px-4 py-2 rounded-full transition-colors ${
                subSlug === sp.slug ? 'bg-orange-600' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {sp.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-10 space-y-8">
        {page.content}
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
