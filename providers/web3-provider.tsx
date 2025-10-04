"use client"

import type React from "react"

import { RainbowKitProvider, darkTheme } from "@rainbow-me/rainbowkit"
import { WagmiProvider } from "wagmi"
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import { config } from "@/lib/wagmi-config"

import { monadTestnet } from "@/lib/monad-config"

const queryClient = new QueryClient()

export function Web3Provider({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          initialChain={monadTestnet}
          showRecentTransactions={true}
          appInfo={{
            appName: "Pay-nad",
          }}
          modalSize="compact"
          theme={darkTheme({
            accentColor: "oklch(0.60 0.18 195)",
            accentColorForeground: "oklch(0.12 0.01 240)",
            borderRadius: "medium",
          })}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
