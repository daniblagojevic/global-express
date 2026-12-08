import { headers as getHeaders } from 'next/headers.js'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { logout } from '@payloadcms/next/auth'

import config from '@/payload.config'
import { Button } from '@/components/ui/button'

export default async function AccountPage() {
    const headers = await getHeaders()
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })
    const { user } = await payload.auth({ headers })

    if (!user) {
        redirect('/')
    }

    async function handleLogout() {
        'use server'

        await logout({ config })
        redirect('/')
    }

    return (
        <main>
            <section>
                <h1 className="text-3xl font-semibold">My account</h1>
                <p className="mt-4 text-muted-foreground">
                    Signed in as <span className="font-medium text-foreground">{user.email}</span>
                </p>
                <form action={handleLogout} className="mt-6">
                    <Button type="submit">
                        Log out
                    </Button>
                </form>
            </section>
        </main>
    )
}
