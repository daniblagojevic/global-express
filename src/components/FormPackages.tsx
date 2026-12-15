'use client'

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

import { Controller, useFieldArray, useFormContext } from 'react-hook-form'

import type { FormOrderData } from '@/lib/schemas/order'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function FormPackages() {
    const { control } = useFormContext<FormOrderData>()
    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items',
    })

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Packages</CardTitle>
                </CardHeader>
                <CardContent>
                    <FieldGroup className="">
                        {fields.map((row, index) => (
                            <div key={row.id} className="grid grid-cols-6 gap-4">
                                {(['quantity', 'weight', 'length', 'width', 'height'] as const).map(
                                    (key) => {
                                        const name = `items.${index}.${key}` as const
                                        return (
                                            <Controller
                                                key={name}
                                                name={name}
                                                control={control}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={name}>
                                                            {key}
                                                        </FieldLabel>
                                                        <Input
                                                            id={name}
                                                            type="number"
                                                            min={key === 'quantity' ? 1 : 0}
                                                            step={key === 'quantity' ? 1 : 'any'}
                                                            value={field.value ?? ''}
                                                            onChange={(event) =>
                                                                field.onChange(
                                                                    event.target.value === ''
                                                                        ? undefined
                                                                        : Number(
                                                                              event.target.value,
                                                                          ),
                                                                )
                                                            }
                                                            aria-invalid={fieldState.invalid}
                                                        />
                                                        {fieldState.invalid && (
                                                            <FieldError
                                                                errors={[fieldState.error]}
                                                            />
                                                        )}
                                                    </Field>
                                                )}
                                            />
                                        )
                                    },
                                )}

                                <Button
                                    type="button"
                                    className="mt-auto"
                                    variant="outline"
                                    disabled={fields.length === 1}
                                    onClick={() => remove(index)}
                                >
                                    Remove
                                </Button>
                            </div>
                        ))}
                    </FieldGroup>
                    <Button
                        type="button"
                        className="mt-6"
                        variant="outline"
                        onClick={() =>
                            append({ quantity: 1, weight: 1, length: 1, width: 1, height: 1 })
                        }
                    >
                        Add package
                    </Button>
                </CardContent>
            </Card>
        </>
    )
}
