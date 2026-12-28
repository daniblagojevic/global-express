'use client'

import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
} from '@/components/ui/popover'
import { ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useOrderStore } from '@/store/order'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function CartButton() {
    const order = useOrderStore((state) => state.order)
    const clearOrder = useOrderStore((s) => s.clearOrder)

    const hasOrder = order !== null

    let count = 0
    if (order) {
        count = order.items.length
    }

    const pathname = usePathname()

    if (pathname === '/account/orders/new' || pathname === '/account/orders/new/checkout')
        return null

    return (
        <>
            {hasOrder && (
                <Popover>
                    <PopoverTrigger className="group rounded-md p-2 transition-colors hover:bg-accent cursor-pointer">
                        <div className="relative">
                            <ShoppingCart className="size-6" />
                            <div className="absolute top-0 right-0 w-4 h-4 rounded-full bg-[#e30712] -mt-2 -mr-2 text-white text-xs flex items-center justify-center">
                                {count}
                            </div>
                        </div>
                    </PopoverTrigger>
                    <PopoverContent>
                        <PopoverHeader>
                            <PopoverTitle>We have saved your order!</PopoverTitle>
                            <PopoverDescription>
                                You can access it at any time by clicking on the cart icon.
                            </PopoverDescription>
                            <div className="mt-2">
                                <Button
                                    className="w-full mb-1"
                                    render={<Link href="/account/orders/new" />}
                                    nativeButton={false}
                                >
                                    Complete your order
                                </Button>
                                <Button className="w-full" variant="outline" onClick={clearOrder}>
                                    Clear cart
                                </Button>
                            </div>
                        </PopoverHeader>
                    </PopoverContent>
                </Popover>
            )}
        </>
    )
}
