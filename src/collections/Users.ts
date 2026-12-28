import type { CollectionConfig, Field } from 'payload'

import { countries } from '@/lib/countries'

const addressFields = (): Field[] => [
    { name: 'phone', type: 'text', required: true },
    { name: 'address1', type: 'text', required: true },
    { name: 'address2', type: 'text' },
    { name: 'city', type: 'text', required: true },
    { name: 'postcode', type: 'text', required: true },
    { name: 'region', type: 'text' },
    {
        name: 'country',
        type: 'select',
        required: true,
        options: countries.map((c) => ({ label: c.label, value: c.value })),
    },
]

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
            name: 'billingAddress',
            type: 'group',
            label: 'Billing address',
            fields: addressFields(),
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
