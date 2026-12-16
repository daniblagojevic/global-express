'use client'

import { FormShipping } from '@/components/FormShipping'
import { FormPickup } from '@/components/FormPickup'
import { FormShipment } from '@/components/FormShipment'
import { FormPackages } from '@/components/FormPackages'

import { Button } from '@/components/ui/button'
import { Save, PackageCheck } from 'lucide-react'

import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { orderSchema, type FormOrderData } from '@/lib/schemas/order'

import type { User } from '@/payload-types'
import { saveOrderDraft } from '@/actions/order'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface FormNewOrderProps {
    user: Pick<User, 'email' | 'firstName' | 'lastName' | 'billingAddress'>
}

export function FormNewOrder({ user }: FormNewOrderProps) {
    const address = user.billingAddress
    const [submitAction, setSubmitAction] = useState<'save' | 'proceed'>('save')

    const router = useRouter()

    const form = useForm<FormOrderData>({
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
                country: '',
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

    async function handleSubmit(data: FormOrderData) {
        try {
            const order = await saveOrderDraft(data)

            if (submitAction === 'save') {
                router.push('/account/orders')
                return
            }

            // TODO: Replace this when you have the service-selection route
            console.log('Created order:', order)
        } catch (error) {
            console.error('Failed to save order:', error)
        }
    }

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
                        <Button
                            type="submit"
                            value="save"
                            disabled={form.formState.isSubmitting}
                            variant="outline"
                            onClick={() => setSubmitAction('save')}
                        >
                            <Save />
                            Save for later
                        </Button>
                        <Button
                            type="submit"
                            value="proceed"
                            disabled={form.formState.isSubmitting}
                            onClick={() => setSubmitAction('proceed')}
                        >
                            <PackageCheck />
                            Proceed to service selection
                        </Button>
                    </div>
                </form>
            </FormProvider>
        </>
    )
}
