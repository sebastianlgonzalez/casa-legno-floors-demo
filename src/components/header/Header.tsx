import Image from 'next/image';
import Link from 'next/link';

const navItems = [
  { id: '01', label: 'Home', href: '/', active: true },
  { id: '02', label: 'About', href: '/about' },
  { id: '03', label: 'Products', href: '/products' },
  { id: '04', label: 'Trading Program', href: '/trading-program' },
  { id: '05', label: 'Contacts', href: '/contacts' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-[64px] items-center justify-between bg-slate-200 px-8 shadow-md">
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
      <nav className="flex flex-wrap items-center justify-end gap-x-8 gap-y-1 font-[340]">
        {navItems.map(({ id, label, href }) => (
          <Link key={id} href={href} className="font-oswald text-lg tracking-[0.07em]">
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}