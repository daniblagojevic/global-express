'use client'
import { Controller, useFormContext } from 'react-hook-form'

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { countries } from '@/lib/countries'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'

import { orderSchema, type Order } from '@/lib/schemas/order'

export function FormPickup() {
    const { control } = useFormContext<Order>()

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Pickup address</CardTitle>
                </CardHeader>
                <CardContent>
                    <FieldGroup className="grid grid-cols-6 gap-4">
                        <Controller
                            name="pickupAddress.firstName"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="pickup-firstName">First name</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-firstName"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="given-name"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.lastName"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="pickup-lastName">Last name</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-lastName"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="family-name"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.phone"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="pickup-phone">Phone</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-phone"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="tel"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.email"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="pickup-email">Email</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-email"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="email"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.company"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-6">
                                    <FieldLabel htmlFor="pickup-company">Company</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-company"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="organization"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.address1"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-6">
                                    <FieldLabel htmlFor="pickup-address1">Address 1</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-address1"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="street-address"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.address2"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-6">
                                    <FieldLabel htmlFor="pickup-address2">Address 2</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-address2"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="street-address"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.city"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-4">
                                    <FieldLabel htmlFor="pickup-city">City</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-city"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="address-level2"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.postcode"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-2">
                                    <FieldLabel htmlFor="pickup-postcode">Postcode</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-postcode"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="postal-code"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.region"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="pickup-region">Region</FieldLabel>
                                    <Input
                                        {...field}
                                        id="pickup-region"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="address-level1"
                                        value={field.value}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="pickupAddress.country"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="shipping-country">Country</FieldLabel>
                                    <Select
                                        items={countries}
                                        value={field.value || null}
                                        onValueChange={(value) => field.onChange(value ?? '')}
                                    >
                                        <SelectTrigger
                                            id="shipping-country"
                                            aria-invalid={fieldState.invalid}
                                            className="w-full"
                                        >
                                            <SelectValue placeholder="Select a country" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {countries.map((country) => (
                                                    <SelectItem
                                                        key={country.value}
                                                        value={country.value}
                                                    >
                                                        {country.label}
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
                    </FieldGroup>
                </CardContent>
            </Card>
        </>
    )
}
