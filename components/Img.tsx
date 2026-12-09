import type { ImgHTMLAttributes } from "react";
import { asset } from "@/lib/asset";

export function Img({ src, alt = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(src)} alt={alt} {...props} />;
}
