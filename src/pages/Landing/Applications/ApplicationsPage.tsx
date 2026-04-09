// ApplicationsPage Component
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  Blocks,
  BrainCircuit,
  Code,
  FileText,
  MessagesSquare,
  Puzzle,
  Sparkles,
  Store
} from 'lucide-react';
import { NeuralNetworkVisual, FloatingParticles } from '@/components/Common/AnimatedVisuals';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const transitionProps = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1]
};

// Applications data
const applications = [
  {
    id: 'ai-model-builder',
    name: 'AI Model Builder',
    description: 'Construisez et déployez des modèles d\'IA basés sur notre architecture universelle',
    icon: BrainCircuit,
    colorClass: 'bg-primary/10 text-primary',
    features: [
      'Création de modèles avec noyau latent universel',
      'Configuration de modules d\'encodage spécialisés',
      'Personnalisation de la mémoire neuronale multi-niveaux',
      'Tests de performance et benchmarking',
      'Déploiement simplifié via notre infrastructure'
    ],
    href: '/app/models',
    ctaText: 'Accéder au Model Builder'
  },
  {
    id: 'chat',
    name: 'Hakille Chat',
    description: 'Un assistant conversationnel intelligent intégrant notre architecture avancée',
    icon: MessagesSquare,
    colorClass: 'bg-blue-500/10 text-blue-500',
    features: [
      'Traitement de contexte ultra-long (2M+ tokens)',
      'Mémoire persistante entre les sessions',
      'Capacités multimodales (texte, image, audio)',
      'Personnalisation du comportement de l\'assistant',
      'Intégration avec vos applications et workflows'
    ],
    href: '/app/chat',
    ctaText: 'Ouvrir Hakille Chat'
  },
  {
    id: 'code-assistant',
    name: 'Hakille Code',
    description: 'Assistant de codage basé sur notre architecture spécialisée pour la programmation',
    icon: Code,
    colorClass: 'bg-amber-500/10 text-amber-500',
    features: [
      'Génération de code pour tous les langages majeurs',
      'Complétion contextuelle intelligente',
      'Refactoring et optimisation automatisés',
      'Traduction entre langages de programmation',
      'Explications détaillées du code généré'
    ],
    href: '/app/code',
    ctaText: 'Coder avec l\'assistant'
  },
  {
    id: 'document-processor',
    name: 'Hakille Documents',
    description: 'Traitement et analyse de documents avec notre IA multimodale',
    icon: FileText,
    colorClass: 'bg-green-500/10 text-green-500',
    features: [
      'Analyse de textes longs et multilingues',
      'Extraction structurée d\'informations',
      'Résumé automatique et points clés',
      'OCR avancé pour documents scannés',
      'Question-réponse contextuelle sur vos documents'
    ],
    href: '/app/documents',
    ctaText: 'Analyser mes documents'
  },
  {
    id: 'api-studio',
    name: 'Hakille API Studio',
    description: 'Intégrez nos modèles d\'IA dans vos applications via une interface API intuitive',
    icon: Blocks,
    colorClass: 'bg-purple-500/10 text-purple-500',
    features: [
      'Endpoints pour tous nos modèles spécialisés',
      'Documentation interactive et tests en direct',
      'Contrôle précis des paramètres d\'inférence',
      'Gestion des clés et quotas d\'utilisation',
      'Analytics d\'utilisation détaillés'
    ],
    href: '/app/api-studio',
    ctaText: 'Explorer les APIs'
  },
  {
    id: 'marketplace',
    name: 'Hakille Marketplace',
    description: 'Découvrez et partagez des modèles personnalisés et extensions pour notre écosystème',
    icon: Store,
    colorClass: 'bg-red-500/10 text-red-500',
    features: [
      'Bibliothèque de modèles pré-entraînés',
      'Extensions pour applications spécifiques',
      'Datasets organisés par domaine',
      'Modules d\'encodage spécialisés',
      'Composants communautaires et premium'
    ],
    href: '/app/marketplace',
    ctaText: 'Parcourir le marketplace'
  }
];

