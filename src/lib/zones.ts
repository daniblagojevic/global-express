export type ZoneLocation = {
    type: 'country'
    code: string
}

export type ShippingMethod = {
    type: 'economy' | 'express'
    title: string
    enabled: boolean
    transitDuration: string
    cost: Record<number, number>
}

export type ShippingZone = {
    name: string
    id: string
    locations: ZoneLocation[]
    methods: ShippingMethod[]
}

export const zones: ShippingZone[] = [
    {
        name: 'Austria',
        id: 'austria',
        locations: [{ type: 'country', code: 'AT' }],
        methods: [
            {
                type: 'economy',
                title: 'Economy - AT',
                enabled: true,
                transitDuration: '1-2',
                cost: {
                    3: 12,
                    5: 14,
                    10: 17,
                    15: 18,
                    20: 19,
                    25: 20,
                    30: 20,
                },
            },
            {
                type: 'express',
                title: 'Express',
                enabled: true,
                transitDuration: '1-2',
                cost: {
                    1: 22,
                    2: 22,
                    3: 24,
                    4: 25,
                    5: 26,
                    6: 29,
                    7: 30,
                    8: 31,
                    9: 32,
                    10: 34,
                    12: 38,
                    14: 40,
                    16: 44,
                    18: 44,
                    20: 48,
                    22: 57,
                    24: 57,
                    25: 66,
                },
            },
        ],
    },
    {
        name: 'Belgium',
        id: 'belgium',
        locations: [{ type: 'country', code: 'BE' }],
        methods: [
            {
                type: 'economy',
                title: 'Economy',
                enabled: true,
                transitDuration: '3',
                cost: {
                    3: 20,
                    5: 21,
                    10: 22,
                    15: 23,
                    20: 24,
                    25: 24,
                    30: 24,
                },
            },
            {
                type: 'express',
                title: 'Express',
                enabled: true,
                transitDuration: '1-2',
                cost: {
                    1: 27,
                    2: 27,
                    3: 29,
                    4: 33,
                    5: 36,
                    6: 50,
                    7: 62,
                    8: 74,
                    9: 86,
                    10: 98,
                    12: 107,
                    14: 109,
                    16: 114,
                    18: 121,
                    20: 127,
                    22: 134,
                    24: 134,
                    25: 145,
                },
            },
        ],
    },
    {
        name: 'EU 2',
        id: 'eu-2',
        locations: [
            { type: 'country', code: 'AL' },
            { type: 'country', code: 'AD' },
            { type: 'country', code: 'BA' },
        ],
        methods: [
            {
                type: 'express',
                title: 'Express',
                enabled: true,
                transitDuration: '1-2',
                cost: {
                    1: 27,
                    2: 27,
                    3: 31,
                    4: 35,
                    5: 39,
                    6: 53,
                    7: 64,
                    8: 76,
                    9: 89,
                    10: 101,
                    12: 110,
                    14: 118,
                    16: 126,
                    18: 134,
                    20: 141,
                    22: 143,
                    24: 143,
                    25: 155,
                },
            },
        ],
    },
]
