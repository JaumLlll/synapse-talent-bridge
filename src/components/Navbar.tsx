import { useState, useEffect } from "react";
import logoDatabridge from "@/assets/logo-databridge.jpeg";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Serviços", href: "#servicos" },
  { label: "Quem Somos", href: "#sobre" },
  { label: "Dúvidas", href: "#faq" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong shadow-lg" : "bg-card/90 backdrop-blur-xl"
      } border-b border-border/50`}
    >
      <div className="container mx-auto flex items-center justify-between h-14 px-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <img src={logoDatabridge} alt="DataBridge Logo" className="h-9 w-9 rounded-full object-cover" />
          <span className="font-heading text-xl font-bold text-gradient-primary tracking-tight">DataBridge</span>
        </a>

        {/* Links horizontais */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((l) => (
            <Button variant="hero" size="sm" asChild className="text-xs px-2.5 h-8" key={l.label}><a
              key={l.label}
              href={l.href}
            >
              {l.label}
            </a></Button>
          ))}
          <Button variant="hero" size="sm" className="ml-2 text-xs px-2.5 h-8" asChild>
            <a href={whatsappLink("menu")} target="_blank" rel="noopener noreferrer">Fale Conosco</a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-1">
          <Button variant="hero" size="icon"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass-strong border-t border-border/50 px-4 pb-4 pt-3 grid gap-2">
          {navLinks.map((l) => (
            <Button variant="hero" size="sm" asChild key={l.label}><a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a></Button>
          ))}
          <Button variant="hero" size="sm" className="w-full mt-2" asChild>
            <a href={whatsappLink("menu celular")} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Fale Conosco</a>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
