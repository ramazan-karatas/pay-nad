"use client"





import { useState } from "react"
import { useAccount } from "wagmi"
import { WalletConnectButton } from "@/components/wallet-connect-button"
import { PaymentSend } from "@/components/payment-send"
import { PaymentReceive } from "@/components/payment-receive"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function HomePage() {
  const { isConnected } = useAccount()
  const [activeView, setActiveView] = useState<"home" | "send" | "receive">("home")

  if (activeView === "send" && isConnected) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center">
                <img src="/Monad Logo - Inverted - Logo Mark.png" alt="Monad Logo" className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Pay-nad</h1>
                <p className="text-xs text-muted-foreground">Testnet</p>
              </div>
            </div>
            <WalletConnectButton />
          </div>
        </header>
        <main className="container mx-auto px-4 py-12">
          <PaymentSend onBack={() => setActiveView("home")} />
        </main>
      </div>
    )
  }

  if (activeView === "receive" && isConnected) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center">
                <img src="/Monad Logo - Inverted - Logo Mark.png" alt="Monad Logo" className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Pay-nad</h1>
                <p className="text-xs text-muted-foreground">Testnet</p>
              </div>
            </div>
            <WalletConnectButton />
          </div>
        </header>
        <main className="container mx-auto px-4 py-12">
          <PaymentReceive onBack={() => setActiveView("home")} />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center">
              <img src="/Monad Logo - Inverted - Logo Mark.png" alt="Monad Logo" className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Pay-nad</h1>
              <p className="text-xs text-muted-foreground">Testnet</p>
            </div>
          </div>
          <WalletConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {!isConnected ? (
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl font-bold text-balance leading-tight">
                Monad Testnet Üzerinde Hızlı ve Güvenli Ödemeler
              </h2>
              <p className="text-xl text-muted-foreground text-balance">
                Kripto varlıklarınızı kolayca gönderin ve alın. QR kod ve link ile anında ödeme yapın.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-16">
              <Card className="p-6 space-y-3 border-2">
                <Button className="w-full" size="lg">
                  Ödeme Gönder
                </Button>
                <p className="text-muted-foreground/50">
                  Asset seçin, miktar girin ve paylaşılabilir link veya QR kod oluşturun.
                </p>
              </Card>

              <Card className="p-6 space-y-3 border-2">
                <Button className="w-full" size="lg">
                  Ödeme Al
                </Button>
                <p className="text-muted-foreground/50">
                  Cüzdan adresinizi QR kod veya link olarak paylaşın ve ödeme alın.
                </p>
              </Card>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">İşlem Seçin</h2>
              <p className="text-muted-foreground">Ödeme göndermek veya almak için bir seçenek belirleyin</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card
                className="p-8 space-y-4 hover:border-primary transition-colors cursor-pointer"
                onClick={() => setActiveView("send")}
              >
                <div className="space-y-2">
                  <Button className="w-full" size="lg">
                    Ödeme Gönder
                  </Button>
                  <p className="text-muted-foreground/50">Asset seçin, miktar belirleyin ve ödeme linki oluşturun</p>
                </div>
              </Card>

              <Card
                className="p-8 space-y-4 hover:border-accent transition-colors cursor-pointer"
                onClick={() => setActiveView("receive")}
              >
                <div className="space-y-2">
                  <Button className="w-full" size="lg">
                    Ödeme Al
                  </Button>
                  <p className="text-muted-foreground/50">Cüzdan adresinizi paylaşın ve ödeme alın</p>
                </div>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
