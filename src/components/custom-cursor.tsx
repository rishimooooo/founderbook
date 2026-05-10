"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    const addEventListeners = () => {
      document.addEventListener("mousemove", updateMousePosition)
      
      const interactiveElements = document.querySelectorAll(
        'a, button, input, textarea, select, [role="button"], .cursor-magnetic'
      )
      
      interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", handleMouseEnter)
        element.addEventListener("mouseleave", handleMouseLeave)
      })
    }

    const removeEventListeners = () => {
      document.removeEventListener("mousemove", updateMousePosition)
      
      const interactiveElements = document.querySelectorAll(
        'a, button, input, textarea, select, [role="button"], .cursor-magnetic'
      )
      
      interactiveElements.forEach((element) => {
        element.removeEventListener("mouseenter", handleMouseEnter)
        element.removeEventListener("mouseleave", handleMouseLeave)
      })
    }

    // Wait for DOM to be ready
    const timer = setTimeout(addEventListeners, 100)

    return () => {
      clearTimeout(timer)
      removeEventListeners()
    }
  }, [isVisible])

  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate(${mousePosition.x - 20}px, ${mousePosition.y - 20}px)`
    }
    if (cursorDotRef.current) {
      cursorDotRef.current.style.transform = `translate(${mousePosition.x - 4}px, ${mousePosition.y - 4}px)`
    }
  }, [mousePosition])

  if (typeof window !== "undefined" && window.innerWidth < 768) {
    return null
  }

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="custom-cursor fixed top-0 left-0 w-10 h-10 pointer-events-none z-50 mix-blend-difference"
        initial={{ scale: 0 }}
        animate={{ 
          scale: isVisible ? 1 : 0,
          opacity: isVisible ? 1 : 0
        }}
        transition={{ duration: 0.2 }}
      >
        <div
          className={`w-full h-full rounded-full border-2 border-white transition-all duration-300 ${
            isHovering ? "scale-150 bg-white/20" : "scale-100"
          }`}
        />
      </motion.div>
      
      <motion.div
        ref={cursorDotRef}
        className="custom-cursor fixed top-0 left-0 w-2 h-2 pointer-events-none z-50"
        initial={{ scale: 0 }}
        animate={{ 
          scale: isVisible ? 1 : 0,
          opacity: isVisible ? 1 : 0
        }}
        transition={{ duration: 0.1 }}
      >
        <div className="w-full h-full rounded-full bg-white" />
      </motion.div>
    </>
  )
}
