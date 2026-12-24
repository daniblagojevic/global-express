import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { Order } from '@/lib/schemas/order'

type OrderStore = {
    order: Order | null
    setOrder: (order: Order) => void
    clearOrder: () => void
}

export const useOrderStore = create<OrderStore>()(
    persist(
        (set) => ({
            order: null,
            setOrder: (order) => set({ order }),
            clearOrder: () => set({ order: null }),
        }),
        {
            name: 'order-storage',
            version: 1,
            // discard data saved in the old format
            migrate: () => ({ order: null }),
        },
    ),
)
