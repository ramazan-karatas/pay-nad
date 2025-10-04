"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface PaymentRequest {
  id: string
  asset: string
  amount: string
  recipient: string
  createdAt: number
  isActive: boolean
  txHash?: string
}

interface PaymentStore {
  paymentRequests: PaymentRequest[]
  addPaymentRequest: (request: PaymentRequest) => void
  deactivatePaymentRequest: (id: string, txHash: string) => void
  getPaymentRequest: (id: string) => PaymentRequest | undefined
}

export const usePaymentStore = create<PaymentStore>()(
  persist(
    (set, get) => ({
      paymentRequests: [],
      addPaymentRequest: (request) =>
        set((state) => ({
          paymentRequests: [...state.paymentRequests, request],
        })),
      deactivatePaymentRequest: (id, txHash) =>
        set((state) => ({
          paymentRequests: state.paymentRequests.map((req) =>
            req.id === id ? { ...req, isActive: false, txHash } : req,
          ),
        })),
      getPaymentRequest: (id) => get().paymentRequests.find((req) => req.id === id),
    }),
    {
      name: "monad-payment-storage",
    },
  ),
)
