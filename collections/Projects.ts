import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'layout', 'order', 'updatedAt'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      index: true,
      admin: {
        description: 'Lower numbers appear first.',
      },
    },
    {
      name: 'layout',
      type: 'select',
      required: true,
      defaultValue: 'wide',
      options: [
        { label: 'Wide carousel', value: 'wide' },
        { label: 'Compact carousel', value: 'compact' },
      ],
      admin: {
        description: 'Controls the carousel scroll animation and image sizing.',
      },
    },
    {
      name: 'technologies',
      type: 'array',
      labels: {
        singular: 'Technology',
        plural: 'Technologies',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'gallery',
      type: 'array',
      required: true,
      minRows: 1,
      labels: {
        singular: 'Image',
        plural: 'Gallery',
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
        {
          name: 'size',
          type: 'select',
          defaultValue: 'large',
          options: [
            { label: 'Small', value: 'small' },
            { label: 'Large', value: 'large' },
          ],
        },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Call to action',
      fields: [
        {
          name: 'variant',
          type: 'select',
          defaultValue: 'pill',
          options: [
            { label: 'Pill with logo', value: 'pill' },
            { label: 'Logo and note', value: 'logo' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          admin: {
            description: 'Used by the pill variant.',
          },
        },
        {
          name: 'note',
          type: 'textarea',
          admin: {
            description: 'Shown under the logo variant.',
          },
        },
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
