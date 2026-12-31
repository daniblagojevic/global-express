export { cn } from 'cn'
import { countries } from '@/lib/countries'
import { format, isValid, parseISO } from 'date-fns'

export function getCountryLabel(code: string) {
    return countries.find((c) => c.value === code)?.label ?? code
}

export function formatPickupDate(value: string) {
    const parsed = parseISO(value)
    return isValid(parsed) ? format(parsed, 'PPP') : value
}

export function formatWeight(weight: number) {
    return `${Number(weight.toFixed(2))} kg`
}
