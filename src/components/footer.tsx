import Link from "next/link";
import { BrandIcon } from "./brand-icon";
import { Kinetic } from "./kinetic";
import { navigation, siteConfig } from "@/content/site-config";
import { allLinks } from "@/content/social-links";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell py-14">
        <Kinetic as="p" className="section-title">
          {siteConfig.closing}
        </Kinetic>
        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_auto]">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <Link href={`/#${id}`} className="inline-block py-2 text-muted transition-colors hover:text-paper">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="-ml-3 flex flex-wrap md:-mr-3 md:ml-0">
            {allLinks.map((link) => (
              <li key={link.platform}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.platform}
                  className="grid size-11 place-items-center text-muted transition-colors hover:text-lime"
                >
                  <BrandIcon name={link.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-line pt-6 text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p>
            {siteConfig.role}, and {siteConfig.artistName}
          </p>
        </div>
      </div>
    </footer>
  );
}
