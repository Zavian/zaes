import { CV_URL, Links, Nav, Picture } from '../components';
import { aboutContent } from '../content/about';
import { cvData } from '../content/cv';
import { features, otherIntro, sideItems, timeline } from '../content/other';
import { otherSkills, skills } from '../content/skills';
import { workExperience } from '../content/work';

export function Home() {
  return (
    <>
      <header className="sun">
        <Nav home />
        <div className="intro wrap" id="top">
          <div>
            <h1>{aboutContent.headline}</h1>
            {aboutContent.intro.map((text) => <p key={text}>{text}</p>)}
            <div className="actions">
              <a className="button" id="cv" href={CV_URL}>Read my CV (PDF)</a>
              <a href={`mailto:${cvData.email}`}>{cvData.email}</a>
              <a href={cvData.linkedin}>LinkedIn</a>
            </div>
          </div>
          <dl className="facts">
            {aboutContent.facts.map((fact) => (
              <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
            ))}
          </dl>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="band">
          <div className="wrap">
            <h2>The sites I'm responsible for</h2>
            <div className="sites">
              {workExperience.sites.map((site) => (
                <div key={site.url}>
                  <Picture image={site.image} eager />
                  <a href={site.url}>{site.name}</a>
                  <p>{site.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band joined" id="work">
          <div className="wrap">
            <h2>What I do at work</h2>
            <p>{workExperience.intro}</p>
            <div className="cases">
              {workExperience.stories.map((story) => (
                <article key={story.title}>
                  <div>
                    <h3>{story.title}</h3>
                    <p className="used">{story.used}</p>
                  </div>
                  <div className="story">
                    {story.paragraphs.map((text) => <p key={text}>{text}</p>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band lilac" id="me">
          <div className="wrap">
            <h2>What I do the rest of the time</h2>
            <p>{otherIntro}</p>
            {features.map((feature, index) => (
              <article key={feature.title} className={index % 2 ? 'feature flip' : 'feature'}>
                <figure><Picture image={feature.image} /></figure>
                <div>
                  <h3>{feature.title}</h3>
                  {feature.paragraphs.map((text) => <p key={text}>{text}</p>)}
                  <Links links={feature.links} />
                </div>
              </article>
            ))}
            <div className="side">
              {sideItems.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.links && <Links links={item.links} />}
                </article>
              ))}
              <article>
                <h3>How it started</h3>
                <ul className="years" role="list">
                  {timeline.map((entry) => <li key={entry.year}><b>{entry.year}</b> {entry.text}</li>)}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="band" id="skills">
          <div className="wrap">
            <h2>My skills, and where I use them</h2>
            {/* On phones the CSS stacks the cells, which would drop the table roles without these */}
            <table role="table">
              <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Skill</th><th role="columnheader" scope="col">Where I use it</th></tr></thead>
              <tbody role="rowgroup">
                {skills.map((skill) => (
                  <tr role="row" key={skill.name}><th role="rowheader" scope="row">{skill.name}</th><td role="cell">{skill.use}</td></tr>
                ))}
              </tbody>
            </table>
            <p>{otherSkills}</p>
          </div>
        </section>
      </main>
    </>
  );
}
