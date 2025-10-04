import type { Chain } from "wagmi/chains"

export const monadTestnet = {
  id: 41454,
  name: "Monad Testnet",
  nativeCurrency: {
    decimals: 18,
    name: "Monad",
    symbol: "MON",
  },
  rpcUrls: {
    default: { http: ["https://testnet.monad.xyz"] },
    public: { http: ["https://testnet.monad.xyz"] },
  },
  blockExplorers: {
    default: { name: "Monad Explorer", url: "https://explorer.testnet.monad.xyz" },
  },
  testnet: true,
} as const satisfies Chain
