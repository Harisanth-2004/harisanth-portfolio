import { CONTENT, PERSON } from "@/lib/portfolio-data";

export function Compact() {
  const content = CONTENT.mgmt;
  return (
    <main className="compact-page" id="main">
      <header className="compact-header">
        <a href="/" className="compact-name">B Harisanth Krishna<span>.</span></a>
        <nav aria-label="Portfolio links"><a href="/">Full portfolio</a><a href={`https://${PERSON.linkedin}`} target="_blank" rel="noreferrer">LinkedIn</a></nav>
      </header>
      <section className="compact-intro">
        <p className="compact-kicker">PGDM · Muthoot Business School · 2026–2028</p>
        <h1>Manager shaped by engineering.</h1>
        <p className="compact-lede">I began noticing the people, projects and resources behind every technical outcome. Now I’m exploring marketing, where customer insight and thoughtful decisions can shape stronger brands.</p>
        <p className="compact-links"><a href={`https://${PERSON.linkedin}`} target="_blank" rel="noreferrer">LinkedIn profile</a><a href={`mailto:${PERSON.email}`}>Email me</a></p>
      </section>
      <section className="compact-section" aria-labelledby="compact-experience"><h2 id="compact-experience">Experience</h2>{content.experience.map((item)=><article className="compact-row" key={item.id}><div><h3>{item.title}</h3><p>{item.org}</p></div><span>{item.date}</span><p className="compact-summary">{item.summary}</p></article>)}</section>
      <section className="compact-section" aria-labelledby="compact-work"><h2 id="compact-work">Selected work</h2>{content.projects.map((project)=><article className="compact-row" key={project.id}><div><h3>{project.title}</h3><p>{project.kind}</p></div><p className="compact-summary">{project.summary}</p><p className="compact-summary">{project.points[0]}</p></article>)}</section>
      <section className="compact-section" aria-labelledby="compact-education"><h2 id="compact-education">Education & recognition</h2>{content.education.map((item)=><article className="compact-row compact-education" key={item.institution}><div><h3>{item.degree}</h3><p>{item.institution}</p></div><span>{item.period}</span></article>)}<p className="compact-highlight">NTSE scholarship holder · Cleared both the state and national level examinations to qualify.</p></section>
      <section className="compact-section" aria-labelledby="compact-credentials"><h2 id="compact-credentials">Selected credentials</h2><ul className="compact-credentials">{content.certifications.map(cert=><li key={cert.name}><span>{cert.name}</span><span>{cert.issuer}</span></li>)}</ul></section>
      <section className="compact-contact"><h2>Let’s connect.</h2><p>{PERSON.location}</p><p><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></p><p><a href={`tel:${PERSON.phone.replaceAll(" ","")}`}>{PERSON.phone}</a></p></section>
      <footer className="compact-footer"><span>© {new Date().getFullYear()} B Harisanth Krishna</span><a href="/">Explore the full portfolio</a></footer>
    </main>
  );
}
