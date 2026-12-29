import Image from "next/image";

/** Fills its (position: relative) parent. next/image serves AVIF/WebP at the right size. */
export default function Pic({ src, alt = "", sizes = "(max-width: 860px) 100vw, 50vw", className = "", ...rest }) {
  return <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} {...rest} />;
}
