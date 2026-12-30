import { WorkExperience } from '../types';

export const workExperience: WorkExperience = {
  company: "AV Flexologic and Color Control Group",
  role: "Web Developer",
  period: "August 2024 to present",
  location: "Leiden, the Netherlands",
  intro: "My team makes the things people see. I look after everything that has to work behind them, and I explain it in a way that doesn't need a technical background.",
  sites: [
    {
      name: "AV Flexologic",
      url: "https://www.flexologic.nl/",
      text: "Plate mounting machines for packaging printers. Live in nine languages and connected to the company CRM.",
      image: { src: "/images/site-av-flexologic.webp", alt: "AV Flexologic homepage", width: 786, height: 448 }
    },
    {
      name: "Tech Sleeves",
      url: "https://www.tech-sleeves.com/",
      text: "Printing sleeves and adapters. Also connected to the company CRM.",
      image: { src: "/images/site-tech-sleeves.webp", alt: "Tech Sleeves homepage", width: 786, height: 448 }
    },
    {
      name: "Color Control Group",
      url: "https://colorcontrolgroup.com/",
      text: "The parent group, bringing its companies together in one place.",
      image: { src: "/images/site-color-control.webp", alt: "Color Control Group homepage", width: 786, height: 448 }
    }
  ],
  stories: [
    {
      title: "Rebuilding three company websites",
      used: "Odoo, Lovable, WordPress, CRM integration, machine translation",
      paragraphs: [
        "When I joined, the company sites were WordPress builds from 2017. I led the rebuild of all three, first in Odoo and later in Lovable, so I've now moved the same brands across two platforms.",
        "AV Flexologic and Tech Sleeves are connected to the company CRM. AV Flexologic also translates itself into nine languages, because its customers are all over the world."
      ]
    },
    {
      title: "Live webinars, without the technical headache",
      used: "OBS, Python, HTML and CSS, live video from phones and a GoPro",
      paragraphs: [
        "We demonstrate machines live, with several cameras, slides, and a GoPro inside the machine itself. That's a lot of moving parts for people whose job isn't video, so I built a setup that hides most of it.",
        "My colleague sees every camera on one page and clicks the one that should go live. Speakers get a tablet with the slides and the next question from the audience. If the GoPro drops out, it reconnects by itself. Installing it all on another laptop starts with one app and a button that says \"Get latest\".",
        "The first version ran our webinar in December 2026, and I've kept improving it since. The best compliment for this kind of work is that nobody notices it."
      ]
    },
    {
      title: "Testing every page before it goes live",
      used: "Polypane, browser DevTools, cross-browser and cross-device testing, regression testing",
      paragraphs: [
        "Moving a site is when things quietly disappear: a paragraph, an image, a contact form that looks fine but doesn't send anymore. So after every move I go through every page on different screen sizes, compare the copy and images, and test the forms.",
        "If something looks wrong in one browser only, I open DevTools and dig until I know why. I like that part more than I probably should."
      ]
    },
    {
      title: "Managing 100+ domains",
      used: "DNS, SSL certificates, Cloudflare, redirects, documentation",
      paragraphs: [
        "Every web address the group owns needs the right DNS records, a valid certificate and somewhere sensible to point. There are over 100 of them, and they're mine to look after.",
        "I also wrote down how it's all set up. It's not glamorous, but nobody has to guess anymore, including me six months from now."
      ]
    },
    {
      title: "Taking over a department's systems",
      used: "Account recovery, OneDrive, process and documentation",
      paragraphs: [
        "Shortly after I started, most of the team and its leadership moved on. I was new, and suddenly I was the one who had to know where everything was.",
        "I got back into the accounts, reorganised the shared files, and set up the department's digital side again from scratch. I learned the company very quickly that way."
      ]
    },
    {
      title: "Remote machine tests, and everyday help",
      used: "OBS, cameras and gimbals, working with the IT manager",
      paragraphs: [
        "Before a customer accepts a machine, it goes through a factory acceptance test. When that happens remotely, I set up the cameras, gimbals and streaming, and I test all of it beforehand so nobody is waiting on me during the real thing.",
        "On normal days I help our IT manager with internal tools and whatever technical questions come up in the team."
      ]
    }
  ]
};
