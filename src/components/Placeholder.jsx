/**
 * Renders the screenshot when `src` is set, and a labelled dashed frame
 * while it is still empty.
 *
 * fit: 'cover'   — fills the frame, crops the overflow (wide screenshots,
 *                  dashboards, phone mockups composed on a background)
 *      'contain' — fits the whole image inside the frame on a soft ground
 *                  (a single tall phone screenshot, a diagram)
 */
export default function Placeholder({ src, alt, hint, fit = 'cover', shape = 'phone' }) {
  const frame = shape === 'wide' ? 'ph-wide' : 'phone'

  if (src) {
    return (
      <img
        className={`shot ${frame} shot-${fit}`}
        src={src}
        alt={alt || hint}
        loading="lazy"
      />
    )
  }

  return (
    <div className={frame}>
      <div className="ph-l">Screenshot</div>
      <div className="ph-h">{hint}</div>
    </div>
  )
}
