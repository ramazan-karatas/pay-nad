"use client"

import { createConfig, http } from "wagmi"
import { injected } from "wagmi/connectors"
import { monadTestnet } from "./monad-config"

export const config = createConfig({
  chains: [monadTestnet],
  connectors: [
    injected({
      target: "metaMask",
    }),
  ],
  transports: {
    [monadTestnet.id]: http(),
  },
  ssr: true,
})
