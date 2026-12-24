import { useEffect, useState } from 'react';
import { loadStamp, svgToUrl } from '@tofygo/art';
import './web.css';

export default function StampPress() {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    void loadStamp('istanbul').then((svg) => setUrl(svgToUrl(svg)));
  }, []);
  if (!url) return null;

  return (
    <div className="stamp">
      <span className="stamp__ring" />
      <img className="stamp__art" src={url} alt="Istanbul stamp" />
    </div>
  );
}
