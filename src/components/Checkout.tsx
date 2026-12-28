'use client'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useState, useEffect } from 'react'
import { Label } from '@/components/ui/label'
import { Check } from 'lucide-react'
import { useOrderStore } from '@/store/order'
import { useRouter } from 'next/navigation'

const plans = [
    { value: 'free', title: 'Free', description: 'For personal projects' },
    { value: 'pro', title: 'Pro', description: 'For professionals' },
]

export function Checkout() {
    const [hydrated, setHydrated] = useState(false)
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

    const [selected, setSelected] = useState('pro')

    return (
        <>
            <h2 className="mb-4 text-lg font-semibold">Checkout</h2>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <RadioGroup
                        value={selected}
                        onValueChange={setSelected}
                        aria-label="Plan"
                        className="grid gap-4 sm:grid-cols-3"
                    >
                        {plans.map((plan) => {
                            const isSelected = selected === plan.value
                            return (
                                <Label
                                    key={plan.value}
                                    htmlFor={plan.value}
                                    className={`relative flex cursor-pointer flex-col items-start gap-2 rounded-lg border-2 p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${
                                        isSelected
                                            ? 'border-primary bg-primary/5'
                                            : 'border-border hover:bg-muted'
                                    }`}
                                >
                                    {/* Visually hidden, still keyboard and screen reader accessible */}
                                    <RadioGroupItem
                                        id={plan.value}
                                        value={plan.value}
                                        className="sr-only"
                                    />

                                    {isSelected && (
                                        <Check
                                            className="absolute right-3 top-3 h-4 w-4 text-primary"
                                            aria-hidden
                                        />
                                    )}

                                    <span className="text-base font-semibold">{plan.title}</span>
                                    <span className="text-sm font-normal text-muted-foreground">
                                        {plan.description}
                                    </span>
                                </Label>
                            )
                        })}
                    </RadioGroup>
                </div>
                <div>Order review</div>
            </div>
        </>
    )
}
