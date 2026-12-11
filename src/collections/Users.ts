import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
    slug: 'users',
    admin: {
        useAsTitle: 'email',
    },
    access: {
        admin: ({ req }) => {
            return req.user?.role === 'admin' || req.user?.role === 'manager'
        },
        read: ({ req }) => {
            return req.user?.role === 'admin' || req.user?.role === 'manager'
        },
        create: ({ req }) => {
            return req.user?.role === 'admin'
        },
        update: ({ req }) => {
            return req.user?.role === 'admin'
        },
        delete: ({ req }) => {
            return req.user?.role === 'admin'
        },
    },
    auth: true,
    fields: [
        {
            name: 'firstName',
            type: 'text',
            required: true,
        },
        {
            name: 'lastName',
            type: 'text',
            required: true,
        },
        {
            name: 'role',
            type: 'select',
            required: true,
            defaultValue: 'customer',
            saveToJWT: true,
            options: [
                { label: 'Admin', value: 'admin' },
                { label: 'Manager', value: 'manager' },
                { label: 'Customer', value: 'customer' },
            ],
            admin: {
                //position: 'sidebar',
            },
        },
        {
            name: 'organization',
            type: 'relationship',
            relationTo: 'organizations',
            hasMany: false,
            index: true,
            admin: {
                //condition: (_data, siblingData) => siblingData?.role === 'customer',
            },
        },
    ],
}
