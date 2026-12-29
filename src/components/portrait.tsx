import Image from "next/image";
import { siteConfig } from "@/content/site-config";
import { BarReveal } from "./bar-reveal";

export function Portrait() {
  return (
    <BarReveal seed={1}>
      <Image
        src="/sayfullah.jpg"
        alt={`${siteConfig.name} smiling, with curly black hair, a black shirt and a silver necklace`}
        width={580}
        height={724}
        sizes="(min-width: 64rem) 24rem, 20rem"
        quality={88}
        className="h-auto w-full"
      />
    </BarReveal>
  );
}
