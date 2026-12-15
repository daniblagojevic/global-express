'use client'
import { Controller, useFormContext } from 'react-hook-form'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

import type { FormOrderData } from '@/lib/schemas/order'

const items = [
    { label: 'Select a fruit', value: null },
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Blueberry', value: 'blueberry' },
    { label: 'Grapes', value: 'grapes' },
    { label: 'Pineapple', value: 'pineapple' },
]

export function FormShipment() {
    const { control } = useFormContext<FormOrderData>()

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Shipment</CardTitle>
                </CardHeader>
                <CardContent>
                    <FieldGroup className="grid grid-cols-6 gap-4">
                        <Select items={items}>
                            <SelectTrigger className="w-full max-w-48">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Fruits</SelectLabel>
                                    {items.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </FieldGroup>
                </CardContent>
            </Card>
        </>
    )
}
