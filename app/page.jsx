"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4">
        <img
          src="/profile.jpg"
          className="w-36 h-36 rounded-full border-4 border-blue-500 shadow-xl"
        />

        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text mt-4">
          MD Mamun Molla
        </h1>

        <p className="text-gray-400 mt-2">Full Stack Developer</p>

        <p className="max-w-xl mt-4 text-gray-500">
          Passionate developer skilled in React, Node.js, FastAPI & MongoDB. I
          build scalable real-world applications.
        </p>

        <div className="mt-6 flex gap-4">
          <a
            href="/resume.pdf"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl shadow-lg transition"
          >
            Download CV
          </a>
          <a href="https://github.com/mamun007molla" target="_blank">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/md-mamun-molla-01a97b3a0"
            target="_blank"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="text-gray-400">
          BSc in CSE at BRAC University. Experienced in full-stack development
          with modern tech stack and REST APIs.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <ProjectCard
            title="Blood Donation Platform"
            link="/projects/blood-donation"
            desc="Full stack donor system"
          />
          <ProjectCard
            title="Toytopia"
            link="/projects/toytopia"
            desc="E-commerce app"
          />
          <ProjectCard
            title="Portfolio Website"
            link="/projects/portfolio"
            desc="Personal portfolio"
          />
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p>Email: molla4mamun@gmail.com</p>
        <p>Phone: 01778930553</p>
        <a href="mailto:molla4mamun@gmail.com" className="text-blue-400">
          Send Email
        </a>
      </section>

      <Footer />
    </main>
  );
}
