'use client'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useState, useEffect, useMemo } from 'react'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircleIcon, Check } from 'lucide-react'
import { useOrderStore } from '@/store/order'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getShippingOptions } from '@/lib/shipping'
import { countries } from '@/lib/countries'

export function Checkout() {
    const [hydrated, setHydrated] = useState(false)
    const [selected, setSelected] = useState<string>('')
    const router = useRouter()
    const order = useOrderStore((state) => state.order)

    useEffect(() => {
        const unsub = useOrderStore.persist.onFinishHydration(() => setHydrated(true))
        setHydrated(useOrderStore.persist.hasHydrated())
        return unsub
    }, [])

    useEffect(() => {
        if (hydrated && !order) router.replace('/account/orders/new/')
    }, [hydrated, order, router])

    const { zone, options } = useMemo(
        () => (order ? getShippingOptions(order) : { zone: undefined, options: [] }),
        [order],
    )

    if (!hydrated || !order) return null

    const countryLabel =
        countries.find((c) => c.value === order.shippingAddress.country)?.label ??
        order.shippingAddress.country

    const activeValue = options.some((o) => o.type === selected)
        ? selected
        : (options[0]?.type ?? '')
    const selectedOption = options.find((o) => o.type === activeValue)

    return (
        <>
            <h2 className="mb-4 text-lg font-semibold">Checkout</h2>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    {options.length === 0 ? (
                        <Alert>
                            <AlertCircleIcon />
                            <AlertTitle>No shipping methods available</AlertTitle>
                            <AlertDescription>
                                {!zone
                                    ? `We don't currently offer shipping to ${countryLabel || 'the selected country'}.`
                                    : options.length === 0 &&
                                      `No shipping method supports this shipment for ${zone.name}.`}{' '}
                                <Link href="/account/orders/new">Edit order</Link>
                            </AlertDescription>
                        </Alert>
                    ) : (
                        <RadioGroup
                            value={activeValue}
                            onValueChange={(value) => setSelected(String(value))}
                            aria-label="Shipping method"
                            className="grid gap-4 sm:grid-cols-2"
                        >
                            {options.map((option) => {
                                const isSelected = activeValue === option.type
                                return (
                                    <Label
                                        key={option.type}
                                        htmlFor={option.type}
                                        className={`relative flex cursor-pointer flex-col items-start gap-2 rounded-lg border-2 p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${
                                            isSelected
                                                ? 'border-primary bg-primary/5'
                                                : 'border-border hover:bg-muted'
                                        }`}
                                    >
                                        {/* Visually hidden, still keyboard and screen reader accessible */}
                                        <RadioGroupItem
                                            id={option.type}
                                            value={option.type}
                                            className="sr-only"
                                        />

                                        {isSelected && (
                                            <Check
                                                className="absolute right-3 top-3 h-4 w-4 text-primary"
                                                aria-hidden
                                            />
                                        )}

                                        <span className="text-base font-semibold">
                                            {option.title}
                                        </span>
                                        <span className="text-sm font-normal text-muted-foreground">
                                            {option.transitDuration} business days
                                        </span>
                                        <span className="text-sm font-medium">
                                            €{option.price.toFixed(2)}
                                        </span>
                                    </Label>
                                )
                            })}
                        </RadioGroup>
                    )}
                </div>
                <div>
                    <h3 className="font-semibold">Order review</h3>
                    <p className="text-sm text-muted-foreground">{zone?.name ?? countryLabel}</p>
                    {selectedOption && (
                        <p className="mt-2 text-sm">
                            {selectedOption.title}: €{selectedOption.price.toFixed(2)}
                        </p>
                    )}
                </div>
            </div>
        </>
    )
}
