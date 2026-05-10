"use client"

import { motion } from "framer-motion"
import { Brain, Users, Rocket, Network } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Collaboration",
      description: "Smart suggestions and insights to optimize your team dynamics and decision-making process.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "Smart Founder Matching",
      description: "Advanced algorithms analyze skills, values, and goals to connect you with compatible co-founders.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Rocket,
      title: "Real-time Project Tools",
      description: "Collaborate seamlessly with integrated project management, communication, and documentation tools.",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Network,
      title: "Startup Community",
      description: "Join a vibrant ecosystem of founders, mentors, and investors to accelerate your growth.",
      gradient: "from-green-500 to-teal-500",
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
    <section id="features" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-500/5 to-transparent" />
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
              <span className="gradient-text">Powerful Features</span> for Modern Founders
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Everything you need to find the perfect co-founder and build your startup together.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <div className="glass rounded-2xl p-6 h-full border border-border/50 hover:shadow-glow hover:shadow-brand-500/20 transition-all duration-300 group cursor-magnetic">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 mx-auto`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <feature.icon className="h-8 w-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3 text-center group-hover:text-brand-500 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/60 text-center leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover Effect */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Features Bar */}
          <motion.div
            variants={itemVariants}
            className="mt-16"
          >
            <div className="glass rounded-2xl p-8 border border-border/50">
              <div className="grid md:grid-cols-3 gap-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">50+</div>
                    <p className="text-foreground/60">Compatibility Factors</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
                    <p className="text-foreground/60">AI Assistance</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <div className="text-center">
                    <div className="text-3xl font-bold gradient-text mb-2">99.9%</div>
                    <p className="text-foreground/60">Uptime Guarantee</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
