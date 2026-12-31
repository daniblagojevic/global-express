'use client'

import Link from 'next/link'

import { getCountryLabel, formatPickupDate, formatWeight } from '@/lib/utils'

import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import type { Order } from '@/lib/schemas/order'
import type { ShippingOption } from '@/lib/shipping'
import type { ShippingZone } from '@/lib/zones'

const shipmentTypeLabels: Record<Order['shipmentType'], string> = {
    document: 'Document',
    package: 'Package',
    palette: 'Palette',
}

type Address = Order['shippingAddress']

function AddressTable({ title, address }: { title: string; address: Address }) {
    const countryLabel = getCountryLabel(address.country)
    const rows: Array<{ label: string; value: React.ReactNode }> = [
        { label: 'Name', value: `${address.firstName} ${address.lastName}` },
        ...(address.company ? [{ label: 'Company', value: address.company }] : []),
        { label: 'Email', value: address.email },
        { label: 'Phone', value: address.phone },
        {
            label: 'Address',
            value: (
                <>
                    {address.address1}
                    {address.address2 ? (
                        <>
                            <br />
                            {address.address2}
                        </>
                    ) : null}
                </>
            ),
        },
        { label: 'City', value: `${address.postcode} ${address.city}` },
        ...(address.region ? [{ label: 'Region', value: address.region }] : []),
        { label: 'Country', value: countryLabel },
    ]

    return (
        <section>
            <h4 className="mb-2 text-sm font-medium">{title}</h4>
            <div className="overflow-hidden rounded-lg border">
                <Table>
                    <TableBody>
                        {rows.map((row) => (
                            <TableRow key={row.label}>
                                <TableHead
                                    scope="row"
                                    className="h-auto w-28 py-2 text-muted-foreground"
                                >
                                    {row.label}
                                </TableHead>
                                <TableCell className="whitespace-normal break-words font-medium">
                                    {row.value}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </section>
    )
}

interface OrderReviewProps {
    order: Order
    zone?: ShippingZone
    selectedOption?: ShippingOption
}

export function OrderReview({ order, zone, selectedOption }: OrderReviewProps) {
    const countryLabel = getCountryLabel(order.shippingAddress.country)
    const totalQuantity = order.items.reduce((sum, item) => sum + item.quantity, 0)

    const orderRows = [
        { label: 'Shipment type', value: shipmentTypeLabels[order.shipmentType] },
        { label: 'Pickup date', value: formatPickupDate(order.pickupDate) },
        { label: 'Shipping to', value: zone?.name ?? countryLabel },
        {
            label: 'Shipping method',
            value: selectedOption
                ? `${selectedOption.title} (${selectedOption.transitDuration} business days)`
                : 'No method available',
        },
    ]

    return (
        <Card>
            <CardHeader className="border-b">
                <CardTitle>Order review</CardTitle>
                <CardDescription>Review your shipment details before continuing.</CardDescription>
                <CardAction>
                    <Link
                        href="/account/orders/new"
                        className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                        Edit order
                    </Link>
                </CardAction>
            </CardHeader>

            <CardContent className="space-y-6">
                <section>
                    <h4 className="mb-2 text-sm font-medium">Order</h4>
                    <div className="overflow-hidden rounded-lg border">
                        <Table>
                            <TableBody>
                                {orderRows.map((row) => (
                                    <TableRow key={row.label}>
                                        <TableHead
                                            scope="row"
                                            className="h-auto w-36 py-2 text-muted-foreground"
                                        >
                                            {row.label}
                                        </TableHead>
                                        <TableCell className="whitespace-normal font-medium">
                                            {row.value}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </section>

                <AddressTable title="Shipping address" address={order.shippingAddress} />
                <AddressTable title="Pickup address" address={order.pickupAddress} />

                <section>
                    <h4 className="mb-2 text-sm font-medium">Packages</h4>
                    <div className="overflow-hidden rounded-lg border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-10">#</TableHead>
                                    <TableHead className="text-right">Qty</TableHead>
                                    <TableHead className="text-right">Weight</TableHead>
                                    <TableHead className="text-right">Dimensions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {order.items.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="text-muted-foreground tabular-nums">
                                            {index + 1}
                                        </TableCell>
                                        <TableCell className="text-right tabular-nums">
                                            {item.quantity}
                                        </TableCell>
                                        <TableCell className="text-right tabular-nums">
                                            {formatWeight(item.weight)}
                                        </TableCell>
                                        <TableCell className="text-right tabular-nums">
                                            {item.length} × {item.width} × {item.height} cm
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </section>
            </CardContent>
        </Card>
    )
}
