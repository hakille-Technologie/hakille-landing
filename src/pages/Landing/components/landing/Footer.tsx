import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, MessageSquare, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navigation = {
  produit: [
    { name: 'Fonctionnalités', href: '/features' },
    { name: 'Tarification', href: '/pricing' },
    { name: 'Modèles IA', href: '/ai-models' },
    { name: 'Datasets', href: '/datasets' },
    { name: 'Communauté', href: '/community' },
  ],
  ressources: [
    { name: 'Blog', href: '/blog' },
    { name: 'Support', href: '/support' },
    { name: 'Documentation', href: '/docs' },
    { name: 'Tutoriels', href: '/tutorials' },
    { name: 'Webinaires', href: '/webinars' },
  ],
  entreprise: [
    { name: 'À propos', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Carrières', href: '/careers' },
    { name: 'Partenaires', href: '/partners' },
  ],
  social: [
    {
      name: 'GitHub',
      href: 'https://github.com',
      icon: Github,
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com',
      icon: Twitter,
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: Linkedin,
    },
  ],
  contact: [
    {
      name: 'support@aidatasets.com',
      href: 'mailto:support@aidatasets.com',
      icon: Mail,
    },
    {
      name: 'Chat en direct',
      href: '/chat',
      icon: MessageSquare,
    },
    {
      name: '+33 1 23 45 67 89',
      href: 'tel:+33123456789',
      icon: Phone,
    },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-card/90 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-8">
        <div className="mb-8 md:mb-16 text-center">
          <Link to="/" className="inline-block">
            <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80">
              AI Model Builder
            </h2>
          </Link>
          <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
            Plateforme complète pour la gestion de datasets et l'entraînement de modèles d'intelligence artificielle
          </p>
          <div className="mt-6">
            <Button asChild size="sm" className="rounded-full px-6">
              <Link to="/signup">Essayer gratuitement</Link>
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Produit */}
          <div>
            <h3 className="text-sm font-semibold leading-6">Produit</h3>
            <ul role="list" className="mt-6 space-y-3">
              {navigation.produit.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.href} 
                    className="text-sm leading-6 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ressources */}
          <div>
            <h3 className="text-sm font-semibold leading-6">Ressources</h3>
            <ul role="list" className="mt-6 space-y-3">
              {navigation.ressources.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.href} 
                    className="text-sm leading-6 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h3 className="text-sm font-semibold leading-6">Entreprise</h3>
            <ul role="list" className="mt-6 space-y-3">
              {navigation.entreprise.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.href} 
                    className="text-sm leading-6 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold leading-6">Suivez-nous</h3>
            <ul role="list" className="mt-6 space-y-3">
              {navigation.social.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm leading-6 text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold leading-6">Contact</h3>
            <ul role="list" className="mt-6 space-y-3">
              {navigation.contact.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm leading-6 text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-8 border-t border-border/60">
          <p className="text-center text-xs leading-5 text-muted-foreground">
            &copy; {new Date().getFullYear()} AI Model Builder. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
