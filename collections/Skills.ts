import type { CollectionConfig } from 'payload'

export const Skills: CollectionConfig = {
  slug: 'skills',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order', 'updatedAt'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'icon',
      type: 'select',
      required: true,
      defaultValue: 'code',
      options: [
        { label: 'Code brackets', value: 'code' },
        { label: 'API / server', value: 'api' },
        { label: 'Design tools', value: 'design' },
        { label: 'Android', value: 'android' },
      ],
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
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      labels: {
        singular: 'Skill',
        plural: 'Skills',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'value',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
          admin: {
            description: 'Progress percentage (0–100).',
          },
        },
      ],
    },
  ],
}
