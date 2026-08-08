import { useState } from "react";

// Deterministic soft gradient fallback so a failed photo load still looks intentional.
const GRADIENTS = [
  "linear-gradient(135deg,#1F4A3A,#2C6349)",
  "linear-gradient(135deg,#163A2E,#B8863B)",
  "linear-gradient(135deg,#2C6349,#E7CB93)",
  "linear-gradient(135deg,#0F231B,#2C6349)",
];

function hashStr(s = "") {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export default function Img({ src, alt = "", className = "", style = {}, ...rest }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const g = GRADIENTS[hashStr(alt || src) % GRADIENTS.length];
    return (
      <div
        role="img"
        aria-label={alt}
        className={className}
        style={{ ...style, background: g, display: "flex", alignItems: "flex-end" }}
        {...rest}
      >
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
