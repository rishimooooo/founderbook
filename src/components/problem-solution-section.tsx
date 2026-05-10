"use client"

import { motion } from "framer-motion"
import { AlertTriangle, CheckCircle, Users, Zap } from "lucide-react"

export function ProblemSolutionSection() {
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <span className="gradient-text">The Challenge</span> & The Solution
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Building a startup is hard. Finding the right co-founder shouldn't be.
            </p>
          </motion.div>

          {/* Problem and Solution Cards */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Problem Card */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <div className="glass rounded-2xl p-8 border border-border/50 hover:shadow-glow transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mr-4">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">The Problem</h3>
                </div>

                <div className="space-y-4">
                  {[
                    "90% of startups fail due to team issues",
                    "Finding compatible co-founders is difficult and time-consuming",
                    "Traditional networking is inefficient and superficial",
                    "Lack of tools to validate founder compatibility early",
                    "Geographic limitations prevent optimal founder matching",
                  ].map((problem, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start"
                      variants={itemVariants}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-2 h-2 rounded-full bg-destructive mt-2 mr-3 flex-shrink-0" />
                      <p className="text-foreground/70">{problem}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Solution Card */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <div className="glass rounded-2xl p-8 border border-border/50 hover:shadow-glow transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center mr-4">
                    <CheckCircle className="h-6 w-6 text-brand-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Our Solution</h3>
                </div>

                <div className="space-y-4">
                  {[
                    "AI-powered founder matching based on skills, values, and goals",
                    "Comprehensive compatibility assessment tools",
                    "Real-time collaboration workspaces for testing partnerships",
                    "Global network connecting founders across borders",
                    "Data-driven insights to predict team success",
                  ].map((solution, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start"
                      variants={itemVariants}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-2 h-2 rounded-full bg-brand-500 mt-2 mr-3 flex-shrink-0" />
                      <p className="text-foreground/70">{solution}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Key Benefits */}
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <div className="glass rounded-2xl p-8 border border-border/50">
              <h3 className="text-2xl font-bold mb-8 text-foreground">
                Why FounderBook Works
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-accentBrand-500 flex items-center justify-center mb-4">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2">Smart Matching</h4>
                    <p className="text-foreground/60 text-sm">
                      Advanced algorithms analyze 50+ data points for perfect matches
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-accentBrand-500 flex items-center justify-center mb-4">
                      <Zap className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2">Quick Validation</h4>
                    <p className="text-foreground/60 text-sm">
                      Test partnerships before committing with our collaboration tools
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-accentBrand-500 flex items-center justify-center mb-4">
                      <CheckCircle className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2">Proven Success</h4>
                    <p className="text-foreground/60 text-sm">
                      3x higher success rate for matched teams vs traditional methods
                    </p>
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
