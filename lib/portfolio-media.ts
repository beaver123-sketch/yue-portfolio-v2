export const maxPhotoBytes = 20 * 1024 * 1024;
export const imageTypes = ["image/png", "image/jpeg", "image/webp", "image/gif"] as const;
export const fileMessage = "请选择不超过 20 MB 的 PNG、JPG、WebP 或 GIF 图片。";
export type ImageState = { editable: boolean; photos: Record<string, string> };
export function photoType(bytes: Uint8Array) {
  if (bytes.length < 12) return "";
  const text = (from: number, to: number) => String.fromCharCode(...bytes.subarray(from, to));
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return imageTypes[1];
  if (text(0, 8) === "\x89PNG\r\n\x1a\n") return imageTypes[0];
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return imageTypes[2];
  if (["GIF87a","GIF89a"].includes(text(0, 6))) return imageTypes[3];
  return "";
}

export type EditCase = { id:string; name:string; group:string; count:number; total:number };
export type MediaIndex={ editable:boolean; covers:Record<string,string>; projects:EditCase[] };
export const mediaLink=(_id:string,_slot:string,rev:string)=>rev;
export const artPath=(name:string,full=false)=>"/plates/"+(full?"full":"small")+"/"+name+".webp";
