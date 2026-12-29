import { Mail } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { BrandIcon } from "./brand-icon";
import { Kinetic } from "./kinetic";
import { socialGroups } from "@/content/social-links";

export function Social() {
  return (
    <section id="social" className="border-t border-line py-24 lg:py-36">
      <div className="shell grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <Kinetic className="section-title lg:col-span-4">Find me around the internet.</Kinetic>
        <div className="space-y-12 lg:col-span-7 lg:col-start-6">
          {socialGroups.map((group) => {
            const links = group.links.filter((link) => link.url);
            if (links.length === 0) return null;
            return (
              <div key={group.title}>
                <h3 className="mb-3 text-muted">{group.title}</h3>
                <ul className="border-b border-line">
                  {group.title === "Professional" && siteConfig.email && (
                    <li className="border-t border-line">
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="group grid grid-cols-[1.5rem_1fr] items-center gap-x-5 py-4 transition-colors hover:text-lime sm:grid-cols-[1.5rem_9rem_1fr_auto]"
                      >
                        <Mail
                          aria-hidden="true"
                          className="size-5 transition-transform duration-300 group-hover:scale-125"
                        />
                        <span className="text-xl font-[560] tracking-tight">Email</span>
                        <span className="hidden text-muted sm:block">Work, projects and collaborations</span>
                        <span className="tech col-start-2 text-muted sm:col-start-auto">{siteConfig.email}</span>
                      </a>
                    </li>
                  )}
                  {links.map((link) => (
                    <li key={link.platform} className="border-t border-line">
                      <a
                        href={link.url!}
                        target="_blank"
                        rel="noreferrer"
                        className="group grid grid-cols-[1.5rem_1fr] items-center gap-x-5 py-4 transition-colors hover:text-lime sm:grid-cols-[1.5rem_9rem_1fr_auto]"
                      >
                        <BrandIcon
                          name={link.icon}
                          className="size-5 transition-transform duration-300 group-hover:scale-125"
                        />
                        <span className="text-xl font-[560] tracking-tight">{link.platform}</span>
                        <span className="col-start-2 text-muted sm:col-start-auto">{link.note}</span>
                        <span className="tech hidden text-muted sm:block">{link.handle}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
