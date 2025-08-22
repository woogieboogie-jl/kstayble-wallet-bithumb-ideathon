"use client"

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Camera, Upload, Check, X, Loader2, FileText, Shield } from "lucide-react"

interface PassportVerificationProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onVerificationComplete: (verified: boolean) => void
}

export function PassportVerification({ open, onOpenChange, onVerificationComplete }: PassportVerificationProps) {
  const [step, setStep] = useState<'upload' | 'scanning' | 'processing' | 'result'>('upload')
  const [isProcessing, setIsProcessing] = useState(false)
  const [verificationResult, setVerificationResult] = useState<'success' | 'failed' | null>(null)

  const handlePassportScan = async () => {
    setStep('scanning')
    setIsProcessing(true)
    
    // Simulate camera scanning
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setStep('processing')
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Mock verification result (90% success rate)
    const success = Math.random() > 0.1
    setVerificationResult(success ? 'success' : 'failed')
    setStep('result')
    setIsProcessing(false)
    
    if (success) {
      onVerificationComplete(true)
    }
  }

  const handleFileUpload = async () => {
    setStep('processing')
    setIsProcessing(true)
    
    // Simulate file processing
    await new Promise(resolve => setTimeout(resolve, 2500))
    
    // Mock verification result
    const success = Math.random() > 0.2
    setVerificationResult(success ? 'success' : 'failed')
    setStep('result')
    setIsProcessing(false)
    
    if (success) {
      onVerificationComplete(true)
    }
  }

  const handleClose = () => {
    setStep('upload')
    setVerificationResult(null)
    setIsProcessing(false)
    onOpenChange(false)
  }

  const handleRetry = () => {
    setStep('upload')
    setVerificationResult(null)
    setIsProcessing(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="!w-[75vw] !max-w-[300px] mx-auto bg-white border-2 border-black rounded-lg p-3 max-h-[70vh] overflow-y-auto" style={{ minWidth: 'unset', width: '75vw', maxWidth: '300px' }}>
        <DialogHeader className="pb-3">
          <DialogTitle className="text-center text-lg font-bold text-black flex items-center justify-center gap-2">
            <Shield className="w-4 h-4 text-orange-600" />
            Passport Verification
          </DialogTitle>
          <p className="text-center text-xs text-gray-600 mt-1">
            Verify your foreign status to enable KRW transactions
          </p>
        </DialogHeader>

        {step === 'upload' && (
          <div className="space-y-3">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-base mb-2">Scan Your Passport</h3>
              <p className="text-xs text-gray-600 mb-4">
                We need to verify your foreign passport to comply with Korean financial regulations.
              </p>
            </div>

            <div className="space-y-2">
              <Card className="border-2 border-orange-400 hover:bg-orange-50 transition-colors cursor-pointer" onClick={handlePassportScan}>
                <CardContent className="p-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Camera className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">Scan with Camera</h4>
                    <p className="text-xs text-gray-600">Take a photo of your passport</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-300 hover:bg-gray-50 transition-colors cursor-pointer" onClick={handleFileUpload}>
                <CardContent className="p-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Upload className="w-5 h-5 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">Upload File</h4>
                    <p className="text-xs text-gray-600">Select passport image from device</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-500">
                🔒 Your passport data is encrypted and processed securely
              </p>
            </div>
          </div>
        )}

        {step === 'scanning' && (
          <div className="text-center space-y-3">
            <div className="w-24 h-24 bg-black rounded-xl mx-auto flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-orange-400 opacity-20"></div>
              <div className="absolute inset-2 border-2 border-orange-400 rounded-lg animate-pulse"></div>
              <Camera className="w-8 h-8 text-orange-400 z-10" />
            </div>
            <div>
              <h3 className="font-semibold text-base mb-2">Scanning Passport...</h3>
              <p className="text-xs text-gray-600">Position your passport within the frame</p>
            </div>
            <div className="flex justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-orange-600" />
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
              <Loader2 className="w-8 h-8 text-orange-600 animate-spin" />
            </div>
            <div>
              <h3 className="font-semibold text-base mb-2">Processing Document...</h3>
              <p className="text-xs text-gray-600">AI is verifying your passport authenticity</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                Extracting passport data
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse"></div>
                Verifying authenticity
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                Cross-checking databases
              </div>
            </div>
          </div>
        )}

        {step === 'result' && (
          <div className="text-center space-y-4">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto ${
              verificationResult === 'success' ? 'bg-orange-100' : 'bg-red-100'
            }`}>
              {verificationResult === 'success' ? (
                <Check className="w-10 h-10 text-orange-600" />
              ) : (
                <X className="w-10 h-10 text-red-600" />
              )}
            </div>
            
            <div>
              <h3 className={`font-semibold text-lg mb-2 ${
                verificationResult === 'success' ? 'text-orange-800' : 'text-red-800'
              }`}>
                {verificationResult === 'success' ? 'Verification Successful!' : 'Verification Failed'}
              </h3>
              <p className="text-sm text-gray-600">
                {verificationResult === 'success' 
                  ? 'Your foreign status has been verified. You can now make KRW transactions.'
                  : 'Unable to verify your passport. Please try again with a clearer image.'}
              </p>
            </div>

            {verificationResult === 'success' && (
              <Badge className="bg-orange-100 text-orange-800 px-3 py-1">
                ✅ Verified Foreign Visitor
              </Badge>
            )}

            <div className="space-y-2">
              {verificationResult === 'failed' && (
                <Button
                  onClick={handleRetry}
                  className="w-full bg-black hover:bg-gray-800 text-white border border-orange-400"
                >
                  Try Again
                </Button>
              )}
              <Button
                onClick={handleClose}
                variant="outline"
                className="w-full border-black text-black hover:bg-gray-100"
              >
                {verificationResult === 'success' ? 'Continue' : 'Close'}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
