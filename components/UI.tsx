'use client'

import { useState } from 'react'

export function UI() {
  const [showInfo, setShowInfo] = useState(true)

  return (
    <div className="fixed inset-0 pointer-events-none">
      <div className="absolute top-8 left-8 pointer-events-auto">
        <div className="bg-black/80 backdrop-blur-sm text-white p-6 rounded-lg max-w-md">
          <h1 className="text-3xl font-bold mb-2">Creative Director's Room</h1>
          <p className="text-gray-300 text-sm mb-4">
            An immersive 3D workspace environment
          </p>

          {showInfo && (
            <div className="text-xs text-gray-400 space-y-2 mb-4">
              <p><strong>Controls:</strong></p>
              <ul className="list-disc list-inside space-y-1">
                <li>Left click + drag to rotate</li>
                <li>Right click + drag to pan</li>
                <li>Scroll to zoom in/out</li>
              </ul>
            </div>
          )}

          <button
            onClick={() => setShowInfo(!showInfo)}
            className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            {showInfo ? 'Hide' : 'Show'} Controls
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 pointer-events-auto">
        <div className="bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm">
          <p className="text-gray-400">
            Where creativity meets space
          </p>
        </div>
      </div>
    </div>
  )
}
