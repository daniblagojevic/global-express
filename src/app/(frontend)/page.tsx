import { headers as getHeaders } from 'next/headers.js'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { LoginForm } from '@/components/LoginForm'
import { LoginForm2 } from '@/components/LoginForm2'

export default async function LoginPage() {
    const headers = await getHeaders()
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })
    const { user } = await payload.auth({ headers })

    if (user) {
        redirect('/account')
    }
    
    return (
        <main>
            <section>
                login!
                <LoginForm />
            </section>
            <section>
                <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
                    <div className="w-full max-w-sm">
                        <LoginForm2/>
                    </div>
                </div>
            </section>
        </main>
    )
}
