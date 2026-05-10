"use client"

import { motion } from "framer-motion"
import { Star, Users, TrendingUp, Award } from "lucide-react"

export function TrustSection() {
  const stats = [
    {
      icon: Users,
      value: "5,000+",
      label: "Active Founders",
      description: "Building the future together",
    },
    {
      icon: TrendingUp,
      value: "3x",
      label: "Higher Success Rate",
      description: "Compared to traditional methods",
    },
    {
      icon: Award,
      value: "150+",
      label: "Startups Launched",
      description: "Through our platform",
    },
    {
      icon: Star,
      value: "4.9/5",
      label: "User Rating",
      description: "From verified founders",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO, TechFlow",
      content: "FounderBook connected me with my perfect co-founder. We launched in 3 months!",
      avatar: "SC",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO, DataSync",
      content: "The AI matching is incredible. Found someone who shares my vision completely.",
      avatar: "MR",
      rating: 5,
    },
    {
      name: "Emily Johnson",
      role: "CPO, CloudBase",
      content: "The collaboration tools made testing our partnership seamless. Highly recommend!",
      avatar: "EJ",
      rating: 5,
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
    <section className="py-20 relative">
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
              Trusted by <span className="gradient-text">Founders Worldwide</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Join a thriving community of entrepreneurs building the next generation of successful startups.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ 
                  y: -5,
                  scale: 1.02,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <div className="glass rounded-2xl p-6 text-center border border-border/50 hover:shadow-glow transition-all duration-300 cursor-magnetic">
                  <motion.div
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-accentBrand-500 flex items-center justify-center mx-auto mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <stat.icon className="h-8 w-8 text-white" />
                  </motion.div>
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-foreground mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-foreground/60">
                    {stat.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials */}
          <motion.div
            variants={itemVariants}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-center mb-8">
              What Our <span className="gradient-text">Founders Say</span>
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  variants={itemVariants}
                  whileHover={{ 
                    y: -5,
                    scale: 1.02,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <div className="glass rounded-2xl p-6 border border-border/50 hover:shadow-glow transition-all duration-300 h-full cursor-magnetic">
                    {/* Rating */}
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-foreground/70 mb-6 italic">
                      "{testimonial.content}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-accentBrand-500 flex items-center justify-center text-white font-bold mr-3">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-foreground/60">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Community Section */}
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <div className="glass rounded-2xl p-8 border border-border/50">
              <h3 className="text-2xl font-bold mb-6">
                Join Our <span className="gradient-text">Growing Community</span>
              </h3>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {["Silicon Valley", "New York", "London", "Berlin", "Tokyo", "Singapore"].map((city) => (
                  <motion.div
                    key={city}
                    className="px-4 py-2 rounded-full bg-brand-500/10 text-brand-500 border border-brand-500/20"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    {city}
                  </motion.div>
                ))}
              </div>
              <p className="text-foreground/60 max-w-2xl mx-auto">
                Founders from over 50 countries are building amazing companies together. 
                Your perfect co-founder is waiting.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
