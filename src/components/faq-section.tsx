"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, HelpCircle } from "lucide-react"

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "How does the AI matching work?",
      answer: "Our AI analyzes over 50 data points including skills, experience, work preferences, personality traits, and startup goals. We use machine learning to identify compatible founders and provide a compatibility score for each match.",
    },
    {
      question: "Is FounderBook free to use?",
      answer: "We offer a free tier that includes profile creation, basic matching, and limited messaging. Premium features like advanced AI insights, unlimited messaging, and collaboration tools are available in our paid plans.",
    },
    {
      question: "How do I know if a co-founder is compatible?",
      answer: "We provide detailed compatibility reports, including personality matching, skill complementarity, and work style alignment. We also offer trial collaboration periods to test your partnership before committing.",
    },
    {
      question: "Can I find co-founders in specific industries?",
      answer: "Yes! You can filter by industry, experience level, location, and specific skills. Our algorithm prioritizes matches within your preferred industry while also suggesting cross-industry opportunities.",
    },
    {
      question: "What if I don't find a match right away?",
      answer: "Our matching algorithm continuously learns and improves. We'll keep suggesting new matches as more founders join the platform. You can also attend our virtual networking events and startup meetups.",
    },
    {
      question: "How do you verify founder profiles?",
      answer: "We use a multi-step verification process including email verification, LinkedIn integration, and optional video verification. Verified profiles receive a badge to increase trust and credibility.",
    },
    {
      question: "Can I collaborate with multiple potential co-founders?",
      answer: "Absolutely! We encourage you to explore multiple connections. Our platform allows you to have separate collaboration spaces with different potential partners to help you make the best decision.",
    },
    {
      question: "What happens after I find a co-founder?",
      answer: "Once you've found your match, you can use our integrated project management tools, communication features, and growth analytics to build your startup. We also provide access to our network of mentors and investors.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-accentBrand-500/5 via-transparent to-brand-500/5" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            <motion.div
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-accentBrand-500 flex items-center justify-center mx-auto mb-6"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <HelpCircle className="h-8 w-8 text-white" />
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Everything you need to know about finding your perfect co-founder.
            </p>
          </motion.div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass rounded-2xl border border-border/50 overflow-hidden"
              >
                <motion.button
                  className="w-full p-6 text-left flex items-center justify-between cursor-magnetic hover:bg-accent/50 transition-colors"
                  onClick={() => toggleFAQ(index)}
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <h3 className="text-lg font-semibold text-foreground pr-4">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="h-5 w-5 text-foreground/60" />
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <p className="text-foreground/70 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Additional Help */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <div className="glass rounded-2xl p-8 border border-border/50">
              <h3 className="text-2xl font-bold mb-4">
                Still have <span className="gradient-text">questions?</span>
              </h3>
              <p className="text-foreground/70 mb-6 max-w-md mx-auto">
                Our support team is here to help you find your perfect co-founder.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-magnetic"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Support
                </motion.button>
                <motion.button
                  className="border border-border hover:bg-accent px-6 py-3 rounded-lg font-medium transition-colors cursor-magnetic"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Documentation
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