const ApplicationsPage = () => {
  return (
    <div className="flex flex-col">
      <main>
        {/* Hero section */}
        <section className="py-24 bg-gradient-to-b from-background via-background to-muted/10 relative overflow-hidden">
          <FloatingParticles count={10} color="hsl(200, 70%, 50%)" />
          <div className="container px-4 mx-auto relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                className="text-center md:text-left"
                initial="initial"
                animate="animate"
                variants={fadeInUp}
                transition={transitionProps}
              >
                <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                  <Puzzle className="w-4 h-4 mr-2" />
                  Écosystème Hakille
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                  Nos Applications
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
                  Nous travaillons actuellement sur des applications web et mobile basées sur l'intelligence artificielle. Aucune application n'est encore disponible publiquement.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <Button size="lg" asChild>
                    <Link to="/contact">
                      Discuter de votre projet
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>

              {/* Applications Image */}
              <motion.div
                className="hidden md:block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20">
                  <img
                    src="/images/applications-grid.png"
                    alt="Applications IA - Sant\u00e9, \u00c9ducation, Environnement, Recherche"
                    className="w-full h-auto rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent rounded-2xl" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Applications Domains */}
        <section className="py-24 bg-muted/5">
          <div className="container px-4 mx-auto">
            <motion.div
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Domaines d'application visés</h2>
              <p className="text-muted-foreground text-lg">
                Voici les secteurs dans lesquels nous envisageons d'appliquer l'intelligence artificielle pour créer des solutions innovantes.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mt-16">
              {[
                {
                  title: "Santé et Biomédecine",
                  description: "Développer des solutions d'IA pour améliorer le diagnostic médical, accélérer la découverte de médicaments et personnaliser les traitements.",
                  icon: "🏥",
                  color: "border-l-4 border-blue-500"
                },
                {
                  title: "Recherche Scientifique",
                  description: "Créer des outils pour accélérer la recherche, analyser des données complexes et faire des découvertes dans divers domaines scientifiques.",
                  icon: "🔬",
                  color: "border-l-4 border-purple-500"
                },
                {
                  title: "Développement Durable",
                  description: "Utiliser l'IA pour optimiser la consommation énergétique, prédire les changements climatiques et gérer efficacement les ressources naturelles.",
                  icon: "🌱",
                  color: "border-l-4 border-green-500"
                },
                {
                  title: "Éducation et Formation",
                  description: "Créer des systèmes d'apprentissage personnalisés et des assistants pédagogiques intelligents adaptés aux besoins de chaque apprenant.",
                  icon: "📚",
                  color: "border-l-4 border-amber-500"
                },
                {
                  title: "Industrie et Innovation",
                  description: "Optimiser les processus industriels, améliorer la maintenance prédictive et renforcer le contrôle qualité grâce à l'IA.",
                  icon: "🏭",
                  color: "border-l-4 border-red-500"
                },
                {
                  title: "Finance et Économie",
                  description: "Développer des systèmes intelligents pour l'analyse de risques, la détection de fraudes et les prédictions de marché.",
                  icon: "💼",
                  color: "border-l-4 border-cyan-500"
                }
              ].map((app, i) => (
                <motion.div
                  key={app.title}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`p-6 bg-background/50 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-all ${app.color}`}
                >
                  <div className="text-4xl mb-4">{app.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{app.title}</h3>
                  <p className="text-muted-foreground">{app.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-muted/5 border-y">
          <div className="container px-4 mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Un projet en tête ?</h2>
              <p className="text-muted-foreground mb-8">
                Nous développons des solutions d'IA pour résoudre des problèmes concrets. Parlons de votre projet et de comment l'IA peut vous aider.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Nous contacter
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/about">
                    En savoir plus
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ApplicationsPage;
