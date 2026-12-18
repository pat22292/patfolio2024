import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            {
              name: 'brandName',
              type: 'text',
              required: true,
              defaultValue: 'Patrick',
            },
            {
              name: 'greeting',
              type: 'text',
              required: true,
              defaultValue: "Hi, I'm Patrick.",
              admin: {
                description: 'Initial hero heading.',
              },
            },
            {
              name: 'introText',
              type: 'text',
              required: true,
              defaultValue: 'I can be your',
              admin: {
                description: 'Text shown before the rotating roles as the visitor scrolls.',
              },
            },
            {
              name: 'roles',
              type: 'array',
              required: true,
              minRows: 1,
              maxRows: 10,
              labels: {
                singular: 'Role',
                plural: 'Roles',
              },
              admin: {
                description:
                  'Fallback roles (used when Hero Animation Steps are empty). Add one role per hero slide.',
              },
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'heroImages',
              type: 'array',
              labels: {
                singular: 'Hero image',
                plural: 'Hero images',
              },
              admin: {
                description:
                  'Fallback desktop images swapped in as the hero scrolls (used when Hero Animation Steps are empty).',
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
                {
                  name: 'alt',
                  type: 'text',
                },
              ],
            },
            {
              name: 'heroImagesMobile',
              type: 'array',
              labels: {
                singular: 'Mobile hero image',
                plural: 'Mobile hero images',
              },
              admin: {
                description:
                  'Optional mobile-optimized hero images (smaller/lighter). Used on phones instead of the desktop hero images to improve performance. Falls back to the desktop hero image when empty.',
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
                {
                  name: 'alt',
                  type: 'text',
                },
              ],
            },
            {
              name: 'heroAnimation',
              type: 'group',
              label: 'Hero Animation',
              admin: {
                description:
                  'Controls the scroll-driven hero text/image transitions. Percent values are scroll distances relative to the trigger (e.g. "+=3000%" means 3000% of trigger height).',
              },
              fields: [
                {
                  name: 'fadeInStart',
                  type: 'text',
                  defaultValue: '+100%',
                  admin: { description: 'When the hero image fades in (desktop).' },
                },
                {
                  name: 'fadeInEnd',
                  type: 'text',
                  defaultValue: '+=250%',
                  admin: { description: 'End of the hero image fade-in (desktop).' },
                },
                {
                  name: 'steps',
                  type: 'array',
                  label: 'Hero Animation Steps',
                  labels: { singular: 'Step', plural: 'Steps' },
                  admin: {
                    description:
                      'Each step is a role + image transition. Leave empty to use the fallback Roles/Hero images above.',
                  },
                  fields: [
                    {
                      name: 'label',
                      type: 'text',
                      required: true,
                      admin: { description: 'Role text (e.g. "Designer.", "Web/API Dev.").' },
                    },
                    {
                      name: 'image',
                      type: 'upload',
                      relationTo: 'media',
                      admin: { description: 'Desktop image to show for this step (optional for first step if using initial image).' },
                    },
                    {
                      name: 'mobileImage',
                      type: 'upload',
                      relationTo: 'media',
                      admin: {
                        description:
                          'Optional mobile-optimized image for this step (recommended: smaller dimensions/file size). Used on phones for smoother performance.',
                      },
                    },
                    {
                      name: 'alt',
                      type: 'text',
                    },
                    {
                      name: 'textStart',
                      type: 'text',
                      required: true,
                      defaultValue: '+=0%',
                      admin: {
                        description:
                          'When the role text changes (desktop, relative to the text trigger). Example: "+=3000%".',
                      },
                    },
                    {
                      name: 'textEnd',
                      type: 'text',
                      required: true,
                      defaultValue: '+=1200%',
                      admin: {
                        description:
                          'Scroll distance over which the role types out (desktop). Larger = slower typewriter. Example: "+=1200%".',
                      },
                    },
                    {
                      name: 'imageStart',
                      type: 'text',
                      defaultValue: '+=0%',
                      admin: {
                        description:
                          'When the image swaps in (desktop, relative to the image trigger). Set earlier than textStart to show the image before the text changes.',
                      },
                    },
                    {
                      name: 'mobileTextStart',
                      type: 'text',
                      defaultValue: '+1000%',
                      admin: { description: 'When the role text changes (mobile).' },
                    },
                    {
                      name: 'mobileTextEnd',
                      type: 'text',
                      defaultValue: '+=1200%',
                      admin: { description: 'When the role text finishes changing (mobile).' },
                    },
                    {
                      name: 'mobileImageStart',
                      type: 'text',
                      defaultValue: '+=6000%',
                      admin: {
                        description:
                          'When the image swaps in (mobile, relative to the mobile text trigger).',
                      },
                    },
                  ],
                },
              ],
            },
            {
              name: 'backgroundImage',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Optional fixed background image behind the page. Leave empty to use the built-in gradient background.',
              },
            },
            {
              name: 'scrollAnimation',
              type: 'text',
              defaultValue: 'Mouse Scroll Down.json',
              admin: {
                description: 'Path to the Lottie animation shown at the bottom of the viewport.',
              },
            },
          ],
        },
        {
          label: 'Sections',
          fields: [
            {
              name: 'skillsHeading',
              type: 'text',
              required: true,
              defaultValue: 'Professional Skills',
            },
            {
              name: 'contactHeading',
              type: 'text',
              required: true,
              defaultValue: "Let's talk about your project.",
            },
          ],
        },
        {
          label: 'Branding & Contact',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'email',
              type: 'email',
              defaultValue: 'madlangawapat22@gmail.com',
            },
            {
              name: 'phone',
              type: 'text',
              defaultValue: '+639288381555',
            },
          ],
        },
      ],
    },
  ],
}
