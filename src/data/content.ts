import { createClient } from '@sanity/client';
import siteFallback from './site.json';
import projectsFallback from './projects.json';
import postsFallback from './posts.json';
import servicesFallback from './services.json';
import clientsFallback from './clients.json';
import testimonialsFallback from './testimonials.json';
import experienceFallback from './experience.json';
import framesFallback from './frames.json';

const lastName = siteFallback.name.split(' ').slice(-1)[0];

const fallback = {
  site: {
    ...siteFallback,
    copy: {
      heroLine1: 'Design that',
      heroLine2: 'makes people stop,',
      heroLine3: 'tap and stay',
      heroTagline: 'UI/UX designer based in Lahore, Pakistan. I work primarily in Figma and bring interfaces to life through motion design.',
      selectedWorkTitle: 'Selected work',
      selectedWorkDescription: 'Product flows, design systems, and brand launches crafted for clarity and measurable growth.',
      servicesTitle: 'Services and capabilities',
      aboutHeadline: `Hi, I'm ${siteFallback.name} - a designer who turns ideas into products.`,
      aboutDescription: `About ${siteFallback.name} - independent product, UI/UX, and brand designer turning complex workflows into intuitive digital products.`,
      aboutLine1: `Hi, I'm ${lastName} -`,
      aboutLine2: 'a designer who turns',
      aboutLine3: 'ideas into products',
      aboutParagraph1: "I'm a product designer focused on turning complex workflows into intuitive, high-craft digital products, from early information architecture and rapid prototyping to scalable design systems built for clean engineering handoff.",
      aboutParagraph2: 'Whether shaping a zero-to-one AI product, untangling core user flows, or defining reusable UI foundations across web and mobile, every screen is grounded in usability, visual hierarchy, and measurable product outcomes.',
      workHeadline: 'Work',
      workDescription: 'Product flows, component systems, brand identities, and launch assets shipped for startups and product teams.',
      socialHeadline: 'Social content',
      socialDescription: 'Modular post systems, launch campaigns, editorial carousels, and short-form motion pieces.',
      contactHeadlineLine1: "Let's make",
      contactHeadlineLine2: 'something great',
      contactDescription: `Get in touch with ${siteFallback.name} by email or social media.`,
    },
    formOptions: {
      needs: ['UI/UX Design', 'Product Design', 'Branding', 'Social Graphics', 'Not sure yet'],
      budgets: ['<$1k', '$1–2k', '$2–5k', '$5–10k', '$10k+'],
      timelines: ['ASAP', '1–3 months', 'Flexible'],
    },
  },
  projects: projectsFallback,
  posts: postsFallback,
  services: servicesFallback,
  clients: clientsFallback,
  testimonials: testimonialsFallback,
  experience: experienceFallback,
  frames: framesFallback,
};

type ContentKey = keyof typeof fallback;

function removeEmDashes(value: any): any {
  if (typeof value === 'string') return value.replace(/\u2014/g, '-');
  if (Array.isArray(value)) return value.map(removeEmDashes);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, removeEmDashes(item)]),
    );
  }
  return value;
}

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
const client = projectId
  ? createClient({ projectId, dataset, apiVersion: '2026-12-17', useCdn: false })
  : null;
const cache = new Map<ContentKey, Promise<unknown>>();

const queries: Record<ContentKey, string> = {
  site: `*[_type == "siteSettings" && _id == "siteSettings"][0]{
    ...,
    "portraitImageUrl": portraitImage.asset->url,
    "cityThumbImageUrl": cityThumbImage.asset->url,
    "bannerImageAssetUrl": bannerImageAsset.asset->url,
    "heroFrameImageUrls": heroFrameImages[].asset->url,
    "contactFrameImageUrls": contactFrameImages[].asset->url,
    aboutPhotos[]{..., "imageUrl": image.asset->url}
  }`,
  projects: `*[_type == "project"] | order(order asc){
    ...,
    "logoImageUrl": logoImage.asset->url,
    cover{..., "imageUrl": image.asset->url, "videoUrl": video.asset->url, "posterImageUrl": posterImage.asset->url,
      reel{..., items[]{..., "imageUrl": image.asset->url}}},
    gallery[]{..., "imageUrl": image.asset->url}
  }`,
  posts: `*[_type == "socialPost"] | order(order asc){
    ...,
    "imageUrl": image.asset->url,
    "videoUrl": video.asset->url,
    "posterImageUrl": posterImage.asset->url
  }`,
  services: `*[_type == "service"] | order(order asc){
    ...,
    media{..., "posterImageUrl": posterImage.asset->url, "itemUrls": items[]{
      "imageUrl": asset->url, "videoUrl": asset->url
    }}
  }`,
  clients: `*[_type == "client"] | order(order asc){..., "logoImageUrl": logoImage.asset->url}`,
  testimonials: `*[_type == "testimonial"] | order(order asc){
    ...,
    "avatarImageUrl": avatarImage.asset->url,
    "logoImageUrl": logoImage.asset->url,
    "thumbImageUrl": thumbImage.asset->url
  }`,
  experience: `*[_type == "experience"] | order(order asc){...}`,
  frames: `*[_type == "frame"] | order(order asc){..., "thumbImageUrl": thumbImage.asset->url}`,
};

