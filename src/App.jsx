import { useState } from "react";
import { info, classes } from "./content.js";
import { InView, Write } from "./Write.jsx";
import "./effects.css";

const wa = (msg) => `https://wa.me/${info.phone}?text=${encodeURIComponent(msg)}`;
const hello = "Hello, I want to book the 2 free trial sessions.";

function Enquiry() {
  const [name, setName] = useState("");
  const [level, setLevel] = useState(classes[0].grades);
  const msg = `${hello}\nStudent: ${name || "-"}\nFor: ${level}`;

  return (
    <div className="form">
      <label>
        Student’s name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Class or course
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          {classes.map((c) => (
            <option key={c.grades} value={c.grades}>
              {c.grades}: {c.title}
            </option>
          ))}
        </select>
      </label>
      <a className="btn" href={wa(msg)} target="_blank" rel="noreferrer">
        Send on WhatsApp
      </a>
    </div>
  );
}

export default function App() {
  return (
    <>
      <header className="nav">
        <strong>{info.name}</strong>
        <a href={`tel:+${info.phone}`}>Call us</a>
      </header>

      <main>
        <section className="hero">
          <InView className="page">
            <h1>
              <span className="title"><Write text="Spectrum by Nainy Nanda" /></span>
              <svg className="underline" viewBox="0 0 400 18" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M4 12 C 90 3, 190 17, 260 8 S 360 6, 396 10" />
              </svg>
              <span className="sub">Tuition in Jangpura, from Class 1 to Class 12</span>
            </h1>
            <p>15 years of teaching experience. All subjects up to Class 10, Physics, Chemistry and Computer Science for 11–12, and German.</p>
            <a className="btn" href="#book">Book a free trial</a>
          </InView>
          <p className="sticky">2 trial classes, free!</p>
        </section>

        <section className="classes">
          <h2>What we teach</h2>
          {classes.map((c) => (
            <article key={c.grades}>
              <InView>
                <svg className="tick" viewBox="0 0 30 24" aria-hidden="true">
                  <path pathLength="1" d="M3 13 L11 20 L27 4" />
                </svg>
                <span>{c.grades}</span>
              </InView>
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="board">
          <InView>
            <p className="big"><Write text="15 years" speed={0.18} /></p>
            <p>of teaching experience. Come for two sessions, see how your child learns here, then decide.</p>
          </InView>
        </section>

        <section id="book" className="book">
          <div>
            <h2>Book your 2 free sessions</h2>
            <p>{info.address}<br />{info.timings}</p>
          </div>
          <Enquiry />
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {info.name}</footer>
    </>
  );
}