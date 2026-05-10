"use client"

import { motion } from "framer-motion"
import { User, Handshake, Rocket, ArrowRight } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: User,
      title: "Create Profile",
      description: "Tell us about your skills, experience, and what you're looking for in a co-founder.",
      details: ["Complete your profile", "Upload your portfolio", "Set your preferences"],
    },
    {
      icon: Handshake,
      title: "Match & Collaborate",
      description: "Our AI matches you with compatible founders. Test your partnership with real projects.",
      details: ["AI-powered matching", "Compatibility scoring", "Trial collaborations"],
    },
    {
      icon: Rocket,
      title: "Build & Launch",
      description: "Work together seamlessly with our integrated tools and launch your startup successfully.",
      details: ["Project management", "Real-time communication", "Growth analytics"],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 via-transparent to-accentBrand-500/5" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            variants={itemVariants}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              How <span className="gradient-text">It Works</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              From profile to launch in three simple steps. Start building your dream team today.
            </p>
          </motion.div>

          {/* Steps Container */}
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-500/20 via-brand-500/50 to-accentBrand-500/20 transform -translate-y-1/2" />

            <div className="grid lg:grid-cols-3 gap-8 relative">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  variants={itemVariants}
                  className="relative"
                >
                  {/* Step Number Badge */}
                  <motion.div
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-brand-500 to-accentBrand-500 flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                  </motion.div>

                  {/* Step Card */}
                  <motion.div
                    className="glass rounded-2xl p-8 border border-border/50 hover:shadow-glow transition-all duration-300 h-full cursor-magnetic"
                    whileHover={{ 
                      y: -10,
                      scale: 1.02,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    {/* Icon */}
                    <motion.div
                      className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-accentBrand-500 flex items-center justify-center mx-auto mb-6"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <step.icon className="h-10 w-10 text-white" />
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-foreground mb-4 text-center">
                      {step.title}
                    </h3>
                    <p className="text-foreground/70 text-center mb-6 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Details List */}
                    <div className="space-y-3">
                      {step.details.map((detail, detailIndex) => (
                        <motion.div
                          key={detail}
                          className="flex items-center"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: detailIndex * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <ArrowRight className="h-4 w-4 text-brand-500 mr-2 flex-shrink-0" />
                          <span className="text-foreground/60 text-sm">{detail}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-500/5 to-accentBrand-500/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>

                  {/* Connection Arrow (Mobile) */}
                  {index < steps.length - 1 && (
                    <motion.div
                      className="lg:hidden flex justify-center my-4"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                    >
                      <div className="w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center">
                        <ArrowRight className="h-6 w-6 text-brand-500" />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <motion.div
              className="glass rounded-2xl p-8 border border-border/50 inline-block"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <h3 className="text-2xl font-bold mb-4">
                Ready to <span className="gradient-text">Get Started?</span>
              </h3>
              <p className="text-foreground/70 mb-6 max-w-md">
                Join thousands of founders who have already found their perfect co-founder.
              </p>
              <motion.button
                className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-lg font-medium transition-colors cursor-magnetic"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Journey
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
