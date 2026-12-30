import type { Order } from '@/lib/schemas/order'
import { zones, type ShippingMethod, type ShippingZone } from '@/lib/zones'

export type ShippingOption = {
    type: ShippingMethod['type']
    title: string
    transitDuration: string
    price: number
}

export function findZoneByCountry(countryCode: string): ShippingZone | undefined {
    return zones.find((zone) =>
        zone.locations.some((loc) => loc.type === 'country' && loc.code === countryCode),
    )
}

export function getTotalWeight(items: Order['items']): number {
    let total = 0
    for (const item of items) {
        total += item.weight * item.quantity
    }
    return total
}

export function getExpressWeight(items: Order['items']): number {
    let total = 0
    for (const item of items) {
        const volume = item.length * item.width * item.height
        const itemVolumetricWeight = volume / 5000
        total += Math.max(item.weight, itemVolumetricWeight) * item.quantity
    }
    return total
}

function getTierPrice(costTable: Record<number, number>, weight: number): number | null {
    // this sorts the object
    const tiers = Object.keys(costTable)
        .map(Number)
        .sort((a, b) => a - b)

    const matchingTier = tiers.find((tier) => weight <= tier)
    return matchingTier !== undefined ? costTable[matchingTier] : null
}

function getEconomyPrice(costTable: Record<number, number>, items: Order['items']): number | null {
    let total = 0

    for (const item of items) {
        const unitPrice = getTierPrice(costTable, item.weight)
        if (unitPrice === null) return null
        total += unitPrice * item.quantity
    }

    return total
}

export function getShippingOptions(order: Order): {
    zone: ShippingZone | undefined
    totalWeight: number
    options: ShippingOption[]
} {
    const zone = findZoneByCountry(order.shippingAddress.country)
    const totalWeight = getTotalWeight(order.items)
    const expressWeight = getExpressWeight(order.items)

    if (!zone) {
        return { zone, totalWeight, options: [] }
    }

    const options = zone.methods
        .filter((method) => method.enabled)
        .flatMap((method): ShippingOption[] => {
            if (method.type === 'economy') {
                const price = getEconomyPrice(method.cost, order.items)
                if (price === null) return []
                return [
                    {
                        type: method.type,
                        title: method.title,
                        transitDuration: method.transitDuration,
                        price,
                    },
                ]
            }
            if (method.type === 'express') {
                if (!Number.isFinite(expressWeight)) return []

                const price = getTierPrice(method.cost, expressWeight)
                if (price === null) return []
                return [
                    {
                        type: method.type,
                        title: method.title,
                        transitDuration: method.transitDuration,
                        price,
                    },
                ]
            }
            return []
        })

    return { zone, totalWeight, options }
}
