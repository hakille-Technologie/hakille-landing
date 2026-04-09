import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Users, Share2, Mail, Github, Linkedin, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { href: 'https://twitter.com/hakille', icon: Twitter, label: 'Twitter' },
    { href: 'https://linkedin.com/company/hakille', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://github.com/hakille', icon: Github, label: 'GitHub' },
  ];

  return (
    <footer className="py-16 bg-muted/20 border-t mt-auto">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo et tagline */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <motion.div
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center w-10 h-10 rounded-lg bg-background border border-primary/20"
              >
                <img src="/logo.png" alt="Hakille" className="w-8 h-8 object-contain" />
              </motion.div>
              <h3 className="font-semibold text-lg">Hakille</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">L'intelligence au service de l'humanité, avec une architecture universelle d'IA à noyau latent partagé.</p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-primary/10 transition-colors"
                    whileHover={{ y: -2 }}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Solutions</h3>
            </div>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {[
                { label: 'Intelligence', href: '/intelligence' },
                { label: 'Applications', href: '/applications' },
                { label: 'Modèles', href: '/models' },
                { label: 'Recherche', href: '/research' },
                { label: 'AGI', href: '/agi' },
              ].map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ressources */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Ressources</h3>
            </div>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {[
                { label: 'Publications', href: '/publications' },
                { label: 'Partenaires', href: '/partners' },
                { label: 'Études de cas', href: '/case-studies' },
              ].map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
                <Users className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Entreprise</h3>
            </div>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {[
                { label: 'À propos', href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'Carrières', href: '/careers' },
              ].map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright et liens légaux */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
            <p className="text-sm text-muted-foreground">&copy; {currentYear} Hakille. Tous droits réservés.</p>
            <div className="flex items-center gap-4 mt-2 md:mt-0">
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Conditions d'utilisation</Link>
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Politique de confidentialité</Link>
              <Link to="/security" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sécurité</Link>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <Link to="/contact" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Mail className="w-3.5 h-3.5" /> Contact
            </Link>
            <Link to="/partners" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Share2 className="w-3.5 h-3.5" /> Partenariats
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}