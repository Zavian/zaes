import { cvData } from './content/cv';
import { Image, Link } from './types';

export const CV_URL = '/cv.pdf';

export function Links({ links }: { links: Link[] }) {
  return (
    <p className="links">
      {links.map((link) => (
        <a key={link.url} href={link.url}>{link.label}</a>
      ))}
    </p>
  );
}

// `sizes` tells the browser how wide the picture is shown on screens over 800px
export function Picture({ image, eager, sizes = '650px' }: { image: Image; eager?: boolean; sizes?: string }) {
  const small = image.small && {
    srcSet: `${image.src.replace('.webp', '-700.webp')} 700w, ${image.src} ${image.width}w`,
    sizes: `(max-width: 800px) 100vw, ${sizes}`,
  };
  return <img src={image.src} {...small} alt={image.alt} width={image.width} height={image.height} loading={eager ? undefined : 'lazy'} />;
}

export function SkipLink() {
  return <a className="skip" href="#main">Skip to the content</a>;
}

export function Nav({ home }: { home: boolean }) {
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);
  return (
    <nav className="top wrap" aria-label="Main">
      <a href={home ? '#top' : '/'}>Emanuele Sbabo</a>
      <a href={to('work')}>Work</a>
      <a href={to('me')}>Outside work</a>
      <a href={to('skills')}>Skills</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="band sun" id="contact">
      <div className="wrap">
        <h2>Questions about any of this?</h2>
        <a className="mail" href={`mailto:${cvData.email}`}>{cvData.email}</a>
        <Links
          links={[
            { label: 'CV (PDF)', url: CV_URL },
            { label: 'LinkedIn', url: cvData.linkedin },
            { label: 'GitHub', url: cvData.github },
          ]}
        />
      </div>
    </footer>
  );
}
