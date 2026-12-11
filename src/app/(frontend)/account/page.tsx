import { AppSidebar } from '@/components/app-sidebar'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'

import { headers as getHeaders } from 'next/headers.js'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { logout } from '@payloadcms/next/auth'

import config from '@/payload.config'
import { Button } from '@/components/ui/button'

export default async function Page() {
    const headers = await getHeaders()
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })
    const { user } = await payload.auth({ headers })

    if (!user) {
        redirect('/')
    }

    const organizationId =
        typeof user.organization === 'number' ? user.organization : user.organization?.id

    const organization = organizationId
        ? await payload.findByID({
              collection: 'organizations',
              id: organizationId,
              depth: 0,
              overrideAccess: false,
              user,
          })
        : null

    return (
        <SidebarProvider>
            <AppSidebar
                user={{
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                }}
            />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1" />
                        <Separator
                            orientation="vertical"
                            className="mr-2 data-vertical:h-4 data-vertical:self-auto"
                        />
                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem className="hidden md:block">
                                    <BreadcrumbLink href="#">Build Your Application</BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator className="hidden md:block" />
                                <BreadcrumbItem>
                                    <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>
                <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                    <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                        <div className="aspect-video rounded-xl bg-muted/50">
                            <div className="rounded-xl bg-muted/50 p-6">
                                <h2 className="mb-4 text-lg font-semibold">Organisation</h2>
                                {organization ? (
                                    <dl className="space-y-2">
                                        <div>
                                            <dt className="text-sm text-muted-foreground">Name</dt>
                                            <dd>{organization.name}</dd>
                                        </div>
                                        {organization.taxId && (
                                            <div>
                                                <dt className="text-sm text-muted-foreground">
                                                    Tax ID
                                                </dt>
                                                <dd>{organization.taxId}</dd>
                                            </div>
                                        )}
                                    </dl>
                                ) : (
                                    <p>No organisation is assigned to your account.</p>
                                )}
                            </div>
                        </div>
                        <div className="aspect-video rounded-xl bg-muted/50" />
                        <div className="aspect-video rounded-xl bg-muted/50" />
                    </div>
                    <div className="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
