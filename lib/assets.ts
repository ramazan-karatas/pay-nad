export interface Asset {
  symbol: string
  name: string
  address: string
  decimals: number
  isNative: boolean
}

export const SUPPORTED_ASSETS: Asset[] = [
  {
    symbol: "MON",
    name: "Monad",
    address: "0x0000000000000000000000000000000000000000",
    decimals: 18,
    isNative: true,
  },
  // Add more test tokens here as needed
]
