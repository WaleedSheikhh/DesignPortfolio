import { createClient } from '@sanity/client';
import { readFile } from 'node:fs/promises';

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  throw new Error('Set PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env before seeding.');
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-12-17',
  token,
  useCdn: false,
});

async function readJson(name) {
  const contents = await readFile(new URL(`../src/data/${name}.json`, import.meta.url), 'utf8');
  return JSON.parse(contents);
}

const [site, projects, posts, services, clients, testimonials, experience, frames] = await Promise.all([
  readJson('site'),
  readJson('projects'),
  readJson('posts'),
  readJson('services'),
  readJson('clients'),
  readJson('testimonials'),
  readJson('experience'),
  readJson('frames'),
]);

const siteCopy = {
  homeHeroLine1: 'I design',
  homeHeroLine2: 'user experiences',
  homeHeroLine3: 'for web & mobile',
  homeHeroIntro: 'UI/UX designer based in Lahore, Pakistan. I work primarily in Figma and bring interfaces to life through motion design.',
  selectedWorkTitle: 'Selected work',
  selectedWorkDescription: 'Product flows, design systems, and brand launches crafted for clarity and measurable growth.',
  servicesTitle: 'Services and capabilities',
  aboutHeadline: `Hi, I'm ${site.name} - a designer who turns ideas into products.`,
  aboutDescription: `About ${site.name} - independent product, UI/UX, and brand designer turning complex workflows into intuitive digital products.`,
  aboutLine1: `Hi, I'm ${site.name.split(' ').slice(-1)[0]} -`,
  aboutLine2: 'a designer who turns',
  aboutLine3: 'ideas into products',
  aboutParagraph1: "I'm a product designer focused on turning complex workflows into intuitive, high-craft digital products - from early information architecture and rapid prototyping to scalable design systems built for clean engineering handoff.",
  aboutParagraph2: 'Whether shaping a zero-to-one AI product, untangling core user flows, or defining reusable UI foundations across web and mobile, every screen is grounded in usability, visual hierarchy, and measurable product outcomes.',
  workHeadline: 'Work',
  workDescription: 'Product flows, component systems, brand identities, and launch assets shipped for startups and product teams.',
  socialHeadline: 'Social content',
  socialDescription: 'Modular post systems, launch campaigns, editorial carousels, and short-form motion pieces.',
  contactHeadlineLine1: "Let's make",
  contactHeadlineLine2: 'something great',
  contactDescription: `Get in touch with ${site.name} by email or social media.`,
};

const formOptions = {
  needs: ['UI/UX Design', 'Product Design', 'Branding', 'Social Graphics', 'Not sure yet'],
  budgets: ['<$1k', '$1–2k', '$2–5k', '$5–10k', '$10k+'],
  timelines: ['ASAP', '1–3 months', 'Flexible'],
};

const documents = [
  { ...site, copy: { ...siteCopy, ...site.copy }, formOptions: { ...formOptions, ...site.formOptions }, _id: 'siteSettings', _type: 'siteSettings' },
  ...projects.map((item) => ({ ...item, _id: `project-${item.slug}`, _type: 'project' })),
  ...posts.map((item, index) => ({ ...item, order: item.order ?? index + 1, _id: `socialPost-${item.id}`, _type: 'socialPost' })),
  ...services.map((item, index) => ({ ...item, order: item.order ?? index + 1, _id: `service-${item.id}`, _type: 'service' })),
  ...clients.map((item, index) => ({ ...item, order: item.order ?? index + 1, _id: `client-${item.slug}`, _type: 'client' })),
  ...testimonials.map((item, index) => ({ ...item, order: item.order ?? index + 1, _id: `testimonial-${index + 1}`, _type: 'testimonial' })),
  ...experience.map((item, index) => ({ ...item, order: item.order ?? index + 1, _id: `experience-${index + 1}`, _type: 'experience' })),
  ...frames.map((item, index) => ({ ...item, order: item.order ?? index + 1, _id: `frame-${index + 1}`, _type: 'frame' })),
];

const transaction = client.transaction();
for (const document of documents) transaction.createIfNotExists(document);
await transaction.commit();

console.log(`Imported ${documents.length} portfolio documents. Existing Sanity documents were left unchanged.`);
