import { FormNewOrder } from '@/components/FormNewOrder'

import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import { redirect } from 'next/navigation'
import config from '@/payload.config'

export default async function Page() {
    const headers = await getHeaders()
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })
    const { user } = await payload.auth({ headers })

    if (!user) redirect('/')

    return (
        <>
            <FormNewOrder
                user={{
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    billingAddress: user.billingAddress,
                }}
            />
        </>
    )
}
