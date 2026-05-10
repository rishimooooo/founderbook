"use client"

import { motion } from "framer-motion"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const floatingElements = [
    { id: 1, delay: 0, duration: 6, x: -20, y: -30 },
    { id: 2, delay: 1, duration: 8, x: 20, y: 20 },
    { id: 3, delay: 2, duration: 7, x: -15, y: 25 },
    { id: 4, delay: 3, duration: 9, x: 25, y: -20 },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 gradient-bg opacity-20" />
      
      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      
      {/* Floating Elements */}
      {floatingElements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute"
          style={{
            left: "10%",
            top: "20%",
          }}
          animate={{
            x: [0, element.x, 0],
            y: [0, element.y, 0],
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        >
          <div className="w-3 h-3 bg-brand-500 rounded-full blur-sm opacity-60" />
        </motion.div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center px-4 py-2 rounded-full glass mb-8 cursor-magnetic"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Sparkles className="h-4 w-4 text-brand-500 mr-2" />
            <span className="text-sm font-medium text-foreground/80">
              🚀 Now in Private Beta
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="gradient-text">Build Your Startup</span>
            <br />
            <span className="text-foreground">With the Perfect Co-founder</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="text-xl text-foreground/70 max-w-3xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Connect with ambitious founders, collaborate on innovative ideas, and 
            accelerate your startup journey with AI-powered matching and real-time tools.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-6 text-lg cursor-magnetic shadow-lg hover:shadow-xl transition-shadow"
              >
                Get Early Access
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-6 text-lg cursor-magnetic border-2 hover:bg-accent/50"
              >
                <Play className="mr-2 h-5 w-5" />
                Explore Platform
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-8 text-foreground/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 border-2 border-background"
                  />
                ))}
              </div>
              <span className="text-sm">500+ founders joined</span>
            </div>
            <div className="text-sm">⭐ 4.9/5 rating</div>
          </motion.div>
        </motion.div>

        {/* Mockup/Product Preview */}
        <motion.div
          className="mt-20 relative"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="relative mx-auto max-w-4xl">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 to-accentBrand-500/20 blur-3xl" />
            
            {/* Product Mockup */}
            <div className="relative glass rounded-2xl p-8 border border-border/50">
              <div className="aspect-video bg-gradient-to-br from-brand-500/10 to-accentBrand-500/10 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-brand-500 to-accentBrand-500 rounded-2xl flex items-center justify-center">
                    <Sparkles className="h-10 w-10 text-white" />
                  </div>
                  <p className="text-foreground/60">Interactive Platform Preview</p>
                  <p className="text-sm text-foreground/40 mt-2">Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-1 h-3 bg-foreground/30 rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  )
}
