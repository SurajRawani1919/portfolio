import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, Menu, Play, X } from "lucide-react";
import {
  certifications,
  leadership,
  navLinks,
  photoCredits,
  processSteps,
  profile,
  projects,
  scenes,
  skillGroups,
  softSkills,
} from "./data";
import Career from "./Career";
import IdCard from "./IdCard";
import IntroVideo from "./IntroVideo";
import { Cutout } from "./Poster";
import Reel from "./Reel";

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.586 2 12.253c0 4.537 2.865 8.382 6.839 9.74.5.094.683-.223.683-.494 0-.243-.009-.888-.014-1.743-2.782.62-3.369-1.377-3.369-1.377-.455-1.183-1.11-1.498-1.11-1.498-.908-.638.069-.625.069-.625 1.004.072 1.532 1.06 1.532 1.06.892 1.57 2.341 1.116 2.91.854.091-.663.35-1.116.636-1.372-2.22-.26-4.555-1.14-4.555-5.077 0-1.122.39-2.04 1.029-2.759-.103-.26-.446-1.302.098-2.714 0 0 .84-.276 2.75 1.054A9.3 9.3 0 0 1 12 6.91a9.3 9.3 0 0 1 2.504.346c1.909-1.33 2.748-1.054 2.748-1.054.546 1.412.202 2.454.1 2.714.64.719 1.028 1.637 1.028 2.759 0 3.947-2.339 4.814-4.566 5.069.359.318.679.944.679 1.904 0 1.374-.012 2.482-.012 2.82 0 .273.18.593.688.492C19.138 20.631 22 16.787 22 12.253 22 6.586 17.523 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// Fetch first so browsers that open PDFs inline still save the file.
const downloadResume = async (e) => {
  e.preventDefault();
  const resumeUrl = profile.resume;
  try {
    const res = await fetch(resumeUrl);
    if (!res.ok) throw new Error("Resume not found");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Suraj_Kumar_Rawani_Resume.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  } catch {
    window.open(resumeUrl, "_blank", "noopener,noreferrer");
  }
};

function ResumeLink({ className }) {
  return (
    <a
      className={className}
      href={profile.resume}
      download="Suraj_Kumar_Rawani_Resume.pdf"
      onClick={downloadResume}
    >
      <Download size={16} aria-hidden="true" /> Resume
    </a>
  );
}

