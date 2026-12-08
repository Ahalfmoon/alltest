import fs from "node:fs";
import path from "node:path";

const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "avif"];

/**
 * 若 public/images 下存在与 slug 同名的图片，则返回其公开路径。
 * 这样只需把图片放进目录即可自动生效，无需改代码。
 */
export function getQuizImage(slug: string): string | null {
  for (const ext of EXTENSIONS) {
    const file = path.join(process.cwd(), "public", "images", `${slug}.${ext}`);
    if (fs.existsSync(file)) {
      return `/images/${slug}.${ext}`;
    }
  }
  return null;
}
