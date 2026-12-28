import type { CollectionConfig, Field } from 'payload'

import { countries } from '@/lib/countries'

const addressFields = (): Field[] => [
    { name: 'firstName', type: 'text', required: true },
    { name: 'lastName', type: 'text', required: true },
    { name: 'company', type: 'text' },
    { name: 'email', type: 'email', required: true },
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

export const Orders: CollectionConfig = {
    slug: 'orders',
    fields: [
        {
            name: 'shippingAddress',
            type: 'group',
            label: 'Shipping address',
            fields: addressFields(),
        },
        {
            name: 'pickupAddress',
            type: 'group',
            label: 'Pickup address',
            fields: addressFields(),
        },
        {
            name: 'status',
            label: 'Order Status',
            type: 'select',
            defaultValue: 'draft',
            required: true,
            options: [
                { label: 'Draft', value: 'draft' },
                { label: 'Submitted', value: 'submitted' },
                { label: 'Confirmed', value: 'confirmed' },
                { label: 'In Transit', value: 'in_transit' },
                { label: 'Delivered', value: 'delivered' },
                { label: 'Cancelled', value: 'cancelled' },
            ],
        },
        {
            name: 'shipmentType',
            type: 'select',
            required: true,
            options: [
                { label: 'Document', value: 'document' },
                { label: 'Package', value: 'package' },
                { label: 'Palette', value: 'palette' },
            ],
        },
        {
            name: 'pickupDate',
            type: 'date',
            required: true,
        },
        {
            name: 'items',
            type: 'array',
            label: 'Package items',
            minRows: 1,
            fields: [
                {
                    name: 'quantity',
                    type: 'number',
                    label: 'Quantity',
                    required: true,
                    defaultValue: 1,
                    min: 1,
                },
                {
                    name: 'weight',
                    type: 'number',
                    required: true,
                    min: 0.01,
                },
                {
                    name: 'length',
                    type: 'number',
                    required: true,
                    min: 0.01,
                },
                {
                    name: 'width',
                    type: 'number',
                    required: true,
                    min: 0.01,
                },
                {
                    name: 'height',
                    type: 'number',
                    required: true,
                    min: 0.01,
                },
                {
                    name: 'price',
                    type: 'number',
                    label: 'Price',
                    min: 0,
                },
            ],
        },
        {
            name: 'fees',
            type: 'array',
            label: 'Additional Fees & Surcharges',
            fields: [
                {
                    name: 'code',
                    type: 'select',
                    label: 'Fee Type',
                    required: true,
                    defaultValue: 'insurance',
                    options: [
                        { label: 'Cargo Insurance', value: 'insurance' },
                        { label: 'Dangerous Goods', value: 'dangerous_goods' },
                        { label: 'Liftgate Service', value: 'liftgate' },
                    ],
                },
                {
                    name: 'label',
                    type: 'text',
                    label: 'Fee Label',
                },
                {
                    name: 'price',
                    type: 'number',
                    label: 'Price',
                    min: 0,
                },
            ],
        },
        {
            name: 'user',
            type: 'relationship',
            relationTo: 'users',
            required: true,
            admin: {
                position: 'sidebar',
                //readOnly: true,
            },
        },
        {
            name: 'organization',
            type: 'relationship',
            relationTo: 'organizations',
            required: false,
            admin: {
                position: 'sidebar',
            },
        },
    ],
}
