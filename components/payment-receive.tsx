"use client"

import { useAccount } from "wagmi"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Copy, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { QRCodeSVG } from "qrcode.react"

interface PaymentReceiveProps {
  onBack: () => void
}

export function PaymentReceive({ onBack }: PaymentReceiveProps) {
  const { address } = useAccount()
  const { toast } = useToast()

  const handleCopyAddress = async () => {
    if (!address) return

    try {
      await navigator.clipboard.writeText(address)
      toast({
        title: "Kopyalandı",
        description: "Cüzdan adresi panoya kopyalandı",
      })
    } catch (error) {
      toast({
        title: "Hata",
        description: "Adres kopyalanamadı",
        variant: "destructive",
      })
    }
  }

  const handleDownloadQR = () => {
    const svg = document.getElementById("address-qr-code")
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    const img = new Image()

    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx?.drawImage(img, 0, 0)
      const pngFile = canvas.toDataURL("image/png")

      const downloadLink = document.createElement("a")
      downloadLink.download = `wallet-address-${address?.slice(0, 8)}.png`
      downloadLink.href = pngFile
      downloadLink.click()

      toast({
        title: "İndirildi",
        description: "QR kod başarıyla indirildi",
      })
    }

    img.src = "data:image/svg+xml;base64," + btoa(svgData)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold">Ödeme Al</h2>
          <p className="text-muted-foreground">Cüzdan adresinizi paylaşın</p>
        </div>
      </div>

      <Card className="p-6 space-y-6">
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">Cüzdan Adresiniz</p>
          <p className="text-lg font-mono break-all">{address}</p>
        </div>

        <div className="flex justify-center py-6">
          <div className="bg-white p-4 rounded-lg">
            <QRCodeSVG id="address-qr-code" value={address || ""} size={200} level="H" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Input value={address || ""} readOnly className="font-mono text-sm" />
            <Button onClick={handleCopyAddress} size="icon" variant="outline">
              <Copy className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button onClick={handleDownloadQR} variant="outline" className="w-full bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              QR İndir
            </Button>
            <Button onClick={handleCopyAddress} variant="outline" className="w-full bg-transparent">
              <Copy className="w-4 h-4 mr-2" />
              Adresi Kopyala
            </Button>
          </div>
        </div>

        <div className="bg-muted/50 p-4 rounded-lg space-y-2">
          <p className="text-sm font-semibold">Bilgi</p>
          <p className="text-sm text-muted-foreground">
            Bu QR kodu veya adresi paylaşarak Monad Testnet üzerinde ödeme alabilirsiniz. QR kodu JPEG olarak
            indirebilir veya adresi kopyalayabilirsiniz.
          </p>
        </div>
      </Card>
    </div>
  )
}
