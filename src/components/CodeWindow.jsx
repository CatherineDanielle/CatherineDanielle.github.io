export default function CodeWindow({ file, children }) {
  return (
    <div className="editor">
      <div className="editor-bar">
        <div className="tl">
          <i /><i /><i />
        </div>
        <div className="editor-file">{file}</div>
      </div>
      <div className="editor-body">{children}</div>
    </div>
  )
}
