'use client';
import NavBar from "../../molecules/nav-bar";

export default function Header() {
  return (
    <header className="bg-foreground pl-1">
      <h1 className="text-xl font-bold p-3">Descomplicando React/Next.js</h1>
      <NavBar onOpenCart={() => {}} cartCount={0} />
    </header>
  );
}