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
    return items.reduce((sum, item) => sum + item.weight * item.quantity, 0)
}

function getTierPrice(costTable: Record<number, number>, weight: number): number | null {
    const tiers = Object.keys(costTable)
        .map(Number)
        .sort((a, b) => a - b)

    const matchingTier = tiers.find((tier) => weight <= tier)
    return matchingTier !== undefined ? costTable[matchingTier] : null
}

export function getShippingOptions(order: Order): {
    zone: ShippingZone | undefined
    totalWeight: number
    options: ShippingOption[]
} {
    const zone = findZoneByCountry(order.shippingAddress.country)
    const totalWeight = getTotalWeight(order.items)

    if (!zone || !Number.isFinite(totalWeight) || totalWeight <= 0) {
        return { zone, totalWeight, options: [] }
    }

    const options = zone.methods
        .filter((method) => method.enabled)
        .flatMap((method) => {
            const price = getTierPrice(method.cost, totalWeight)
            if (price === null) return []
            return [
                {
                    type: method.type,
                    title: method.title,
                    transitDuration: method.transitDuration,
                    price,
                },
            ]
        })

    return { zone, totalWeight, options }
}
