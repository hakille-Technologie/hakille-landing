import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Users, Share2, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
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
              <motion.a 
                href="https://twitter.com/hakille" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-primary/10 transition-colors"
                whileHover={{ y: -2 }}
              >
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </motion.a>
              <motion.a 
                href="https://linkedin.com/company/hakille" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-primary/10 transition-colors"
                whileHover={{ y: -2 }}
              >
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </motion.a>
              <motion.a 
                href="https://github.com/hakille" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-primary/10 transition-colors"
                whileHover={{ y: -2 }}
              >
                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </motion.a>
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
              <li>
                <Link to="/intelligence" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Intelligence
                </Link>
              </li>
              <li>
                <Link to="/applications" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Applications
                </Link>
              </li>
              <li>
                <Link to="/models" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Modèles
                </Link>
              </li>
              <li>
                <Link to="/research" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Recherche
                </Link>
              </li>
              <li>
                <Link to="/agi" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  AGI
                </Link>
              </li>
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
              <li>
                <Link to="/docs" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Documentation
                </Link>
              </li>
              <li>
                <Link to="/publications" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Publications
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Partenaires
                </Link>
              </li>
              <li>
                <Link to="/research/join" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Rejoindre la recherche
                </Link>
              </li>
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
              <li>
                <Link to="/about" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Carrières
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Logo, copyright et liens légaux */}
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