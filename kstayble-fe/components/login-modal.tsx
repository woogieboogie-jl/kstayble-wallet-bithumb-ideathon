"use client"

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Wallet, Loader2 } from "lucide-react"

interface LoginModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAvalancheConnect: () => Promise<void>
}

export function LoginModal({ open, onOpenChange, onAvalancheConnect }: LoginModalProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectingProvider, setConnectingProvider] = useState<string | null>(null)

  const handleAvalancheConnect = async () => {
    setIsConnecting(true)
    setConnectingProvider('avalanche')
    try {
      await onAvalancheConnect()
      onOpenChange(false)
    } catch (error) {
      console.error('Connection failed:', error)
    } finally {
      setIsConnecting(false)
      setConnectingProvider(null)
    }
  }

  const handleSocialLogin = (provider: string) => {
    setConnectingProvider(provider)
    // Mock delay for social login (UI only)
    setTimeout(() => {
      alert(`${provider} login is demo-only. Please use Core Wallet for functional connection.`)
      setConnectingProvider(null)
    }, 1500)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!w-[75vw] !max-w-[300px] mx-auto bg-white border-2 border-black rounded-lg p-3 max-h-[70vh] overflow-y-auto" style={{ minWidth: 'unset', width: '75vw', maxWidth: '300px' }}>
        <DialogHeader className="pb-2">
          <DialogTitle className="text-center text-sm font-bold text-black">
            Connect to KStayble Wallet
          </DialogTitle>
          <p className="text-center text-xs text-gray-600 mt-1">
            Connect your wallet or sign in
          </p>
        </DialogHeader>

        <div className="space-y-2">
          {/* Core Wallet - Functional */}
          <Card className="border-2 border-orange-400 hover:bg-orange-50 transition-colors">
            <CardContent className="p-2">
              <Button
                onClick={handleAvalancheConnect}
                disabled={isConnecting}
                className="w-full bg-black hover:bg-gray-800 text-white border border-orange-400 py-1.5 text-xs font-semibold rounded-lg flex items-center justify-center gap-1"
              >
                {isConnecting && connectingProvider === 'avalanche' ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Wallet className="w-3 h-3" />
                )}
                Connect Core Wallet
              </Button>
              <p className="text-xs text-center text-gray-600 mt-1">
                ✅ Functional
              </p>
            </CardContent>
          </Card>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Social Login Buttons - Demo Only */}
          <div className="space-y-2">
            {/* Google */}
            <Button
              onClick={() => handleSocialLogin('Google')}
              disabled={connectingProvider === 'google'}
              variant="outline"
              className="w-full border-2 border-gray-300 hover:bg-gray-50 py-1.5 text-xs font-medium rounded-lg flex items-center justify-center gap-1"
            >
              {connectingProvider === 'google' ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <div className="w-3 h-3 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  G
                </div>
              )}
              Google
            </Button>

            {/* Kakao */}
            <Button
              onClick={() => handleSocialLogin('Kakao')}
              disabled={connectingProvider === 'kakao'}
              variant="outline"
              className="w-full border-2 border-yellow-300 hover:bg-yellow-50 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2"
            >
              {connectingProvider === 'kakao' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <div className="w-4 h-4 bg-yellow-400 rounded flex items-center justify-center text-black text-xs font-bold">
                  K
                </div>
              )}
              Continue with Kakao
            </Button>

            {/* Naver */}
            <Button
              onClick={() => handleSocialLogin('Naver')}
              disabled={connectingProvider === 'naver'}
              variant="outline"
              className="w-full border-2 border-orange-300 hover:bg-orange-50 py-2 text-sm font-medium rounded-lg flex items-center justify-center gap-2"
            >
              {connectingProvider === 'naver' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <div className="w-4 h-4 bg-orange-500 rounded flex items-center justify-center text-white text-xs font-bold">
                  N
                </div>
              )}
              Continue with Naver
            </Button>
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500">
              🎭 Social logins are demo-only. Use Core Wallet for full functionality.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
