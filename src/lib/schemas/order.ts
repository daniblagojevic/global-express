import { z } from 'zod'

import { countries, type CountryCode } from '@/lib/countries'

const countryCodes = countries.map((c) => c.value) as [CountryCode, ...CountryCode[]]

export const shippingSchema = z.object({
    firstName: z.string().trim().min(1, 'Enter a first name.').max(100),
    lastName: z.string().trim().min(1, 'Enter a last name.').max(100),
    phone: z.string().trim().min(1, 'Enter a phone number.').max(40),
    email: z.email('Enter a valid email address.'),
    company: z.string().trim().max(150),
    address1: z.string().trim().min(1, 'Enter an address.').max(200),
    address2: z.string().trim().max(200),
    city: z.string().trim().min(1, 'Enter a city.').max(100),
    postcode: z.string().trim().min(1, 'Enter a postal code.').max(30),
    region: z.string().trim().max(100),
    country: z.enum(countryCodes, { error: 'Select a country.' }),
})

export const pickupSchema = z.object({
    firstName: z.string().trim().min(1, 'Enter a first name.').max(100),
    lastName: z.string().trim().min(1, 'Enter a last name.').max(100),
    phone: z.string().trim().min(1, 'Enter a phone number.').max(40),
    email: z.email('Enter a valid email address.'),
    company: z.string().trim().max(150),
    address1: z.string().trim().min(1, 'Enter an address.').max(200),
    address2: z.string().trim().max(200),
    city: z.string().trim().min(1, 'Enter a city.').max(100),
    postcode: z.string().trim().min(1, 'Enter a postal code.').max(30),
    region: z.string().trim().max(100),
    country: z.enum(countryCodes, { error: 'Select a country.' }),
})

export const orderSchema = z.object({
    shippingAddress: shippingSchema,
    pickupAddress: pickupSchema,
    shipmentType: z.enum(['document', 'package', 'palette']),
    pickupDate: z.string().min(1, 'Choose a pickup date.'),
    items: z
        .array(
            z.object({
                quantity: z.number().int().min(1),
                weight: z.number().min(0.01),
                length: z.number().min(0.01),
                width: z.number().min(0.01),
                height: z.number().min(0.01),
            }),
        )
        .min(1, 'Add at least one package.'),
})

export type Order = z.infer<typeof orderSchema>