function ProjectPoster({ project }) {
  return (
    <article className="project" id={project.art}>
      <div className={`poster sheet-${project.sheet} poster-${project.art}`}>
        <span className="poster-disc" />
        <motion.div
          className="poster-art"
          initial={{ y: 48, rotate: -4 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Cutout art={project.art} />
        </motion.div>
        <h3>
          <span>{project.hook}</span> {project.title}
        </h3>
      </div>
      <p>{project.body}</p>
      <p className="project-tags">{project.tags.join(", ")}</p>
      {(project.github || project.live) && (
        <p className="project-links">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
              Open it live
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on GitHub`}
            >
              View code
            </a>
          )}
        </p>
      )}
    </article>
  );
}

const firstPhase = () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "play";
  try {
    return sessionStorage.getItem("reel-built") ? "play" : "empty";
  } catch {
    return "empty";
  }
};

const agentDots = Array.from({ length: 12 }, (_, i) => <i key={i} />);

export default function App() {
  // empty: nothing yet, build: the reel assembles at speed, play: the finished reel
  const [phase, setPhase] = useState(firstPhase);
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [formStatus, setFormStatus] = useState("");
  const [formSending, setFormSending] = useState(false);

  useEffect(() => {
    const ids = ["home", ...navLinks.map((l) => l.href.slice(1))];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -65% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // past the hero the bar leaves the laptop and spans the page
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), {
      rootMargin: "-60px 0px 0px 0px",
    });
    io.observe(document.querySelector(".hero"));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const first = String(data.get("firstName") || "").trim();
    const last = String(data.get("lastName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const fullName = `${first} ${last}`.trim();

    setFormSending(true);
    setFormStatus("Sending your message…");

    try {
      if (!profile.web3formsAccessKey) {
        throw new Error("SETUP_REQUIRED");
      }

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: profile.web3formsAccessKey,
          name: fullName,
          email,
          message,
          subject: `Portfolio inquiry from ${fullName}`,
          from_name: "Portfolio Contact Form",
          replyto: email,
        }),
      });

      const result = await res.json().catch(() => ({}));
      if (!res.ok || result.success === false) {
        throw new Error(result.message || "Failed to send");
      }

      setFormStatus("Message sent. I will reply soon.");
      form.reset();
    } catch (err) {
      if (String(err?.message) === "SETUP_REQUIRED") {
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
          `Portfolio inquiry from ${fullName}`
        )}&body=${encodeURIComponent(`${message}\n\n${fullName}\n${email}`)}`;
        setFormStatus(
          `Opening your email app with this message. If nothing opens, write to ${profile.email}`
        );
      } else {
        setFormStatus(
          `Could not send right now. Email me directly at ${profile.email}`
        );
      }
    } finally {
      setFormSending(false);
    }
  };

  return (
    <div className="page">
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <div className="caption" id="home">
        <div className="caption-pill">
          <a className="app-icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon size={22} />
          </a>
          <a className="app-icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon size={20} />
          </a>
          <h1>Suraj builds AI you can check.</h1>
          <p>{profile.role} in New Delhi, working on RAG, LLM evaluation and robotics data.</p>
          <div className="actions">
            <a className="btn btn-red" href="#projects">
              See the projects
            </a>
            <a className="btn btn-paper" href="#contact">
              Write to me
            </a>
          </div>
        </div>
      </div>
      <header className={`bar is-${phase} ${stuck ? "is-stuck" : ""}`}>
        <div className="bar-inner">
          <a className="brand" href="#home" aria-label={`${profile.name}, back to top`}>
            <i>
              <Play size={12} fill="currentColor" aria-hidden="true" />
            </i>
            <span>Made by</span> Suraj Rawani
          </a>
          <nav id="menu" className={menuOpen ? "open" : ""} aria-label="Main">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href.slice(1) ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="file-name" aria-hidden="true">
            <b>suraj_portfolio</b>
            {phase === "play" ? `saved, ${scenes.length} scenes` : "assembling live"}
          </p>
          <p className="agent-count" aria-hidden="true">
            <span>{agentDots}</span>
            {phase === "play" ? "2 agents active" : "12 agents working"}
          </p>
          <ResumeLink className="btn btn-export" />
          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" aria-label="Reel editor">
          <Reel phase={phase} setPhase={setPhase} />
        </section>

        <section className="section about sheet-ink" id="about">
          <div className="wrap about-grid">
            <IdCard />
            <div className="about-copy">
              <h2 className="title">Hello, I’m {profile.name}</h2>
              <p className="lede">
                I have over a year of hands-on work in Generative AI applications, RAG
                pipelines, LLM evaluation and robotics data.
              </p>
              <p>
                I also build the backend services and Physical AI data pipelines around them,
                mostly with Python, LangChain and FastAPI.
              </p>
              <p className="socials">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <GithubIcon /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <LinkedinIcon /> LinkedIn
                </a>
                <a href={`mailto:${profile.email}`}>
                  <Mail size={18} aria-hidden="true" /> Email
                </a>
              </p>
            </div>
            <IntroVideo />
          </div>
        </section>

        <section className="section work sheet-cream" id="projects">
          <div className="wrap">
            <h2 className="title title-huge">Twelve projects, twelve posters</h2>
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectPoster key={project.title} project={project} />
              ))}
            </div>
            <p className="more">
              <a href={profile.github} target="_blank" rel="noreferrer">
                See the rest on GitHub
              </a>
            </p>
          </div>
        </section>

        <Career />

        <section className="section skills sheet-cream" id="skills">
          <div className="wrap">
            <h2 className="title">The tools I cut with</h2>
            <dl className="skill-list">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <dt>{group.title}</dt>
                  <dd>{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="process" id="process" aria-labelledby="process-title">
          <h2 className="process-title sheet-red" id="process-title">
            <span className="wrap">How an idea becomes a working AI system</span>
          </h2>
          <ol className="process-strip">
            {processSteps.map((step, i) => (
              <li key={step.title} className={`sheet-${["cream", "red", "ink", "coal"][i]}`}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section people sheet-cream" id="leadership">
          <div className="wrap">
            <h2 className="title">Beyond the day job</h2>
            <div className="lead-list">
              {leadership.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="lead-role">{item.role}</p>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>

            <div className="people-grid">
              <div id="soft-skills">
                <h2 className="title title-sub">Working with me</h2>
                <dl className="soft-list">
                  {softSkills.map((skill) => (
                    <div key={skill.title}>
                      <dt>{skill.title}</dt>
                      <dd>{skill.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div id="certs">
                <h2 className="title title-sub">Certifications</h2>
                <ul className="cert-list">
                  {certifications.map((cert) => (
                    <li key={cert.title}>
                      <h3>{cert.title}</h3>
                      <p>{cert.issuer}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="contact sheet-red" id="contact">
          <div className="wrap contact-grid">
            <div className="contact-side">
              <h2 className="title title-huge">Hiring? Write to me.</h2>
              <div className="contact-art">
                <span className="poster-disc" />
                <Cutout art="phone" />
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="firstName">First name</label>
                <input id="firstName" name="firstName" autoComplete="given-name" required />
              </div>
              <div className="field">
                <label htmlFor="lastName">Last name</label>
                <input id="lastName" name="lastName" autoComplete="family-name" required />
              </div>
              <div className="field wide">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="field wide">
                <label htmlFor="message">Your message</label>
                <textarea id="message" name="message" rows="5" required />
              </div>
              <label className="consent wide">
                <input type="checkbox" required />
                <span>I give permission to contact me at this email address.</span>
              </label>
              <button className="btn btn-ink wide" type="submit" disabled={formSending}>
                {formSending ? "Sending…" : "Send message"}
              </button>
              <p className="form-note wide" role="status">
                {formStatus}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="foot sheet-ink">
        <div className="wrap">
          <div className="foot-top">
            <p className="foot-line">
              Open to AI/ML roles and collaborations in {profile.openLocations}.
            </p>
            <p className="foot-links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </p>
          </div>
          <p className="credits">
            Photographs, cut out and halftoned:{" "}
            {photoCredits.map((c, i) => (
              <span key={c.url}>
                <a href={c.url} target="_blank" rel="noreferrer">
                  {c.by}
                </a>{" "}
                ({c.licence}){i < photoCredits.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </footer>
    </div>
  );
}
