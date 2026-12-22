import { defineArrayMember, defineField, defineType } from 'sanity';

const stat = defineType({
  name: 'projectStat',
  title: 'Project result',
  type: 'object',
  fields: [
    defineField({ name: 'value', title: 'Value', type: 'number' }),
    defineField({ name: 'prefix', title: 'Prefix', type: 'string' }),
    defineField({ name: 'suffix', title: 'Suffix', type: 'string' }),
    defineField({ name: 'decimals', title: 'Decimal places', type: 'number' }),
    defineField({ name: 'label', title: 'Label', type: 'string' }),
  ],
  preview: { select: { title: 'label', subtitle: 'value' } },
});

const galleryItem = defineType({
  name: 'projectGalleryItem',
  title: 'Gallery image',
  type: 'object',
  fields: [
    defineField({ name: 'src', title: 'Existing media URL', type: 'string' }),
    defineField({ name: 'image', title: 'Upload image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'alt', title: 'Alternative text', type: 'string' }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: { list: ['full', 'half'] },
    }),
    defineField({ name: 'frame', title: 'Frame label', type: 'string' }),
  ],
  preview: { select: { title: 'frame', media: 'image' } },
});

const mediaItem = defineType({
  name: 'reelItem',
  title: 'Reel frame',
  type: 'object',
  fields: [
    defineField({ name: 'src', title: 'Existing media URL', type: 'string' }),
    defineField({ name: 'image', title: 'Upload image', type: 'image', options: { hotspot: true } }),
  ],
  preview: { select: { title: 'src', media: 'image' } },
});

