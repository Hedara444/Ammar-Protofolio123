import React, { useEffect, useRef } from 'react'
import createGlobe from 'cobe'

const ShippingGlobe = ({ className = '' }) => {
  const canvasRef = useRef()

  useEffect(() => {
    let phi = 0

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 600 * 2,
      height: 600 * 2,
      phi: 0,
      theta: 0,
      dark: 1, // Using dark mode for better contrast with brand colors
      diffuse: 1.2,
      mapSamples: 8000,
      mapBrightness: 4,
      baseColor: [0.14, 0.12, 0.14], // #242024 Charcoal Black
      markerColor: [0.75, 0, 0], // #BF0000 Guardsman Red
      glowColor: [0.86, 0.86, 0.86], // #DDDDDD Gainsboro Gray
      markers: [
        // Syria coordinates (approximate)
        { location: [34.8021, 38.9968], size: 0.1 },
        // Add more markers representing shipping hubs if needed
        { location: [25.2048, 55.2708], size: 0.05 }, // Dubai
        { location: [31.2304, 121.4737], size: 0.05 }, // Shanghai
        { location: [51.9244, 4.4777], size: 0.05 }, // Rotterdam
      ],
      onRender: (state) => {
        // Called on every animation frame.
        state.phi = phi
        phi += 0.005
      },
    })

    // Expose globe instance for external control if needed
    canvasRef.current.globe = globe

    return () => {
      globe.destroy()
    }
  }, [])

  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        style={{ width: 600, height: 600, maxWidth: '100%', aspectRatio: 1 }}
      />
    </div>
  )
}

export default ShippingGlobe
