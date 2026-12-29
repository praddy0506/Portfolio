
export default function Notepad({ text, downloadable }: { text: string; downloadable?: boolean }) {
  const download = () => {
    const a = document.createElement('a');
    a.href = `${import.meta.env.BASE_URL}resume.pdf`;
    a.download = 'Pradeep-Kumar-Resume.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <>
      {downloadable && (
        <div style={{ padding: '4px 4px 0', display: 'flex', gap: 6 }}>
          <button
            className="btn95"
            style={{ minHeight: 28, fontSize: 12, padding: '2px 10px' }}
            onClick={download}
          >
            Download Resume
          </button>
        </div>
      )}
      <div className="notepad" style={downloadable ? { margin: '4px 2px 2px' } : undefined}>
        {text}
      </div>
      <div className="statusbar">
        <div className="sb-cell">{text.split('\n').length} lines</div>
        <div className="sb-cell" style={{ flex: '0 0 90px' }}>
          {text.length} chars
        </div>
      </div>
    </>
  );
}

export function ReadmeText({ text }: { text: string }) {
  return <Notepad text={text} />;
}
