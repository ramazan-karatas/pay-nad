"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from "wagmi"
import { parseEther } from "viem"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { WalletConnectButton } from "@/components/wallet-connect-button"
import { usePaymentStore } from "@/lib/payment-store"
import { useToast } from "@/hooks/use-toast"
import { Wallet, CheckCircle2, XCircle, Loader2 } from "lucide-react"

export default function PaymentPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const { isConnected, address } = useAccount()
  const paymentId = params.id as string

  const getPaymentRequest = usePaymentStore((state) => state.getPaymentRequest)
  const deactivatePaymentRequest = usePaymentStore((state) => state.deactivatePaymentRequest)

  const [paymentRequest, setPaymentRequest] = useState(getPaymentRequest(paymentId))
  const [isProcessing, setIsProcessing] = useState(false)

  const { data: hash, sendTransaction, isPending } = useSendTransaction()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  useEffect(() => {
    const request = getPaymentRequest(paymentId)
    setPaymentRequest(request)
  }, [paymentId, getPaymentRequest])

  useEffect(() => {
    if (isConfirmed && hash) {
      deactivatePaymentRequest(paymentId, hash)
      setPaymentRequest(getPaymentRequest(paymentId))
      toast({
        title: "Ödeme Başarılı",
        description: "Transaction onaylandı",
      })
    }
  }, [isConfirmed, hash, paymentId, deactivatePaymentRequest, getPaymentRequest, toast])

  const handlePayment = async () => {
    if (!paymentRequest || !isConnected) return

    try {
      setIsProcessing(true)

      sendTransaction({
        to: paymentRequest.recipient as `0x${string}`,
        value: parseEther(paymentRequest.amount),
      })
    } catch (error) {
      console.error("[v0] Payment error:", error)
      toast({
        title: "Hata",
        description: "Ödeme işlemi başarısız oldu",
        variant: "destructive",
      })
      setIsProcessing(false)
    }
  }

  if (!paymentRequest) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Wallet className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Monad Pay</h1>
                <p className="text-xs text-muted-foreground">Testnet</p>
              </div>
            </div>
            <WalletConnectButton />
          </div>
        </header>
        <main className="container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto">
            <Card className="p-8 text-center space-y-4">
              <XCircle className="w-16 h-16 text-destructive mx-auto" />
              <h2 className="text-2xl font-bold">Ödeme Bulunamadı</h2>
              <p className="text-muted-foreground">Bu ödeme talebi geçersiz veya bulunamadı.</p>
              <Button onClick={() => router.push("/")} className="w-full">
                Ana Sayfaya Dön
              </Button>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  if (!paymentRequest.isActive) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Wallet className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Monad Pay</h1>
                <p className="text-xs text-muted-foreground">Testnet</p>
              </div>
            </div>
            <WalletConnectButton />
          </div>
        </header>
        <main className="container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto">
            <Card className="p-8 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
              <h2 className="text-2xl font-bold">Ödeme Tamamlandı</h2>
              <p className="text-muted-foreground">Bu ödeme talebi zaten tamamlanmış.</p>
              {paymentRequest.txHash && (
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm font-semibold mb-2">Transaction Hash:</p>
                  <p className="text-xs font-mono break-all text-muted-foreground">{paymentRequest.txHash}</p>
                </div>
              )}
              <Button onClick={() => router.push("/")} className="w-full">
                Ana Sayfaya Dön
              </Button>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Wallet className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Monad Pay</h1>
              <p className="text-xs text-muted-foreground">Testnet</p>
            </div>
          </div>
          <WalletConnectButton />
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">Ödeme Talebi</h2>
            <p className="text-muted-foreground">Aşağıdaki ödemeyi onaylayın</p>
          </div>

          <Card className="p-6 space-y-6">
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">Ödenecek Miktar</p>
              <p className="text-5xl font-bold">
                {paymentRequest.amount} {paymentRequest.asset}
              </p>
            </div>

            <div className="space-y-3">
              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Alıcı:</span>
                  <span className="font-mono text-xs">{paymentRequest.recipient.slice(0, 10)}...</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Asset:</span>
                  <span className="font-semibold">{paymentRequest.asset}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Ağ:</span>
                  <span className="font-semibold">Monad Testnet</span>
                </div>
              </div>
            </div>

            {!isConnected ? (
              <div className="space-y-3">
                <p className="text-sm text-center text-muted-foreground">Ödeme yapmak için cüzdanınızı bağlayın</p>
                <WalletConnectButton />
              </div>
            ) : isConfirmed ? (
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-2 text-green-500">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-semibold">Ödeme Başarılı</span>
                </div>
                <Button onClick={() => router.push("/")} className="w-full">
                  Ana Sayfaya Dön
                </Button>
              </div>
            ) : (
              <Button
                onClick={handlePayment}
                disabled={isPending || isConfirming || isProcessing}
                className="w-full"
                size="lg"
              >
                {isPending || isConfirming || isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    İşleniyor...
                  </>
                ) : (
                  "Ödemeyi Onayla"
                )}
              </Button>
            )}

            {hash && (
              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <p className="text-sm font-semibold">Transaction Hash:</p>
                <p className="text-xs font-mono break-all text-muted-foreground">{hash}</p>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}
