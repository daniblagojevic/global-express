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

export function FormShipping() {
    const { control } = useFormContext<Order>()

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Shipping address</CardTitle>
                </CardHeader>
                <CardContent>
                    <FieldGroup className="grid grid-cols-6 gap-4">
                        <Controller
                            name="shippingAddress.firstName"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="shipping-firstName">First name</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-firstName"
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
                            name="shippingAddress.lastName"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="shipping-lastName">Last name</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-lastName"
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
                            name="shippingAddress.phone"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="shipping-phone">Phone</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-phone"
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
                            name="shippingAddress.email"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="shipping-email">Email</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-email"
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
                            name="shippingAddress.company"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-6">
                                    <FieldLabel htmlFor="shipping-company">Company</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-company"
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
                            name="shippingAddress.address1"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-6">
                                    <FieldLabel htmlFor="shipping-address1">Address 1</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-address1"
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
                            name="shippingAddress.address2"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-6">
                                    <FieldLabel htmlFor="shipping-address2">Address 2</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-address2"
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
                            name="shippingAddress.city"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-4">
                                    <FieldLabel htmlFor="shipping-city">City</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-city"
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
                            name="shippingAddress.postcode"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-2">
                                    <FieldLabel htmlFor="shipping-postcode">Postcode</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-postcode"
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
                            name="shippingAddress.region"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="col-span-3">
                                    <FieldLabel htmlFor="shipping-region">Region</FieldLabel>
                                    <Input
                                        {...field}
                                        id="shipping-region"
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
                            name="shippingAddress.country"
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
