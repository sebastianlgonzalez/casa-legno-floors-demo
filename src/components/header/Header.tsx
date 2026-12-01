import {cn} from "@/src/utils/cn";
import Image from 'next/image';
import Link from 'next/link';
import MobileNav from "./MobileMenu";

const navItems = [
  { label: "Home", href: "/", active: true },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Trading Program", href: "/trading-program" },
  { label: "Contacts", href: "/contacts" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-[64px] items-center bg-white border-b border-black/7 justify-between px-8 leshadow-md">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[url('/AdobeStock_231617178.jpeg')] bg-size-[1500px_auto] bg-repeat opacity-10"
      />
      <Link href="/">
        <Image
          src="/CasaLegnoLogo.png"
          alt="Casa Legno – European Coverings"
          width={450}
          height={301}
          priority
          className="h-[64px] w-auto"
        />
      </Link>
      <nav className={cn(
        "flex flex-wrap items-center justify-end gap-x-8 gap-y-1 font-[340]"

      )}>
        {navItems.map((navItem) => (
          <Link key={navItem.label} href={navItem.href} className="font-oswald text-lg tracking-[0.07em]">
            {navItem.label}
          </Link>
        ))}
      </nav>
      <MobileNav links={navItems} />
    </header>
  );
}