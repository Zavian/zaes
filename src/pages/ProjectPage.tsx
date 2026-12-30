import { Nav, Picture } from '../components';
import { Image, Project } from '../types';

function Shot({ image, eager }: { image: Image; eager?: boolean }) {
  return (
    <>
      <Picture image={image} eager={eager} sizes={eager ? '1160px' : '565px'} />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </>
  );
}

export function ProjectPage({ project }: { project: Project }) {
  const [cover, ...shots] = project.images;
  const [mainLink, ...links] = project.links;
  return (
    <div className="project">
      <header className="sun">
        <Nav home={false} />
        <div className="intro wrap" id="top">
          <a className="back" href="/#me">Back to all projects</a>
          <h1>{project.title}</h1>
          <p><strong>{project.subtitle}.</strong></p>
          {project.intro.map((text) => <p key={text}>{text}</p>)}
          <div className="actions">
            <a className="button" href={mainLink.url}>{mainLink.label}</a>
            {links.map((link) => <a key={link.url} href={link.url}>{link.label}</a>)}
          </div>
        </div>
      </header>

      <main className="band" id="main" tabIndex={-1}>
        <div className="wrap">
          {cover && <figure className="shots"><Shot image={cover} eager /></figure>}
          <div className="cases">
            {project.sections.map((section, index) => (
              <article key={section.title}>
                <div>
                  <h2>{section.title}</h2>
                  {index === 0 && <p className="used">{project.period}. {project.technologies.join(', ')}</p>}
                </div>
                <div className="story">
                  {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
                  {section.list && <ul>{section.list.map((text) => <li key={text}>{text}</li>)}</ul>}
                  {section.items?.map((item) => (
                    <div className="item" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>
                  ))}
                  {section.code && <pre tabIndex={0} role="region" aria-label="Code example"><code>{section.code}</code></pre>}
                </div>
              </article>
            ))}
          </div>
          {shots.length > 0 && <div className="shots two">{shots.map((image) => <figure key={image.src}><Shot image={image} /></figure>)}</div>}
        </div>
      </main>
    </div>
  );
}
