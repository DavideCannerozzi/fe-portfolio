import type { IconType } from "react-icons";
import "./About.css";
import { FaLinkedin } from "react-icons/fa6";
import Buttons from "../Buttons/Buttons";

export default function About() {
  const LinkedinIcon: IconType = FaLinkedin;

  return (
    <section id="about">
      <h2>
        <span role="img" aria-label="waving hand" className="greeting text-3xl">
          👋🏻
        </span>
        About Me
      </h2>
      <p className="mb-6">
        Frontend Developer focused on building accessible, performant, and
        maintainable web applications with React, Next.js, and TypeScript.
      </p>
      <p className="mb-6">
        My experience includes professional development, freelance work,
        international volunteer projects, personal applications deployed to
        production, and open-source contributions.
      </p>
      <p className="mb-6">
        I work with automated testing, REST APIs, accessibility, and modern
        frontend workflows, with a strong focus on code quality and user
        experience.
      </p>
      <p className="mb-6">
        Outside development, I'm passionate about music and cinema and enjoy
        continuously improving my skills.
      </p>
      <div id="contact" className="mt-6">
        <div className="md:flex flex-column items-center gap-4">
          <Buttons text="Contact Me" href="mailto:d.cannerozzi@gmail.com" />
          <a
            href="https://www.linkedin.com/in/davide-cannerozzi-developer/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my LinkedIn profile"
          >
            <LinkedinIcon
              size={48}
              className="text-blue-800 cursor-pointer mt-6 md:mt-0"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
