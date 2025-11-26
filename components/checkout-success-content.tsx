"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CheckCircle2, Package, Truck, Mail, Home, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CheckoutSuccessContent() {
  const orderNumber = `ESK-${Date.now().toString().slice(-8)}`

  return (
    <div className="min-h-screen bg-background pt-24">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </motion.div>

          <h1 className="text-3xl font-bold mb-4">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-2">Thank you for your purchase. Your order has been received.</p>
          <p className="text-sm text-muted-foreground mb-8">
            Order Number: <span className="font-mono font-semibold text-foreground">{orderNumber}</span>
          </p>

          {/* Order Timeline */}
          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <h2 className="font-semibold mb-6 text-left">What's Next?</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-foreground text-background rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Confirmation Email</p>
                  <p className="text-sm text-muted-foreground">
                    You will receive an order confirmation email with details.
                  </p>
                </div>
              </div>

              <div className="w-0.5 h-6 bg-border ml-5" />

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-muted text-muted-foreground rounded-full flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Order Processing</p>
                  <p className="text-sm text-muted-foreground">We are preparing your order for shipment.</p>
                </div>
              </div>

              <div className="w-0.5 h-6 bg-border ml-5" />

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-muted text-muted-foreground rounded-full flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Shipping</p>
                  <p className="text-sm text-muted-foreground">Track your order once it's on the way.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
            <Button asChild>
              <Link href="/shop">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Continue Shopping
              </Link>
            </Button>
          </div>

          {/* Support Link */}
          <p className="text-sm text-muted-foreground mt-8">
            Questions about your order?{" "}
            <Link href="/contact" className="text-foreground underline hover:no-underline">
              Contact us
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
