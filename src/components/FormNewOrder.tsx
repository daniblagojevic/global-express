'use client'

import { FormShipping } from '@/components/FormShipping'
import { FormPickup } from '@/components/FormPickup'
import { FormShipment } from '@/components/FormShipment'
import { FormPackages } from '@/components/FormPackages'

import { Button } from '@/components/ui/button'
import { PackageCheck } from 'lucide-react'

import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { orderSchema, type Order } from '@/lib/schemas/order'

import type { User } from '@/payload-types'

import { useOrderStore } from '@/store/order'
import { useEffect } from 'react'

import { useRouter } from 'next/navigation'

interface OrderProps {
    user: Pick<User, 'email' | 'firstName' | 'lastName' | 'billingAddress'>
}

export function FormNewOrder({ user }: OrderProps) {
    const router = useRouter()

    const address = user.billingAddress

    const setOrder = useOrderStore((s) => s.setOrder)

    const form = useForm<Order>({
        resolver: zodResolver(orderSchema),
        defaultValues: {
            shippingAddress: {
                firstName: '',
                lastName: '',
                company: '',
                email: '',
                phone: '',
                address1: '',
                address2: '',
                city: '',
                postcode: '',
                region: '',
                //country: '',
            },
            pickupAddress: {
                firstName: user.firstName,
                lastName: user.lastName,
                company: '',
                email: user.email,
                phone: address.phone,
                address1: address.address1,
                address2: address.address2 ?? '',
                city: address.city,
                postcode: address.postcode,
                region: address.region ?? '',
                country: address.country,
            },
            items: [
                {
                    quantity: 1,
                    weight: 1,
                    length: 1,
                    width: 1,
                    height: 1,
                },
            ],
        },
    })

    async function handleSubmit(data: Order) {
        //console.log('order submited!', data)
        setOrder(data) // saved to localStorage by persist
        router.push('/account/orders/new/checkout')
    }

    useEffect(() => {
        // 1. restore what was saved
        const { order } = useOrderStore.getState()

        if (order) {
            form.reset(order)
        }

        // 2. then save every change (returns the unsubscribe function)
        return form.subscribe({
            formState: { values: true },
            callback: ({ values }) => setOrder(values),
        })
    }, [form, setOrder])

    return (
        <>
            <FormProvider {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)}>
                    <h2 className="mb-4 text-lg font-semibold">New order</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <FormShipping />
                        <FormPickup />
                        <FormShipment />
                        <FormPackages />
                    </div>
                    <div className="flex justify-center gap-2 mt-12">
                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            <PackageCheck />
                            Proceed to service selection
                        </Button>
                    </div>
                </form>
            </FormProvider>
        </>
    )
}
