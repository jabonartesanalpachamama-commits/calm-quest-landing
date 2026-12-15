export interface PhotoProgram {
  title: string;
  href: string;
  desc: string;
  subtitle?: string;
  features?: readonly string[];
  image?: string;
  imageSrcSet?: string;
  position?: string;
  /** "cover-when-wide": cover in frames at least as wide as 16:9, contain (over photoBg) in narrower ones. */
  fit?: "cover" | "contain" | "cover-when-wide";
  /** Any CSS background shown where the photo does not fill the frame. */
  photoBg?: string;
  alt?: string;
}