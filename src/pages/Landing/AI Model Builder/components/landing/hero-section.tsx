
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

export function HeroSection() {
  const { user } = useAuthStore();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-background">
      {/* Background with gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/80" />
      <div className="absolute inset-0 bg-grid-small-white/10 [mask-image:radial-gradient(white,transparent_70%)] pointer-events-none" />

      {/* Content */}
      <div className="relative container mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">Intelligence Artificielle</span>
            <br />
            <span>Gestion des données & modèles</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Plateforme complète pour créer, étiqueter et gérer vos datasets, entraîner et déployer vos modèles IA (images, vidéos, audio, texte).
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8"
            >
              <Link to={user ? "/app/dashboard" : "/signup"}>
                {user ? 'Accéder au Dashboard' : 'Essayer Gratuitement'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-primary/20 h-12 px-8"
            >
              <Link to="/docs">
                Documentation
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto">
          {[
            {
              title: "Gestion de Datasets",
              description: "Importez, étiquetez et gérez vos datasets d'images, de vidéos, d'audio et de texte"
            },
            {
              title: "Intelligence Artificielle",
              description: "Entraînez et déployez vos modèles ML avec des outils d'optimisation automatisés"
            },
            {
              title: "Analyses en temps réel",
              description: "Visualisez les performances et la qualité de vos données avec des analytiques avancées"
            }
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="p-6 rounded-lg bg-card/5 backdrop-blur border border-primary/10 hover:border-primary/30 transition-colors shadow-sm hover:shadow group"
            >
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
