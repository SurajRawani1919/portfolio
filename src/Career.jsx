import { education, experience } from "./data";

const month = (s) => {
  const [y, m] = s.split("-").map(Number);
  return y * 12 + (m - 1);
};
const START = month("2022-01");
const END = month("2028-01");
const at = (m) => ((m - START) / (END - START)) * 100;
const today = new Date();
const NOW = today.getFullYear() * 12 + today.getMonth() + today.getDate() / 31;

const clips = [
  ...education.map((e) => ({ ...e, track: "Study", label: e.short, detail: e.title.split(", ")[1] })),
  ...experience
    .filter((e) => e.from)
    .map((e) => ({ ...e, track: e.badge, label: e.org.split(",")[0], detail: e.title })),
].map((c) => {
  const from = month(c.from);
  const to = c.to ? month(c.to) + 1 : NOW;
  return { ...c, left: at(from), width: at(to) - at(from) };
});
const tracks = ["Study", "Internship", "Full-time", "Contract"];
const years = [2022, 2023, 2024, 2025, 2026, 2027];

export default function Career() {
  return (
    <section className="section career" id="experience">
      <div className="wrap">
        <h2 className="title">Since 2022, on one timeline</h2>

        <div className="career-scroll" tabIndex={0} role="region" aria-label="Career timeline">
          <div className="career-line">
            <div className="career-years">
              {years.map((y) => (
                <span key={y}>{y}</span>
              ))}
            </div>
            {tracks.map((t) => (
              <div className="career-track" key={t} data-track={t}>
                <span className="career-name">{t}</span>
                <div className="career-lane">
                  {clips
                    .filter((c) => c.track === t)
                    .map((c) => (
                      <div
                        key={c.label}
                        className={`career-clip ${c.width < 14 ? "is-short" : ""}`}
                        style={{ "--left": `${c.left}%`, "--span": `${c.width}%` }}
                      >
                        <span>
                          <b>{c.label}</b> {c.detail}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
            <div className="career-now" aria-hidden="true">
              <span style={{ "--left": `${at(NOW)}%` }}>
                <b>Now</b>
              </span>
            </div>
          </div>
        </div>

        <div className="roles">
          {experience.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              {item.org && (
                <p className="role-org">
                  {item.org}
                  <br />
                  {item.dates}
                </p>
              )}
              <ul>
                {item.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {item.tech && <p className="role-tech">{item.tech.join(", ")}</p>}
            </article>
          ))}
        </div>

        <ul className="edu">
          {education.map((e) => (
            <li key={e.title}>
              <strong>{e.title}</strong>
              <span>{e.meta}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
