'use client';
import { usePathname } from "next/navigation";
import NavButton from "../../molecules/nav-button/index";

interface NavBarProps {
  onOpenCart: () => void;
  cartCount: number;
}

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Transpilação', href: '/transpilacao' },
  { label: 'Estrutura React/Vite', href: '/estrutura-react-vite' },
  { label: 'Next.js', href: '/next-js' },
];

export default function NavBar({ onOpenCart, cartCount }: NavBarProps) {
  const pathname = usePathname();

  return (
    <nav className="bg-foreground pb-1">   
      <nav aria-label="Navegação principal" className="flex max-w-6xl justify-between">
        <div className="flex gap-2">
          {navItems.map((item) => (
            <NavButton
              key={item.href}
              label={item.label}
              href={item.href}
              active={pathname === item.href}
            />
          ))}
        </div>
      </nav>
    <div className="flex gap-4">
    </div>
    </nav>
  );
}