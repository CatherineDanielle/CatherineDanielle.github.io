/**
 * Renders a real link when a url is present, and a dashed
 * "add link" placeholder while it is still empty.
 */
export default function LinkSlot({ label, url }) {
  if (url) {
    return (
      <a className="slot slot-filled" href={url} target="_blank" rel="noreferrer">
        <b>{label}</b> open
      </a>
    )
  }
  return (
    <span className="slot">
      <b>{label}</b> add link
    </span>
  )
}
