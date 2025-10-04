"use client"

import { useState } from "react"
import { useAccount } from "wagmi"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Copy, Download } from "lucide-react"
import { SUPPORTED_ASSETS } from "@/lib/assets"
import { usePaymentStore } from "@/lib/payment-store"
import { useToast } from "@/hooks/use-toast"
import { QRCodeSVG } from "qrcode.react"

interface PaymentSendProps {
  onBack: () => void
}

export function PaymentSend({ onBack }: PaymentSendProps) {
  const { address } = useAccount()
  const { toast } = useToast()
  const addPaymentRequest = usePaymentStore((state) => state.addPaymentRequest)

  const [selectedAsset, setSelectedAsset] = useState<string>(SUPPORTED_ASSETS[0].symbol)
  const [amount, setAmount] = useState<string>("")
  const [paymentLink, setPaymentLink] = useState<string>("")
  const [paymentId, setPaymentId] = useState<string>("")

  const handleCreatePayment = () => {
    if (!amount || Number.parseFloat(amount) <= 0) {
      toast({
        title: "Hata",
        description: "Lütfen geçerli bir miktar girin",
        variant: "destructive",
      })
      return
    }

    const id = `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const paymentRequest = {
      id,
      asset: selectedAsset,
      amount,
      recipient: address || "",
      createdAt: Date.now(),
      isActive: true,
    }

    addPaymentRequest(paymentRequest)

    const baseUrl = typeof window !== "undefined" ? window.location.origin : ""
    const link = `${baseUrl}/pay/${id}`
    setPaymentLink(link)
    setPaymentId(id)

    toast({
      title: "Ödeme Linki Oluşturuldu",
      description: "Link ve QR kod hazır",
    })
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(paymentLink)
      toast({
        title: "Kopyalandı",
        description: "Ödeme linki panoya kopyalandı",
      })
    } catch (error) {
      toast({
        title: "Hata",
        description: "Link kopyalanamadı",
        variant: "destructive",
      })
    }
  }

  const handleDownloadQR = () => {
    const svg = document.getElementById("payment-qr-code")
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
      downloadLink.download = `payment-${paymentId}.png`
      downloadLink.href = pngFile
      downloadLink.click()

      toast({
        title: "İndirildi",
        description: "QR kod başarıyla indirildi",
      })
    }

    img.src = "data:image/svg+xml;base64," + btoa(svgData)
  }

  const handleReset = () => {
    setAmount("")
    setPaymentLink("")
    setPaymentId("")
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold">Ödeme Gönder</h2>
          <p className="text-muted-foreground">Asset seçin ve ödeme linki oluşturun</p>
        </div>
      </div>

      {!paymentLink ? (
        <Card className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="asset">Asset Seçin</Label>
            <Select value={selectedAsset} onValueChange={setSelectedAsset}>
              <SelectTrigger id="asset">
                <SelectValue placeholder="Asset seçin" />
              </SelectTrigger>
              <SelectContent>
                {SUPPORTED_ASSETS.map((asset) => (
                  <SelectItem key={asset.symbol} value={asset.symbol}>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{asset.symbol}</span>
                      <span className="text-muted-foreground text-sm">- {asset.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Miktar</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-2xl font-semibold h-14"
              step="0.000001"
              min="0"
            />
            <p className="text-sm text-muted-foreground">Göndermek istediğiniz miktarı girin</p>
          </div>

          <Button onClick={handleCreatePayment} className="w-full" size="lg">
            Ödeme Linki Oluştur
          </Button>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">Ödeme Talebi</p>
              <p className="text-4xl font-bold">
                {amount} {selectedAsset}
              </p>
            </div>

            <div className="flex justify-center py-6">
              <div className="bg-white p-4 rounded-lg">
                <QRCodeSVG id="payment-qr-code" value={paymentLink} size={200} level="H" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Input value={paymentLink} readOnly className="font-mono text-sm" />
                <Button onClick={handleCopyLink} size="icon" variant="outline">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button onClick={handleDownloadQR} variant="outline" className="w-full bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  QR İndir
                </Button>
                <Button onClick={handleCopyLink} variant="outline" className="w-full bg-transparent">
                  <Copy className="w-4 h-4 mr-2" />
                  Link Kopyala
                </Button>
              </div>
            </div>
          </Card>

          <div className="flex gap-3">
            <Button onClick={handleReset} variant="outline" className="flex-1 bg-transparent">
              Yeni Ödeme
            </Button>
            <Button onClick={onBack} className="flex-1">
              Ana Sayfa
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