function urlOr(value: string | undefined, uploaded: string | undefined): string | undefined {
  return uploaded || value;
}

function mergeImageUrls(existing: string[] | undefined, uploaded: (string | null)[] | undefined): string[] {
  if (!uploaded?.some(Boolean)) return existing || [];
  return Array.from({ length: Math.max(existing?.length || 0, uploaded.length) }, (_, index) =>
    uploaded[index] || existing?.[index],
  ).filter((url): url is string => Boolean(url));
}

function normalize(key: ContentKey, result: any): any {
  if (key === 'site') {
    if (!result) return fallback.site;
    return {
      ...fallback.site,
      ...result,
      availability: { ...fallback.site.availability, ...result.availability },
      stats: { ...fallback.site.stats, ...result.stats },
      socials: Object.fromEntries(
        Object.entries({ ...fallback.site.socials, ...result.socials })
          .filter(([name]) => name !== 'dribbble'),
      ),
      copy: {
        ...fallback.site.copy,
        ...result.copy,
        heroLine1: result.copy?.heroLine1 || result.copy?.homeHeroLine1 || fallback.site.copy.heroLine1,
        heroLine2: result.copy?.heroLine2 || result.copy?.homeHeroLine2 || fallback.site.copy.heroLine2,
        heroLine3: result.copy?.heroLine3 ?? result.copy?.homeHeroLine3 ?? fallback.site.copy.heroLine3,
        heroTagline: result.copy?.heroTagline || result.copy?.homeHeroIntro || fallback.site.copy.heroTagline,
      },
      formOptions: { ...fallback.site.formOptions, ...result.formOptions },
      portrait: urlOr(result.portrait, result.portraitImageUrl),
      cityThumb: urlOr(result.cityThumb, result.cityThumbImageUrl),
      bannerImage: urlOr(result.bannerImage, result.bannerImageAssetUrl),
      heroFrames: mergeImageUrls(result.heroFrames, result.heroFrameImageUrls).length
        ? mergeImageUrls(result.heroFrames, result.heroFrameImageUrls)
        : fallback.site.heroFrames,
      contactFrames: mergeImageUrls(result.contactFrames, result.contactFrameImageUrls).length
        ? mergeImageUrls(result.contactFrames, result.contactFrameImageUrls)
        : fallback.site.contactFrames,
      aboutPhotos: result.aboutPhotos?.map((photo: any) => ({ ...photo, src: urlOr(photo.src, photo.imageUrl) })) || fallback.site.aboutPhotos,
    };
  }
  if (!Array.isArray(result) || result.length === 0) return fallback[key];
  if (key === 'projects') {
    return result.map((project) => ({
      ...project,
      logo: urlOr(project.logo, project.logoImageUrl),
      cover: {
        ...project.cover,
        src: urlOr(project.cover?.src, project.cover?.videoUrl || project.cover?.imageUrl),
        poster: urlOr(project.cover?.poster, project.cover?.posterImageUrl || project.cover?.imageUrl),
        reel: project.cover?.reel && {
          ...project.cover.reel,
          items: project.cover.reel.items?.map((item: any) => urlOr(item.src, item.imageUrl)).filter(Boolean),
        },
      },
      gallery: project.gallery?.map((item: any) => ({ ...item, src: urlOr(item.src, item.imageUrl) })),
    }));
  }
  if (key === 'posts') {
    return result.map((post) => ({
      ...post,
      src: urlOr(post.src, post.type === 'video' ? post.videoUrl : post.imageUrl),
      poster: urlOr(post.poster, post.posterImageUrl),
    }));
  }
  if (key === 'services') {
    return result.map((service) => ({
      ...service,
      media: {
        ...service.media,
        poster: urlOr(service.media?.poster, service.media?.posterImageUrl),
        src: service.media?.itemUrls?.length
          ? service.media.itemUrls.map((item: any) => item?.imageUrl || item?.videoUrl).filter(Boolean)
          : service.media?.src,
      },
    }));
  }
  if (key === 'clients') return result.map((item) => ({ ...item, logo: urlOr(item.logo, item.logoImageUrl) }));
  if (key === 'testimonials') {
    return result.map((item) => ({
      ...item,
      avatar: urlOr(item.avatar, item.avatarImageUrl),
      logo: urlOr(item.logo, item.logoImageUrl),
      thumb: urlOr(item.thumb, item.thumbImageUrl),
    }));
  }
  if (key === 'frames') return result.map((item) => ({ ...item, thumb: urlOr(item.thumb, item.thumbImageUrl) }));
  return result;
}

export function getContent<K extends ContentKey>(key: K): Promise<(typeof fallback)[K]> {
  if (!client) return Promise.resolve(removeEmDashes(fallback[key]));
  let content = cache.get(key);
  if (!content) {
    content = client.fetch(queries[key]).then((result) => removeEmDashes(normalize(key, result)));
    cache.set(key, content);
  }
  return content as Promise<(typeof fallback)[K]>;
}
