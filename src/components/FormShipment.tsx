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

import { format, parseISO } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

const shipmentTypes = [
    { label: 'Document', value: 'document' },
    { label: 'Package', value: 'package' },
    { label: 'Palette', value: 'palette' },
] as const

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
                        <Controller
                            name="shipmentType"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="shipmentType">Shipment type</FieldLabel>
                                    <Select
                                        value={field.value ?? null}
                                        onValueChange={(value) => field.onChange(value)}
                                    >
                                        <SelectTrigger
                                            id="shipmentType"
                                            aria-invalid={fieldState.invalid}
                                            className="w-full"
                                        >
                                            <SelectValue placeholder="Select a shipment type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {shipmentTypes.map((item) => (
                                                    <SelectItem key={item.value} value={item.value}>
                                                        {item.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupDate"
                            control={control}
                            render={({ field, fieldState }) => {
                                const selectedDate = field.value ? parseISO(field.value) : undefined

                                return (
                                    <Field data-invalid={fieldState.invalid} className="col-span-3">
                                        <FieldLabel htmlFor="pickupDate">Pickup date</FieldLabel>
                                        <Popover>
                                            <PopoverTrigger
                                                render={
                                                    <Button
                                                        variant="outline"
                                                        id="pickupDate"
                                                        aria-invalid={fieldState.invalid}
                                                        className="justify-start font-normal"
                                                    >
                                                        {selectedDate
                                                            ? format(selectedDate, 'PPP')
                                                            : 'Pick a date'}
                                                    </Button>
                                                }
                                            />
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    selected={selectedDate}
                                                    onSelect={(date) =>
                                                        field.onChange(
                                                            date ? format(date, 'yyyy-MM-dd') : '',
                                                        )
                                                    }
                                                    defaultMonth={selectedDate}
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )
                            }}
                        />
                    </FieldGroup>
                </CardContent>
            </Card>
        </>
    )
}
