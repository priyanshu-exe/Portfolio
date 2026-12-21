import { profile, sections } from "@/data/profile";

function ThemeIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    description: profile.description,
    url: profile.siteUrl,
    worksFor: { "@type": "Organization", name: "PropMatters" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology" },
    sameAs: profile.socials.map((s) => s.href),
  };

  return (
    <div className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="top">
        <a className="me" href="/">
          {profile.name}
        </a>
        <nav>
          {profile.socials.map((s) => (
            <a key={s.platform} href={s.href} target="_blank" rel="noopener">
              {s.label}
            </a>
          ))}
          <button className="theme" type="button" aria-label="Switch between light and dark" title="Light or dark (D)">
            <ThemeIcon />
          </button>
        </nav>
      </header>

      <main className="rise">
        <div className="intro">
          <img className="me-photo" src={profile.avatar} alt={profile.name} width={128} height={128} />
          <p className="about">
            i&apos;m a 22 y/o entrepreneur &amp; data engineer from india
            <br />- building at the intersection of engineering, AI, data and growth
            <br />- founding engineer at <a href="https://propmatters.in">propmatters</a>
          </p>
        </div>

        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2>{section.title}</h2>
            <ul className="rows">
              {section.items.map((item) => (
                <li key={item.name} className={item.href ? "link proj" : undefined} data-img={item.img}>
                  <span className="l">
                    {item.href ? (
                      <a className="t" href={item.href} target="_blank" rel="noopener">
                        {item.name}
                      </a>
                    ) : (
                      <span className="t">{item.name}</span>
                    )}
                    <span className="d">{item.desc}</span>
                  </span>
                  <span className="y">{item.year}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="hi">
          Say hi on{" "}
          {profile.socials.map((s, i) => (
            <span key={s.platform}>
              {i > 0 && (i === profile.socials.length - 1 ? " or " : ", ")}
              <a href={s.href} target="_blank" rel="noopener">
                {s.label}
              </a>
            </span>
          ))}
          .
        </p>
      </main>
    </div>
  );
}
