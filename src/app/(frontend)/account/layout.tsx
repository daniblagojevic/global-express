import React from 'react'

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

import config from '@/payload.config'

export default async function AccountLayout(props: { children: React.ReactNode }) {
    const { children } = props

    const headers = await getHeaders()
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })
    const { user } = await payload.auth({ headers })

    if (!user) {
        redirect('/')
    }

    const organizationId =
        typeof user.organization === 'object' && user.organization !== null
            ? user.organization.id
            : user.organization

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
                organization={
                    organization
                        ? {
                              name: organization.name,
                          }
                        : null
                }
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
                <div className="p-4 pt-0">{children}</div>
            </SidebarInset>
        </SidebarProvider>
    )
}
