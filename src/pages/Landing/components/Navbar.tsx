import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Brain, Menu, Cpu, FlaskConical, Sparkles, Globe,
  BookOpen, BarChart3, Users2, Info, Sun, Moon
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useTheme } from '@/providers/ThemeProvider';

const navItems = [
  { label: 'Intelligence', href: '/intelligence', icon: Brain },
  { label: 'Applications', href: '/applications', icon: Cpu },
  { label: 'Modèles', href: '/models', icon: Sparkles },
  { label: 'Africa', href: '/africa', icon: Globe },
  { label: 'Recherche', href: '/research', icon: FlaskConical },
  { label: 'AGI', href: '/agi', icon: Sparkles },
];

const resourceItems = [
  { label: 'Documentation', href: '/docs', icon: BookOpen },
  { label: 'Publications', href: '/publications', icon: BarChart3 },
  { label: 'Partenaires', href: '/partners', icon: Users2 },
  { label: 'À propos', href: '/about', icon: Info },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
      <nav className="container mx-auto px-4 h-16">
        <div className="grid grid-cols-3 items-center h-full">
          {/* Logo */}
          <div className="flex justify-start">
            <Link
              to="/"
              className="flex items-center gap-2 font-bold text-xl"
            >
              <motion.div
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center w-10 h-10 rounded-lg bg-background border border-primary/20"
              >
                <img src="/logo.png" alt="Hakille" className="w-8 h-8 object-contain" />
              </motion.div>
              <span>Hakille</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}

            {/* Resources Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                <Globe className="w-4 h-4" />
                Ressources
              </button>
              <div className="absolute top-full right-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="bg-popover border rounded-lg shadow-lg p-2 min-w-[180px]">
                  {resourceItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
                      >
                        <Icon className="w-4 h-4 text-primary" />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Theme Toggle + Mobile Menu */}
          <div className="flex items-center justify-end gap-2">
            {/* Dark Mode Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              whileTap={{ scale: 0.9 }}
              aria-label="Basculer le thème"
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </motion.div>
            </motion.button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col gap-4 pt-8">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="flex items-center gap-2 px-2 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors"
                      >
                        <Icon className="w-4 h-4 text-primary" />
                        {item.label}
                      </Link>
                    );
                  })}
                  <div className="h-px bg-border my-2" />
                  {resourceItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="flex items-center gap-2 px-2 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors"
                      >
                        <Icon className="w-4 h-4 text-primary" />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
