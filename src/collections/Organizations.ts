import type { CollectionConfig, Where } from 'payload'

export const Organizations: CollectionConfig = {
    slug: 'organizations',
    access: {
        read: async ({ req }) => {
            const user = req.user
            if (!user) return false

            if (user.role === 'admin' || user.role === 'manager') {
                return true
            }

            if (user.role === 'customer' && user.organization) {
                const orgId =
                    typeof user.organization === 'object' ? user.organization.id : user.organization

                const query: Where = {
                    id: {
                        equals: orgId,
                    },
                }

                return query
            }

            return false
        },
        create: ({ req }) => {
            return req.user?.role === 'admin' || req.user?.role === 'manager'
        },
        update: ({ req }) => {
            return req.user?.role === 'admin' || req.user?.role === 'manager'
        },
        delete: ({ req }) => {
            return req.user?.role === 'admin' || req.user?.role === 'manager'
        },
    },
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
