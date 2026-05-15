export default function Portfolio() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "Responsive portfolio website built using React.js and Tailwind CSS with reusable UI components and modern layouts.",
    },
    {
      title: "Task Management Web Application",
      desc: "Task management app with CRUD operations and local storage functionality using React.js and JavaScript.",
    },
    {
      title: "Weather Dashboard Application",
      desc: "Real-time weather dashboard with API integration and responsive UI designed using Tailwind CSS.",
    },
    {
      title: "Python Automation Scripts",
      desc: "Python scripts for automating repetitive file handling and data processing tasks.",
    },
  ];

  const skills = [
    "C++",
    "JavaScript",
    "Python",
    "React.js",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "DSA",
    "Git",
    "GitHub",
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Hi, I'm <span className="text-gray-400">Aviral Mishra</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              B.Tech Computer Science student passionate about frontend
              development, Data Structures & Algorithms, and building scalable
              web applications.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="https://github.com/aviralmishra0239"
                target="_blank"
                className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/aviral-mishra-33b65537b/"
                target="_blank"
                className="px-6 py-3 rounded-2xl border border-gray-600 hover:bg-gray-900 transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-700">
            <h2 className="text-2xl font-semibold mb-4">Professional Summary</h2>
            <p className="text-gray-300 leading-relaxed">
              Proficient in C++, JavaScript, Python, React, and Tailwind CSS
              with hands-on experience building responsive web applications and
              solving 100+ algorithmic problems on LeetCode. Interested in
              hackathons, collaborative coding environments, and scalable
              software solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold mb-10">Education</h2>

          <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 shadow-lg">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
              <div>
                <h3 className="text-2xl font-semibold">
                  B.Tech in Computer Science
                </h3>
                <p className="text-gray-400 mt-2">ABES Engineering College</p>
              </div>

              <div className="text-gray-300">
                <p>2025 - 2029</p>
                <p className="mt-1 font-semibold">CGPA: 8.5/10</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold mb-10">Skills</h2>

          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="px-5 py-3 rounded-2xl bg-gray-900 border border-gray-700 hover:border-gray-500 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold mb-10">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-3xl p-8 border border-gray-800 hover:scale-[1.02] transition duration-300 shadow-lg"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {project.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold mb-10">Experience</h2>

          <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 shadow-lg">
            <h3 className="text-2xl font-semibold mb-4">Student Developer</h3>

            <ul className="space-y-3 text-gray-300 list-disc pl-5">
              <li>
                Practicing Data Structures and Algorithms for competitive
                programming.
              </li>
              <li>
                Developing responsive frontend applications using React.js and
                Tailwind CSS.
              </li>
              <li>
                Building Python-based automation tools and improving
                problem-solving skills.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold mb-10">Achievements</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-900 rounded-3xl p-6 border border-gray-800">
              <h3 className="text-3xl font-bold">100+</h3>
              <p className="text-gray-400 mt-2">
                Problems solved on LeetCode
              </p>
            </div>

            <div className="bg-gray-900 rounded-3xl p-6 border border-gray-800">
              <h3 className="text-3xl font-bold">React + Tailwind</h3>
              <p className="text-gray-400 mt-2">
                Built multiple responsive frontend projects
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h2 className="text-4xl font-bold mb-6">Contact</h2>

          <p className="text-gray-400 text-lg">
            Open to internships, hackathons, and collaborative opportunities.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-8 text-lg">
            <a
              href="mailto:aviralmishra448@gmail.com"
              className="hover:text-gray-300 transition"
            >
              aviralmishra448@gmail.com
            </a>

            <a
              href="https://github.com/aviralmishra0239"
              target="_blank"
              className="hover:text-gray-300 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/aviral-mishra-33b65537b/"
              target="_blank"
              className="hover:text-gray-300 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
