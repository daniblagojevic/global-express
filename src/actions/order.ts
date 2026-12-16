'use server'

import { headers } from 'next/headers'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { orderSchema } from '@/lib/schemas/order'

export async function saveOrderDraft(input: unknown) {
    const data = orderSchema.parse(input)
    const payload = await getPayload({ config: await config })
    const { user } = await payload.auth({ headers: await headers() })

    if (!user) throw new Error('You must be signed in to save an order.')

    const organizationId = user.organization

    return payload.create({
        collection: 'orders',
        data: {
            ...data,
            status: 'draft',
            user: user.id,
            organization: organizationId,
        },
        user,
        overrideAccess: false,
    })
}
