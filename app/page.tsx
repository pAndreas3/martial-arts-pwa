"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useRouter } from "next/navigation"
import { Phone, Shield, Zap, Download, Share, ArrowUp } from "lucide-react"

export default function LoginPage() {
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [otpCode, setOtpCode] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showInstallPrompt, setShowInstallPrompt] = useState(false)
  const [isIOS, setIsIOS] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)
  const [showIOSInstructions, setShowIOSInstructions] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Detect iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream
    setIsIOS(isIOSDevice)

    // Check if already installed (standalone mode)
    const isInStandaloneMode = window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone
    setIsStandalone(isInStandaloneMode)

    // Listen for the beforeinstallprompt event (Android/Chrome)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setShowInstallPrompt(true)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    }
  }, [])

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSInstructions(true)
      return
    }

    if (deferredPrompt) {
      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === 'accepted') {
        setDeferredPrompt(null)
        setShowInstallPrompt(false)
      }
    }
  }

  const handleSendOTP = async () => {
    if (!phoneNumber.trim()) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setStep("otp")
  }

  const handleVerifyOTP = async () => {
    if (!otpCode.trim()) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)

    // Navigate to organization selection
    router.push("/select-organization")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-primary rounded-full"></div>
        <div className="absolute top-32 right-20 w-24 h-24 border-2 border-accent rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 border-2 border-primary rounded-full"></div>
        <div className="absolute bottom-32 right-10 w-28 h-28 border-2 border-accent rounded-full"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="relative mb-6">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto shadow-lg">
              {step === "phone" ? (
                <Phone className="w-10 h-10 text-primary-foreground" />
              ) : (
                <Shield className="w-10 h-10 text-primary-foreground" />
              )}
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <Zap className="w-4 h-4 text-accent-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-3 text-balance">
            {step === "phone" ? "Welcome to Your Martial Arts Journey" : "Verify Your Identity"}
          </h1>
          <p className="text-muted-foreground text-lg">
            {step === "phone"
              ? "Enter your phone number to begin your training"
              : `We sent a verification code to ${phoneNumber}`}
          </p>
        </div>

        <div className="bg-card rounded-3xl shadow-2xl p-8 space-y-6 border border-border">
          {step === "phone" ? (
            <>
              <div className="space-y-3">
                <Label htmlFor="phone" className="text-base font-semibold text-card-foreground">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="h-14 text-lg bg-input border-2 border-border focus:border-accent rounded-xl"
                />
              </div>

              <Button
                onClick={handleSendOTP}
                disabled={!phoneNumber.trim() || isLoading}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl"
              >
                {isLoading ? "Sending..." : "Get OTP"}
              </Button>
            </>
          ) : (
            <>
              <div className="space-y-4">
                <Label htmlFor="otp" className="text-base font-semibold text-card-foreground text-center block">
                  Enter Verification Code
                </Label>
                <div className="flex justify-center space-x-3">
                  {[...Array(6)].map((_, i) => (
                    <Input
                      key={i}
                      type="text"
                      maxLength={1}
                      className="w-12 h-14 text-center text-xl font-bold bg-input border-2 border-border focus:border-accent rounded-xl"
                      onChange={(e) => {
                        const value = e.target.value
                        if (value && i < 5) {
                          const nextInput = e.target.parentElement?.children[i + 1] as HTMLInputElement
                          nextInput?.focus()
                        }
                        const newOtp = otpCode.split("")
                        newOtp[i] = value
                        setOtpCode(newOtp.join(""))
                      }}
                    />
                  ))}
                </div>
              </div>

              <Button
                onClick={handleVerifyOTP}
                disabled={otpCode.length !== 6 || isLoading}
                className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl"
              >
                {isLoading ? "Verifying..." : "Verify & Continue"}
              </Button>

              <button
                onClick={() => setStep("phone")}
                className="w-full text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                ← Back to phone number
              </button>
            </>
          )}
        </div>

        <div className="text-center mt-6 space-y-3">
          <p className="text-sm text-muted-foreground">Ready to unlock your potential? 🥋</p>
          
          {/* Install Button - Only show if not already installed */}
          {!isStandalone && (showInstallPrompt || isIOS) && (
            <Button
              onClick={handleInstallClick}
              variant="outline"
              className="w-full bg-primary/5 hover:bg-primary/10 border-primary/20 text-primary hover:text-primary transition-all duration-300 hover:scale-105"
            >
              <Download className="w-4 h-4 mr-2" />
              {isIOS ? "Add to Home Screen" : "Install App"}
            </Button>
          )}
        </div>
      </div>

      {/* iOS Installation Instructions Dialog */}
      <Dialog open={showIOSInstructions} onOpenChange={setShowIOSInstructions}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              Add to Home Screen
            </DialogTitle>
            <DialogDescription>
              Install this app on your iPhone for the best experience
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-bold text-primary">
                1
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Tap the Share button</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Share className="w-4 h-4" />
                  <span>Usually at the bottom of Safari</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-bold text-primary">
                2
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Select "Add to Home Screen"</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Download className="w-4 h-4" />
                  <span>Scroll down to find this option</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-bold text-primary">
                3
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Tap "Add" to confirm</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>🥋</span>
                  <span>The app will appear on your home screen</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowIOSInstructions(false)}
              className="flex-1"
            >
              Got it!
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
