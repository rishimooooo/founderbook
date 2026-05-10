"use client"

import { motion } from "framer-motion"
import { ArrowRight, Star, Zap, Shield } from "lucide-react"

export function CTASection() {
  const benefits = [
    {
      icon: Star,
      text: "Priority matching",
    },
    {
      icon: Zap,
      text: "Early access features",
    },
    {
      icon: Shield,
      text: "Verified co-founder network",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 via-accentBrand-500/20 to-brand-500/20" />
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
        <div className="absolute inset-0 gradient-bg opacity-10" />
      </div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accentBrand-500/20 rounded-full blur-3xl" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          {/* Main CTA Content */}
          <motion.div
            variants={itemVariants}
            className="glass rounded-3xl p-12 lg:p-16 border border-border/50 backdrop-blur-xl"
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 mb-8"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Zap className="h-4 w-4 text-brand-500 mr-2" />
              <span className="text-sm font-medium text-brand-500">
                Limited Time: Free Premium Access
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              variants={itemVariants}
            >
              Start Building Your
              <span className="gradient-text block">Startup Today</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-xl text-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed"
              variants={itemVariants}
            >
              Join thousands of founders who have already found their perfect co-founder 
              and are building the next generation of successful companies.
            </motion.p>

            {/* Email Input Form */}
            <motion.div
              className="max-w-md mx-auto mb-8"
              variants={itemVariants}
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg bg-background/50 border border-border/50 focus:border-brand-500 focus:outline-none transition-colors"
                />
                <motion.button
                  className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-magnetic flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Join Waitlist
                  <ArrowRight className="ml-2 h-4 w-4" />
                </motion.button>
              </div>
              <p className="text-sm text-foreground/50 mt-3 text-left">
                No spam. Unsubscribe anytime.
              </p>
            </motion.div>

            {/* Benefits */}
            <motion.div
              className="flex flex-wrap justify-center gap-6 mb-8"
              variants={itemVariants}
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.text}
                  className="flex items-center text-foreground/70"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <benefit.icon className="h-5 w-5 text-brand-500 mr-2" />
                  <span className="text-sm">{benefit.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Social Proof */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 text-foreground/60"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 border-2 border-background"
                    />
                  ))}
                </div>
                <span className="text-sm">500+ founders joined this week</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                ))}
                <span className="text-sm ml-1">4.9/5 rating</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Additional Trust Elements */}
          <motion.div
            variants={itemVariants}
            className="mt-8"
          >
            <p className="text-foreground/50 text-sm">
              🚀 Join founders from Google, Meta, Apple, and top startups
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-10 right-10 w-20 h-20 bg-brand-500/20 rounded-full blur-xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-16 h-16 bg-accentBrand-500/20 rounded-full blur-xl"
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
    </section>
  )
}
