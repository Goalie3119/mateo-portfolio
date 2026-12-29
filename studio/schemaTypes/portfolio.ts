import {defineArrayMember, defineField, defineType} from 'sanity'

// One document holds everything in the book. List sizes are capped to what each page can show.

const altField = defineField({
  name: 'alt',
  title: 'Describe the picture',
  type: 'string',
  description: 'Short description for screen readers. Also shown as the caption in full-screen view.',
})

export const portfolio = defineType({
  name: 'portfolio',
  title: 'Portfolio',
  type: 'document',
  groups: [
    {name: 'cover', title: 'Cover', default: true},
    {name: 'about', title: 'About me'},
    {name: 'designs', title: 'Designs'},
    {name: 'work', title: 'Previous work'},
    {name: 'social', title: 'Social media'},
    {name: 'contact', title: 'Say hello'},
  ],
  fields: [
    // ---------- cover ----------
    defineField({
      name: 'name',
      title: 'Your name',
      type: 'string',
      group: 'cover',
      description: 'Shown on the cover, the bookplate and the page headers. First name and last name go on separate lines on the cover.',
      validation: (r) => r.required().max(40),
    }),
    defineField({
      name: 'tagline',
      title: 'Cover tagline',
      type: 'string',
      group: 'cover',
      description: 'Small line at the top of the cover.',
      validation: (r) => r.max(40),
    }),
    defineField({
      name: 'coverNote',
      title: 'Cover footer',
      type: 'string',
      group: 'cover',
      description: 'Small line at the bottom of the cover.',
      validation: (r) => r.max(30),
    }),

    // ---------- about ----------
    defineField({
      name: 'portrait',
      title: 'Portrait',
      type: 'image',
      group: 'about',
      options: {hotspot: true},
      fields: [altField],
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'text',
      rows: 2,
      group: 'about',
      description: 'One or two sentences under "About me". Keep it short; it is set large.',
      validation: (r) => r.max(160),
    }),
    defineField({
      name: 'bio',
      title: 'Longer bio',
      type: 'text',
      rows: 4,
      group: 'about',
      validation: (r) => r.max(400),
    }),
    defineField({
      name: 'skills',
      title: 'What I do',
      type: 'array',
      group: 'about',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      validation: (r) => r.max(8),
    }),
    defineField({
      name: 'tools',
      title: 'Tools I use',
      type: 'array',
      group: 'about',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      validation: (r) => r.max(8),
    }),

    // ---------- designs ----------
    defineField({
      name: 'designsIntro',
      title: 'Designs intro',
      type: 'string',
      group: 'designs',
      validation: (r) => r.max(80),
    }),
    defineField({
      name: 'projects',
      title: 'Featured projects',
      type: 'array',
      group: 'designs',
      description: 'Up to 3. Each one gets its own page.',
      validation: (r) => r.max(3),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'project',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (r) => r.required().max(40)}),
            defineField({name: 'year', title: 'Year', type: 'string', validation: (r) => r.max(12)}),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              description: 'Shown 4:3 on the page; the full image opens when clicked.',
              options: {hotspot: true},
              fields: [altField],
            }),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 3, validation: (r) => r.max(240)}),
            defineField({
              name: 'tags',
              title: 'Tags',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
              options: {layout: 'tags'},
              validation: (r) => r.max(4),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'year', media: 'image'}},
        }),
      ],
    }),

    // ---------- previous work ----------
    defineField({
      name: 'timeline',
      title: 'Timeline',
      type: 'array',
      group: 'work',
      description: 'Up to 3 entries, newest first.',
      validation: (r) => r.max(3),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'entry',
          fields: [
            defineField({name: 'year', title: 'Year', type: 'string', validation: (r) => r.required().max(9)}),
            defineField({name: 'role', title: 'Role or title', type: 'string', validation: (r) => r.required().max(50)}),
            defineField({name: 'detail', title: 'Detail', type: 'string', validation: (r) => r.max(70)}),
          ],
          preview: {select: {title: 'role', subtitle: 'year'}},
        }),
      ],
    }),
    defineField({
      name: 'clients',
      title: 'Worked with',
      type: 'array',
      group: 'work',
      description: 'Up to 6 names.',
      of: [defineArrayMember({type: 'string'})],
      validation: (r) => r.max(6),
    }),
    defineField({
      name: 'archive',
      title: 'From the archive',
      type: 'array',
      group: 'work',
      description: 'Up to 8 pictures, shown as a collage of prints. Drag to reorder.',
      options: {layout: 'grid'},
      validation: (r) => r.max(8),
      of: [defineArrayMember({type: 'image', options: {hotspot: true}, fields: [altField]})],
    }),
    defineField({
      name: 'archiveNote',
      title: 'Sticky note on the archive page',
      type: 'string',
      group: 'work',
      validation: (r) => r.max(60),
    }),

    // ---------- social ----------
    defineField({
      name: 'socialIntro',
      title: 'Social intro',
      type: 'string',
      group: 'social',
      validation: (r) => r.max(80),
    }),
    defineField({
      name: 'socials',
      title: 'Social links',
      type: 'array',
      group: 'social',
      description: 'Up to 4.',
      validation: (r) => r.max(4),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'social',
          fields: [
            defineField({name: 'platform', title: 'Platform', type: 'string', description: 'e.g. Instagram', validation: (r) => r.required().max(20)}),
            defineField({name: 'handle', title: 'Handle', type: 'string', description: 'e.g. @mgrdesigns', validation: (r) => r.max(30)}),
            defineField({
              name: 'url',
              title: 'Link',
              type: 'url',
              validation: (r) => r.uri({scheme: ['https', 'http']}),
            }),
          ],
          preview: {select: {title: 'platform', subtitle: 'handle'}},
        }),
      ],
    }),

    // ---------- contact ----------
    defineField({
      name: 'contactIntro',
      title: 'Contact intro',
      type: 'string',
      group: 'contact',
      validation: (r) => r.max(100),
    }),
    defineField({
      name: 'email',
      title: 'Email shown on the page',
      type: 'string',
      group: 'contact',
      description: 'Shown in the "Or email" link. Form messages are delivered by Web3Forms to the inbox its access key was made for.',
      validation: (r) => r.email(),
    }),
  ],
  preview: {prepare: () => ({title: 'Portfolio'})},
})
