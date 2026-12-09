import type { CollectionConfig } from 'payload'

export const Organizations: CollectionConfig = {
    slug: 'organizations',
    admin: {
        useAsTitle: 'name',
    },
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
        },
        {
            name: 'taxId',
            type: 'text',
        },
        {
            name: 'users',
            type: 'join',
            collection: 'users',
            on: 'organization',
        },
    ],
}
