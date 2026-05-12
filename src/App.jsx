import { useEffect, useState } from 'react';

export default function App() {
  const skills = [
    'Java','Spring Boot','Spring MVC','REST APIs','Hibernate','AI Tools','SQL','PostgreSQL','React JS','HTML5','CSS3','JavaScript','Git','Server Management'
  ];

  const githubRepos = [
    { name: 'event-management-frontend', url: 'https://github.com/Muthu3-krishnan/event-management-frontend' },
    { name: 'event-management-backend', url: 'https://github.com/Muthu3-krishnan/event-management-backend' },
    { name: 'Java Projects', url: 'https://github.com/Muthu3-krishnan' },
    { name: 'Contact App', url: 'https://github.com/Muthu3-krishnan/Contact-App' }
  ];

  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % 2);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const projects = [
    {
      name: 'Event Management System',
      desc: 'Frontend: React JS deployed on Vercel | Backend: Java Spring Boot with JPA Repository | Database: PostgreSQL deployed on Render and Neon. Full-stack live application with REST APIs.'
    },
    {
      name: 'Blind Assistance OCR System',
      desc: 'Raspberry Pi solution using OCR and Text-to-Speech for visually impaired users.'
    },
    {
      name: 'Registration CRUD App',
      desc: 'Frontend: React JS | Backend: Java Spring Boot REST APIs | Database: PostgreSQL. CRUD application with responsive UI.'
    }
  ];

  return (
    <div className="min-h-screen w-full bg-black text-white">

      <section className="w-full px-10 py-20 grid md:grid-cols-2 gap-10 items-center min-h-screen">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mt-4">Muthukrishnan M</h1>
          <p className="text-2xl text-zinc-300 mt-4">Software Developer | Java Backend Developer | Full Stack Java Developer</p>
          <p className="text-zinc-400 mt-5 max-w-xl">
            Java developer skilled in Spring Boot, REST APIs, SQL, Hibernate, and React. Built live projects with strong backend and clean code. Ready to contribute from day one.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">
            <a href="https://github.com/Muthu3-krishnan" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-2xl bg-yellow-500 text-black font-semibold">GitHub</a>

            <a href="https://www.linkedin.com/in/muthukrishnan-m-560a22273/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-2xl border border-yellow-500">LinkedIn</a>

            <a href="https://drive.google.com/file/d/1fv3Xg5es5sTml4z1nNMu-Kk732iX5rwq/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-2xl bg-yellow-500 border-2 border-white text-black font-semibold hover:bg-white transition">
              Resume
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-zinc-900">Immediate Joiner</div>
          <div className="p-5 rounded-2xl bg-zinc-900">Live Projects Ready</div>
          <div className="p-5 rounded-2xl bg-zinc-900">Problem Solver</div>
          <div className="p-5 rounded-2xl bg-zinc-900">Hire Me Ready</div>
        </div>
      </section>

      <section className="w-full px-10 py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="rounded-3xl p-6 bg-zinc-900 border border-zinc-800">
            <p className="text-4xl font-bold text-yellow-500">3+</p>
            <p className="mt-2 text-zinc-300">Real Projects Built</p>
          </div>

          <div className="rounded-3xl p-6 bg-zinc-900 border border-zinc-800">
            <p className="text-4xl font-bold text-yellow-500">100%</p>
            <p className="mt-2 text-zinc-300">Ready to Join & Learn</p>
          </div>

          <div className="rounded-3xl p-6 bg-zinc-900 border border-zinc-800">
            <p className="text-4xl font-bold text-yellow-500">24/7</p>
            <p className="mt-2 text-zinc-300">Passion for Coding</p>
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-6">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {skills.map((skill) => (
            <div key={skill} className="rounded-2xl bg-zinc-900 p-4 text-center border border-zinc-800">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="w-full px-10 py-12">
        <h2 className="text-3xl font-bold mb-6">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.name} className="rounded-3xl p-6 bg-zinc-900 border border-zinc-800">

              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="mt-4 text-zinc-400">{project.desc}</p>

              {project.name === 'Event Management System' && (
                <div className="mt-4 text-sm text-zinc-300 space-y-1">
                  <p>• Manage events, venues, attendees and registrations</p>
                  <p>• Full CRUD operations with REST APIs</p>
                  <p>• Responsive React dashboard UI</p>
                  <p>• Secure backend with Spring Boot + JPA</p>
                </div>
              )}

              {project.name === 'Blind Assistance OCR System' && (
                <div className="mt-4 text-sm text-zinc-300 space-y-1">
                  <p>• Captures text from images using OCR</p>
                  <p>• Converts text into speech output</p>
                  <p>• Built using Raspberry Pi and OpenCV</p>
                  <p>• Helpful for visually impaired users</p>
                </div>
              )}

              {project.name === 'Registration CRUD App' && (
                <div className="mt-4 text-sm text-zinc-300 space-y-1">
                  <p>• Create, update and delete records</p>
                  <p>• Integrated frontend with backend APIs</p>
                  <p>• Responsive UI with React JS</p>
                  <p>• Real-time data management</p>
                </div>
              )}

              {project.name === 'Event Management System' && (
                <>
                  <div className="mt-4 relative overflow-hidden rounded-xl border border-zinc-700">
                    {slide === 0 ? (
                      <img src="/screenshots/home.png" alt="Home" className="w-full" />
                    ) : (
                      <img src="/screenshots/attendees.png" alt="Attendees" className="w-full" />
                    )}

                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                      <button onClick={() => setSlide(0)} className="w-3 h-3 rounded-full bg-white"></button>
                      <button onClick={() => setSlide(1)} className="w-3 h-3 rounded-full bg-white/50"></button>
                    </div>
                  </div>

                  <a href="https://event-management-frontend-livid-three.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-4 py-2 rounded-xl bg-yellow-500 text-black font-semibold">
                    Live Demo
                  </a>
                </>
              )}

            </div>
          ))}
        </div>
      </section>

      <section className="w-full px-10 py-12">
        <h2 className="text-3xl font-bold mb-6">Why Hire Me</h2>

        <div className="grid md:grid-cols-4 gap-4 mb-10">
          <div className="rounded-2xl bg-zinc-900 p-4 border border-zinc-800">Production REST APIs</div>
          <div className="rounded-2xl bg-zinc-900 p-4 border border-zinc-800">Clean Code & OOP</div>
          <div className="rounded-2xl bg-zinc-900 p-4 border border-zinc-800">SQL & DB Optimization</div>
          <div className="rounded-2xl bg-zinc-900 p-4 border border-zinc-800">Fast Learner & Team Ready</div>
        </div>

        <h2 className="text-3xl font-bold mb-6">GitHub Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {githubRepos.map((repo) => (
            <a key={repo.name} href={repo.url} target="_blank" rel="noopener noreferrer" className="rounded-3xl p-6 bg-zinc-900 border border-zinc-800 hover:border-yellow-400 hover:-translate-y-1 transition block">
              <h3 className="text-xl font-semibold">{repo.name}</h3>
              <p className="mt-3 text-zinc-400">View repository on GitHub</p>
            </a>
          ))}
        </div>
      </section>

      <section className="w-full px-10 py-12">
        <div className="rounded-3xl p-8 bg-zinc-900 border border-zinc-800">
          <h2 className="text-3xl font-bold mb-4">Career Focus</h2>
          <p className="text-zinc-400">
            Seeking Software Developer, Java Backend Developer, Full Stack Java Developer, or AI-focused roles.
            Fast learner with strong project experience and keen interest in modern AI technologies.
          </p>
        </div>
      </section>

      <section className="w-full px-10 py-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-3xl p-8 bg-zinc-900 border border-zinc-800">
          <h2 className="text-3xl font-bold mb-4">Education</h2>
          <p>Hindusthan Institute of Technology</p>
          <p className="text-zinc-400">B.E ECE • GPA 8.10</p>
        </div>

        <div className="rounded-3xl p-8 bg-yellow-500 text-black">
          <h2 className="text-3xl font-bold mb-4">Contact</h2>
          <p>Email: muthukrishnan666999@gmail.com</p>
          <p>Phone: +91-8883083366</p>
          <p>Salem, Tamil Nadu</p>
        </div>
      </section>

    </div>
  );
}