const projectCover = defineType({
  name: 'projectCover',
  title: 'Project cover',
  type: 'object',
  fields: [
    defineField({
      name: 'type',
      title: 'Media type',
      type: 'string',
      options: { list: ['image', 'video', 'reel'] },
      initialValue: 'image',
    }),
    defineField({ name: 'src', title: 'Existing media URL', type: 'string' }),
    defineField({ name: 'image', title: 'Upload cover image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'video', title: 'Upload cover video', type: 'file', options: { accept: 'video/*' } }),
    defineField({ name: 'poster', title: 'Existing poster URL', type: 'string' }),
    defineField({ name: 'posterImage', title: 'Upload video poster', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'frame', title: 'Frame label', type: 'string' }),
    defineField({
      name: 'reel',
      title: 'Reel frames',
      type: 'object',
      fields: [
        defineField({ name: 'aspect', title: 'Aspect ratio', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Frames',
          type: 'array',
          of: [defineArrayMember({ type: 'reelItem' })],
        }),
      ],
    }),
  ],
});

const copy = defineType({
  name: 'pageCopy',
  title: 'Page headlines and copy',
  type: 'object',
  fields: [
    defineField({ name: 'homeHeroLine1', title: 'Home hero headline - line 1', type: 'string' }),
    defineField({ name: 'homeHeroLine2', title: 'Home hero headline - line 2', type: 'string' }),
    defineField({ name: 'homeHeroLine3', title: 'Home hero headline - line 3', type: 'string' }),
    defineField({ name: 'homeHeroIntro', title: 'Home hero introduction', type: 'text', rows: 3 }),
    defineField({ name: 'selectedWorkTitle', title: 'Selected work heading', type: 'string' }),
    defineField({ name: 'selectedWorkDescription', title: 'Selected work intro', type: 'text', rows: 3 }),
    defineField({ name: 'servicesTitle', title: 'Services heading', type: 'string' }),
    defineField({ name: 'aboutHeadline', title: 'About headline', type: 'text', rows: 2 }),
    defineField({ name: 'aboutDescription', title: 'About SEO description', type: 'text', rows: 3 }),
    defineField({ name: 'aboutLine1', title: 'About headline - line 1', type: 'string' }),
    defineField({ name: 'aboutLine2', title: 'About headline - line 2', type: 'string' }),
    defineField({ name: 'aboutLine3', title: 'About headline - line 3', type: 'string' }),
    defineField({ name: 'aboutParagraph1', title: 'About paragraph 1', type: 'text', rows: 4 }),
    defineField({ name: 'aboutParagraph2', title: 'About paragraph 2', type: 'text', rows: 4 }),
    defineField({ name: 'workHeadline', title: 'Work headline', type: 'string' }),
    defineField({ name: 'workDescription', title: 'Work intro', type: 'text', rows: 3 }),
    defineField({ name: 'socialHeadline', title: 'Social page headline', type: 'string' }),
    defineField({ name: 'socialDescription', title: 'Social page intro', type: 'text', rows: 3 }),
    defineField({ name: 'contactHeadlineLine1', title: 'Contact headline - line 1', type: 'string' }),
    defineField({ name: 'contactHeadlineLine2', title: 'Contact headline - line 2', type: 'string' }),
    defineField({ name: 'contactDescription', title: 'Contact SEO description', type: 'text', rows: 3 }),
  ],
});

const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'initials', title: 'Initials', type: 'string' }),
    defineField({ name: 'title', title: 'Browser and SEO title', type: 'string' }),
    defineField({ name: 'description', title: 'SEO description', type: 'text', rows: 3 }),
    defineField({ name: 'email', title: 'Contact email', type: 'string' }),
    defineField({ name: 'city', title: 'City', type: 'string' }),
    defineField({ name: 'timezone', title: 'Timezone', type: 'string' }),
    defineField({
      name: 'availability',
      title: 'Availability',
      type: 'object',
      fields: [
        defineField({ name: 'open', title: 'Available for work', type: 'boolean' }),
        defineField({ name: 'label', title: 'Availability message', type: 'string' }),
      ],
    }),
    defineField({ name: 'version', title: 'Portfolio version label', type: 'string' }),
    defineField({ name: 'year', title: 'Current year', type: 'number' }),
    defineField({ name: 'canvasMeta', title: 'Canvas dimensions label', type: 'string' }),
    defineField({ name: 'replyTime', title: 'Reply-time message', type: 'string' }),
    defineField({
      name: 'stats',
      title: 'Portfolio statistics',
      type: 'object',
      fields: [
        defineField({ name: 'projectsShipped', title: 'Projects shipped', type: 'number' }),
        defineField({ name: 'clients', title: 'Clients', type: 'number' }),
        defineField({ name: 'aiProducts', title: 'AI products', type: 'number' }),
        defineField({ name: 'sinceYear', title: 'Working since', type: 'number' }),
        defineField({ name: 'experienceYears', title: 'Years of experience', type: 'number' }),
      ],
    }),
    defineField({
      name: 'socials',
      title: 'Social links',
      type: 'object',
      fields: ['behance', 'instagram', 'linkedin'].map((name) =>
        defineField({ name, title: name, type: 'url' }),
      ),
    }),
    defineField({ name: 'formEndpoint', title: 'Contact form endpoint', type: 'url' }),
    defineField({
      name: 'formOptions',
      title: 'Contact form options',
      type: 'object',
      fields: [
        defineField({ name: 'needs', title: 'Project needs', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
        defineField({ name: 'budgets', title: 'Budget choices', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
        defineField({ name: 'timelines', title: 'Timeline choices', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
      ],
    }),
    defineField({ name: 'portrait', title: 'Portrait URL', type: 'string' }),
    defineField({ name: 'portraitImage', title: 'Upload portrait', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'cityThumb', title: 'City badge URL', type: 'string' }),
    defineField({ name: 'cityThumbImage', title: 'Upload city badge', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'bannerImage', title: 'Banner image URL', type: 'string' }),
    defineField({ name: 'bannerImageAsset', title: 'Upload banner image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'heroFrames', title: 'Hero frame URLs', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({ name: 'heroFrameImages', title: 'Upload hero frames', type: 'array', of: [defineArrayMember({ type: 'image', options: { hotspot: true } })] }),
    defineField({ name: 'contactFrames', title: 'Contact frame URLs', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({ name: 'contactFrameImages', title: 'Upload contact frames', type: 'array', of: [defineArrayMember({ type: 'image', options: { hotspot: true } })] }),
    defineField({ name: 'toolkit', title: 'Tools and toolkit', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({
      name: 'aboutPhotos',
      title: 'About page photos',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'src', title: 'Existing media URL', type: 'string' }),
            defineField({ name: 'image', title: 'Upload image', type: 'image', options: { hotspot: true } }),
            defineField({ name: 'alt', title: 'Alternative text', type: 'string' }),
            defineField({ name: 'frame', title: 'Frame label', type: 'string' }),
            defineField({ name: 'speed', title: 'Parallax speed', type: 'number' }),
          ],
        }),
      ],
    }),
    defineField({ name: 'copy', title: 'Headlines and page copy', type: 'pageCopy' }),
  ],
});

const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'slug', title: 'URL slug', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'title', title: 'Project title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'client', title: 'Client', type: 'string' }),
    defineField({ name: 'logo', title: 'Existing client logo URL', type: 'string' }),
    defineField({ name: 'logoImage', title: 'Upload client logo', type: 'image' }),
    defineField({ name: 'year', title: 'Year', type: 'number' }),
    defineField({ name: 'role', title: 'Role', type: 'string' }),
    defineField({ name: 'services', title: 'Services', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({ name: 'tools', title: 'Tools', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({ name: 'summary', title: 'Overview', type: 'text', rows: 4 }),
    defineField({ name: 'challenge', title: 'Challenge', type: 'text', rows: 4 }),
    defineField({ name: 'solution', title: 'Solution', type: 'text', rows: 4 }),
    defineField({ name: 'stats', title: 'Results', type: 'array', of: [defineArrayMember({ type: 'projectStat' })] }),
    defineField({ name: 'cover', title: 'Cover and video', type: 'projectCover', validation: (rule) => rule.required() }),
    defineField({ name: 'gallery', title: 'Project gallery', type: 'array', of: [defineArrayMember({ type: 'projectGalleryItem' })] }),
    defineField({ name: 'liveUrl', title: 'Live project URL', type: 'url' }),
    defineField({ name: 'featured', title: 'Feature on home page', type: 'boolean' }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
  ],
  preview: { select: { title: 'title', subtitle: 'client', media: 'cover.image' } },
});

const socialPost = defineType({
  name: 'socialPost',
  title: 'Social content',
  type: 'document',
  fields: [
    defineField({ name: 'id', title: 'Post ID', type: 'string' }),
    defineField({ name: 'client', title: 'Client', type: 'string' }),
    defineField({ name: 'platform', title: 'Platform', type: 'string', options: { list: ['Instagram', 'LinkedIn', 'TikTok', 'X'] } }),
    defineField({ name: 'aspect', title: 'Aspect ratio', type: 'string', options: { list: ['4/5', '9/16', '1/1'] } }),
    defineField({ name: 'type', title: 'Media type', type: 'string', options: { list: ['image', 'video'] } }),
    defineField({ name: 'src', title: 'Existing media URL', type: 'string' }),
    defineField({ name: 'image', title: 'Upload image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'video', title: 'Upload video', type: 'file', options: { accept: 'video/*' } }),
    defineField({ name: 'poster', title: 'Existing video poster URL', type: 'string' }),
    defineField({ name: 'posterImage', title: 'Upload video poster', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'alt', title: 'Alternative text', type: 'string' }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
  ],
  preview: { select: { title: 'client', subtitle: 'platform', media: 'image' } },
});

const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'id', title: 'ID', type: 'string' }),
    defineField({ name: 'name', title: 'Service name', type: 'string' }),
    defineField({ name: 'before', title: 'Headline before', type: 'string' }),
    defineField({ name: 'after', title: 'Headline after', type: 'string' }),
    defineField({ name: 'media', title: 'Media', type: 'object', fields: [
      defineField({ name: 'type', title: 'Display type', type: 'string', options: { list: ['video', 'flip'] } }),
      defineField({ name: 'src', title: 'Existing media URLs', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
      defineField({ name: 'items', title: 'Upload media', type: 'array', of: [
        defineArrayMember({ type: 'image', options: { hotspot: true } }),
        defineArrayMember({ type: 'file', options: { accept: 'video/*' } }),
      ] }),
      defineField({ name: 'poster', title: 'Existing poster URL', type: 'string' }),
      defineField({ name: 'posterImage', title: 'Upload poster', type: 'image' }),
      defineField({ name: 'alt', title: 'Alternative text', type: 'string' }),
    ] }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
    defineField({ name: 'deliverables', title: 'Deliverables', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
  ],
  preview: { select: { title: 'name' } },
});

const client = defineType({
  name: 'client',
  title: 'Client',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'string' }),
    defineField({ name: 'logo', title: 'Existing logo URL', type: 'string' }),
    defineField({ name: 'logoImage', title: 'Upload logo', type: 'image' }),
    defineField({ name: 'width', title: 'Logo width', type: 'number' }),
    defineField({ name: 'height', title: 'Logo height', type: 'number' }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
  ],
  preview: { select: { title: 'name', media: 'logoImage' } },
});

const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'quote', title: 'Quote', type: 'text', rows: 4 }),
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'role', title: 'Role', type: 'string' }),
    defineField({ name: 'company', title: 'Company', type: 'string' }),
    defineField({ name: 'avatar', title: 'Existing avatar URL', type: 'string' }),
    defineField({ name: 'avatarImage', title: 'Upload avatar', type: 'image' }),
    defineField({ name: 'logo', title: 'Existing logo URL', type: 'string' }),
    defineField({ name: 'logoImage', title: 'Upload logo', type: 'image' }),
    defineField({ name: 'thumb', title: 'Existing project image URL', type: 'string' }),
    defineField({ name: 'thumbImage', title: 'Upload project image', type: 'image' }),
    defineField({ name: 'projectSlug', title: 'Related project slug', type: 'string' }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
  ],
  preview: { select: { title: 'company', subtitle: 'name' } },
});

const experience = defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({ name: 'role', title: 'Role', type: 'string' }),
    defineField({ name: 'company', title: 'Company', type: 'string' }),
    defineField({ name: 'start', title: 'Start year', type: 'number' }),
    defineField({ name: 'end', title: 'End year', type: 'number' }),
    defineField({ name: 'frame', title: 'Frame label', type: 'string' }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
  ],
  preview: { select: { title: 'role', subtitle: 'company' } },
});

const frame = defineType({
  name: 'frame',
  title: 'Portfolio frame',
  type: 'document',
  fields: [
    defineField({ name: 'client', title: 'Client', type: 'string' }),
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'thumb', title: 'Existing image URL', type: 'string' }),
    defineField({ name: 'thumbImage', title: 'Upload image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'w', title: 'Width', type: 'number' }),
    defineField({ name: 'h', title: 'Height', type: 'number' }),
    defineField({ name: 'alt', title: 'Alternative text', type: 'string' }),
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
  ],
  preview: { select: { title: 'name', subtitle: 'client', media: 'thumbImage' } },
});

export const schemaTypes = [
  stat,
  galleryItem,
  mediaItem,
  projectCover,
  copy,
  siteSettings,
  project,
  socialPost,
  service,
  client,
  testimonial,
  experience,
  frame,
];
