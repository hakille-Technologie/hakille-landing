import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Code, Menu, MessagesSquare, BrainCircuit, FileText, Blocks, Store } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';


const navItems = [
  { label: 'Intelligence', href: '/intelligence', icon: '🧠' },
  { label: 'Applications', href: '/applications', icon: '⚙️', hasDropdown: true },
  { label: 'Modèles', href: '/models', icon: '🤖' },
  { label: 'Recherche', href: '/research', icon: '🔬' },
  { label: 'AGI', href: '/agi', icon: '✨' },
];

// Applications disponibles
const appItems: any[] = [];

const resourceItems = [
  { label: 'Documentation', href: '/docs', icon: '📚' },
  { label: 'Publications', href: '/publications', icon: '📊' },
  { label: 'Partenaires', href: '/partners', icon: '🤝' },
  { label: 'À propos', href: '/about', icon: 'ℹ️' },
];

export function Navbar() {

  return (
    <header className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-sm">
      <nav className="container mx-auto px-4 h-16">
        <div className="grid grid-cols-3 items-center h-full">
          {/* Logo - Aligné à gauche */}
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

          {/* Desktop Navigation - Centré */}
          <div className="hidden md:flex items-center justify-center gap-8">
            {navItems.map((item) => {
              // Pour les items avec dropdown (Applications)
              if (item.hasDropdown) {
                return (
                  <div key={item.href} className="relative group">
                    <Link
                      to={item.href}
                      className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span className="text-base">{item.icon}</span>
                      {item.label}
                    </Link>
                    {/* Applications dropdown */}
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                      <div className="bg-popover border rounded-lg shadow-lg p-4 min-w-[280px]">
                        {appItems.length === 0 ? (
                          <div className="text-center py-4">
                            <p className="text-sm text-muted-foreground mb-3">
                              Nous travaillons sur nos applications web et mobile
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Aucune application disponible pour le moment
                            </p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-2">
                            {appItems.map((app) => {
                              const AppIcon = app.icon;
                              return (
                                <Link
                                  key={app.href}
                                  to={app.href}
                                  className="flex flex-col gap-1 p-3 text-sm rounded-md hover:bg-muted transition-colors"
                                >
                                  <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
                                      <AppIcon className="w-4 h-4 text-primary" />
                                    </div>
                                    <span className="font-medium">{app.label}</span>
                                  </div>
                                  <p className="text-xs text-muted-foreground pl-10">{app.description}</p>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                        <div className="mt-2 pt-2 border-t">
                          <Link
                            to="/applications"
                            className="flex items-center justify-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors text-primary"
                          >
                            En savoir plus
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
              
              // Éléments normaux sans dropdown
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="text-base">{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}

            {/* Resources Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                <span className="text-base">🌐</span>
                Ressources
              </button>
              <div className="absolute top-full right-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="bg-popover border rounded-lg shadow-lg p-2 min-w-[180px]">
                  {resourceItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
                    >
                      <span className="text-base">{item.icon}</span>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu - Aligné à droite */}
          <div className="flex justify-end">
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
                  // Élément Applications avec sous-menu
                  if (item.hasDropdown) {
                    return (
                      <div key={item.href} className="flex flex-col gap-1">
                        <Link
                          to={item.href}
                          className="flex items-center gap-2 px-2 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors"
                        >
                          <span className="text-base">{item.icon}</span>
                          {item.label}
                        </Link>
                        <div className="ml-8 flex flex-col gap-1 border-l pl-2">
                          {appItems.length === 0 ? (
                            <div className="px-2 py-2">
                              <p className="text-xs text-muted-foreground">
                                Applications web et mobile en développement
                              </p>
                            </div>
                          ) : (
                            appItems.map((app) => {
                              const AppIcon = app.icon;
                              return (
                                <Link
                                  key={app.href}
                                  to={app.href}
                                  className="flex items-center gap-2 px-2 py-1.5 text-xs font-medium rounded-md hover:bg-muted transition-colors"
                                >
                                  <AppIcon className="w-3 h-3 text-primary" />
                                  {app.label}
                                </Link>
                              );
                            })
                          )}
                        </div>
                      </div>
                    );
                  }
                  
                  // Éléments normaux
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="flex items-center gap-2 px-2 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors"
                    >
                      <span className="text-base">{item.icon}</span>
                      {item.label}
                    </Link>
                  );
                })}
                <div className="h-px bg-border my-2" />
                {resourceItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="flex items-center gap-2 px-2 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors"
                  >
                    <span className="text-base">{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
