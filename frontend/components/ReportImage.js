'use client';
import { useEffect, useRef, useState } from 'react';

export default function ReportImage({ file, title }) {
  const [state, setState] = useState('loading');
  const img = useRef(null);
  const src = `/reports/${file}.png`;
  // The image can finish before React attaches its handlers, so check once on mount.
  useEffect(() => {
    if (img.current?.complete) setState(img.current.naturalWidth ? 'ready' : 'error');
  }, []);
  return (
    <div className={`shot ${state}`}>
      {state === 'loading' && <p role="status"><span className="spinner" />Loading chart</p>}
      {state === 'error' && <p role="alert">This chart didn’t load. Reload the page, or run dashboard.py and rebuild.</p>}
      <a href={src} target="_blank" rel="noreferrer">
        <img ref={img} src={src} alt={`${title} chart`} onLoad={() => setState('ready')} onError={() => setState('error')} />
      </a>
    </div>
  );
}
