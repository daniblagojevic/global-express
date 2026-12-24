'use client'

import * as React from 'react'

import Link from 'next/link'

import { NavMain } from '@/components/nav-main'
import { NavProjects } from '@/components/nav-projects'
import { NavSecondary } from '@/components/nav-secondary'
import { NavUser } from '@/components/nav-user'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar'
import {
    TerminalSquareIcon,
    BotIcon,
    BookOpenIcon,
    Settings2Icon,
    LifeBuoyIcon,
    SendIcon,
    FrameIcon,
    PieChartIcon,
    MapIcon,
    TerminalIcon,
    Send,
    LifeBuoy,
    IdCardLanyard,
} from 'lucide-react'

const data = {
    navMain: [
        {
            title: 'New order',
            url: '/account/orders/new',
            icon: <TerminalSquareIcon />,
        },
        {
            title: 'Orders',
            url: '/account/orders',
            icon: <BotIcon />,
        },
        {
            title: 'Tracking',
            url: '#',
            icon: <BookOpenIcon />,
        },
        {
            title: 'Addresses',
            url: '#',
            icon: <BookOpenIcon />,
        },
        {
            title: 'Settings',
            url: '#',
            icon: <Settings2Icon />,
        },
    ],
    navSecondary: [
        {
            title: 'Support',
            url: '#',
            icon: <LifeBuoyIcon />,
        },
        {
            title: 'Card',
            url: '#',
            icon: <IdCardLanyard />,
        },
    ],
}

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
    user: {
        firstName: string
        lastName: string
        email: string
    }
    organization: {
        name: string
    } | null
}

export function AppSidebar({ user, organization, ...props }: AppSidebarProps) {
    return (
        <Sidebar variant="inset" {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" render={<Link href="/account" />}>
                            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-[#e30712] text-sidebar-primary-foreground">
                                <TerminalIcon className="size-4" />
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-medium">Global Express</span>
                                {organization != null ? (
                                    <span className="truncate text-xs">{organization.name}</span>
                                ) : null}
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain} />
                <NavSecondary items={data.navSecondary} className="mt-auto" />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={user} />
            </SidebarFooter>
        </Sidebar>
    )
}
