"use client"

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown, Loader2, DollarSign, Bitcoin, CreditCard } from "lucide-react"

interface TopUpModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onTopUpComplete: (amount: number, currency: string) => void
}

export function TopUpModal({ open, onOpenChange, onTopUpComplete }: TopUpModalProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [selectedCurrency, setSelectedCurrency] = useState<'USD' | 'EUR' | 'JPY'>('USD')
  const [isProcessing, setIsProcessing] = useState(false)

  // Mock foreign currency balances
  const balances = {
    USD: 1250.00,
    EUR: 1100.50,
    JPY: 185000
  }

  const topUpAmounts = [
    { krw: 50000, usd: 38, eur: 35, jpy: 5400 },
    { krw: 100000, usd: 76, eur: 70, jpy: 10800 },
    { krw: 200000, usd: 152, eur: 140, jpy: 21600 },
    { krw: 500000, usd: 380, eur: 350, jpy: 54000 }
  ]

  const handleTopUp = async () => {
    console.log('handleTopUp called, selectedAmount:', selectedAmount)
    if (selectedAmount === null) {
      console.log('No amount selected, returning')
      return
    }
    
    setIsProcessing(true)
    
    // Simulate blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const amount = topUpAmounts[selectedAmount]
    console.log('Processing top up:', amount, selectedCurrency)
    onTopUpComplete(amount.krw, selectedCurrency)
    setIsProcessing(false)
    onOpenChange(false)
    setSelectedAmount(null)
  }

  const getCurrencyIcon = (currency: string) => {
    switch (currency) {
      case 'USD': return <DollarSign className="w-4 h-4" />
      case 'EUR': return <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">€</div>
      case 'JPY': return <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">¥</div>
      default: return <CreditCard className="w-4 h-4" />
    }
  }

  const formatBalance = (currency: string) => {
    switch (currency) {
      case 'USD': return `$${balances.USD.toLocaleString()}`
      case 'EUR': return `€${balances.EUR.toLocaleString()}`
      case 'JPY': return `¥${balances.JPY.toLocaleString()}`
      default: return '0'
    }
  }

  const getAmountInCurrency = (index: number) => {
    const amount = topUpAmounts[index]
    switch (selectedCurrency) {
      case 'USD': return `$${amount.usd}`
      case 'EUR': return `€${amount.eur}`
      case 'JPY': return `¥${amount.jpy}`
      default: return '$0'
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!w-[75vw] !max-w-[300px] mx-auto bg-white border-2 border-black rounded-lg p-3 max-h-[70vh] overflow-y-auto" style={{ minWidth: 'unset', width: '75vw', maxWidth: '300px' }}>
        <DialogHeader className="pb-2">
          <DialogTitle className="text-center text-sm font-bold text-black flex items-center justify-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-orange-600" />
            Top Up KRW Wallet
          </DialogTitle>
          <p className="text-center text-xs text-gray-600 mt-1">
            Convert your crypto to KRW
          </p>
        </DialogHeader>

        {!isProcessing ? (
          <div className="space-y-3">
            {/* Currency Selection */}
            <div>
              <h3 className="text-sm font-semibold mb-2">Select Currency</h3>
              <div className="flex gap-2">
                {(['USD', 'EUR', 'JPY'] as const).map((currency) => (
                  <Button
                    key={currency}
                    variant={selectedCurrency === currency ? 'default' : 'outline'}
                    size="sm"
                    className={`flex-1 text-xs py-1 ${
                      selectedCurrency === currency 
                        ? 'bg-orange-400 text-black hover:bg-orange-300' 
                        : 'border-gray-300'
                    }`}
                    onClick={() => setSelectedCurrency(currency)}
                  >
                    {getCurrencyIcon(currency)}
                    <span className="ml-1">{currency}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Balance Display */}
            <Card className="bg-gray-50 border border-gray-200">
              <CardContent className="p-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Available Balance:</span>
                  <span className="text-sm font-semibold">{formatBalance(selectedCurrency)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Amount Selection */}
            <div>
              <h3 className="text-sm font-semibold mb-2">Select Amount</h3>
              <div className="grid grid-cols-2 gap-2">
                {topUpAmounts.map((amount, index) => (
                  <Card
                    key={index}
                    className={`cursor-pointer transition-all ${
                      selectedAmount === index 
                        ? 'border-2 border-orange-400 bg-orange-50' 
                        : 'border border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => {
                      console.log('Amount selected:', index, amount)
                      setSelectedAmount(index)
                    }}
                  >
                    <CardContent className="p-2 text-center">
                      <p className="text-sm font-semibold">₩{amount.krw.toLocaleString()}</p>
                      <p className="text-xs text-gray-600">{getAmountInCurrency(index)}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {selectedAmount !== null && (
              <Card className="bg-orange-50 border-2 border-orange-400">
                <CardContent className="p-2">
                  <div className="text-center">
                    <p className="text-xs text-gray-600">You will receive:</p>
                    <p className="text-lg font-bold text-black">₩{topUpAmounts[selectedAmount].krw.toLocaleString()}</p>
                    <p className="text-xs text-gray-600">
                      From {getAmountInCurrency(selectedAmount)} {selectedCurrency}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                onClick={handleTopUp}
                disabled={selectedAmount === null}
                className={`w-full py-2 text-sm font-semibold rounded-lg ${
                  selectedAmount === null 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed border border-gray-300' 
                    : 'bg-black hover:bg-gray-800 text-white border border-orange-400 hover:border-orange-300'
                }`}
              >
                {selectedAmount === null ? 'Select Amount First' : 'Confirm Top Up'}
              </Button>
              <Button
                onClick={() => onOpenChange(false)}
                variant="outline"
                className="w-full border-black text-black hover:bg-gray-100 py-2 text-sm font-semibold rounded-lg"
              >
                Cancel
              </Button>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-500">
                🔄 Powered by Avalanche Network technology
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-3 py-4">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
              <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
            </div>
            <div>
              <h3 className="font-semibold text-base mb-2">Processing Transaction...</h3>
              <p className="text-xs text-gray-600">Converting {selectedCurrency} to KRW on blockchain</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse"></div>
                Confirming transaction
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse"></div>
                Avalanche Network processing
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                Updating KRW balance
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
