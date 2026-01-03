// ModelArchitecture Component
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Sparkles, Zap, Layers, GitBranch, Network, BarChart4 } from 'lucide-react';

// Animations
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

// Animation pour les groupes d'éléments si nécessaire à l'avenir
// const staggerContainer = {
//   animate: {
//     transition: {
//       staggerChildren: 0.15
//     }
//   }
// };

const transitionProps = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1]
};

const ModelArchitecture = () => {
  return (
    <div className="flex flex-col">
      <main>
          {/* Hero section */}
          <section className="py-24 bg-gradient-to-b from-background via-background to-muted/10">
            <div className="container px-4 mx-auto">
              <motion.div
                className="max-w-4xl mx-auto text-center"
                initial="initial"
                animate="animate"
                variants={fadeInUp}
                transition={transitionProps}
              >
                <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                <Brain className="w-4 h-4 mr-2" />
                Architecture
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                Notre architecture universelle d'IA
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Une approche modulaire et polyvalente qui permet à nos modèles de traiter efficacement de multiples modalités de données.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Overview section */}
        <section className="py-20 bg-muted/5">
          <div className="container px-4 mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Vue d'ensemble
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Une architecture inspirée des avancées récentes</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Notre architecture s'inspire des avancées récentes en matière de modèles d'état d'espace structurés linéaires (SSM), de mémoire neuronale et de mécanismes d'attention optimisés pour atteindre une polyvalence et une efficacité sans précédent.
                </p>
                <p className="text-lg text-muted-foreground mb-6">
                  Elle intègre des encodeurs modulaires spécialisés qui convertissent chaque modalité (texte, image, audio, vidéo, graphes, 3D) en une représentation commune alimentant un noyau latent universel partagé.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="w-full h-64 md:h-80 rounded-xl bg-background border shadow-md p-8 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Circular gradient backgrounds */}
                    <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full filter blur-xl"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-blue-500/10 rounded-full filter blur-xl"></div>
                    
                    {/* Architecture visualization */}
                    <div className="relative w-full h-full flex items-center justify-center z-10">
                      <div className="text-center space-y-2">
                        <div className="inline-flex flex-col items-center">
                          <Layers className="w-12 h-12 text-primary mb-2" />
                          <span className="font-medium">Architecture Universelle</span>
                          <span className="text-sm text-muted-foreground">Multi-modalités • Multi-tâches</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Key Components Section */}
        <section className="py-24 bg-gradient-to-br from-background to-primary/5">
          <div className="container px-4 mx-auto">
            <motion.div
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Composants clés de l'architecture</h2>
              <p className="text-muted-foreground text-lg">
                Notre architecture se compose de plusieurs éléments essentiels qui travaillent ensemble pour créer un système d'IA cohérent et performant.
              </p>
            </motion.div>

            <div className="relative mt-24 mb-16">
              {/* Architecture Diagram */}
              <motion.div 
                className="rounded-xl overflow-hidden bg-background/80 backdrop-blur-sm shadow-lg border p-8"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Section 1: Encodeurs Multi-modaux */}
                  <div className="space-y-6">
                    <div className="text-center p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                      <h3 className="text-xl font-semibold text-blue-500">Encodeurs Multi-modaux</h3>
                    </div>
                    <div className="space-y-3">
                      <div className="p-3 rounded-md bg-background border text-sm">Encodeur de Texte (Transformer)</div>
                      <div className="p-3 rounded-md bg-background border text-sm">Encodeur d'Images (Vision Transformer)</div>
                      <div className="p-3 rounded-md bg-background border text-sm">Encodeur Audio (Spectrogrammes)</div>
                      <div className="p-3 rounded-md bg-background border text-sm">Encodeur de Graphes (GNN)</div>
                      <div className="p-3 rounded-md bg-background border text-sm">Encodeur 3D (PointNet/Voxel)</div>
                    </div>
                    <div className="text-center mt-2 text-sm text-muted-foreground">
                      Conversion de chaque modalité en une représentation commune
                    </div>
                  </div>

                  {/* Section 2: Noyau Universel */}
                  <div className="space-y-6">
                    <div className="text-center p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                      <h3 className="text-xl font-semibold text-purple-500">Noyau Latent Universel</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 rounded-md bg-background border text-sm space-y-2">
                        <p className="font-medium">Latents partagés</p>
                        <p className="text-xs text-muted-foreground">Ensemble de vecteurs latents recevant l'information via attention croisée</p>
                      </div>
                      <div className="p-4 rounded-md bg-background border text-sm space-y-2">
                        <p className="font-medium">Traitement optimisé</p>
                        <p className="text-xs text-muted-foreground">Mécanismes d'attention, convolutions SSM, routage conditionnel</p>
                      </div>
                    </div>
                    <div className="mt-2 text-center text-sm text-muted-foreground">
                      Approche "bouteille" garantissant un coût de calcul indépendant de la taille des entrées
                    </div>
                  </div>

                  {/* Section 3: Mémoire & Sorties */}
                  <div className="space-y-6">
                    <div className="text-center p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                      <h3 className="text-xl font-semibold text-green-500">Mémoire Neurale & Sorties</h3>
                    </div>
                    <div className="space-y-3">
                      <div className="p-4 rounded-md bg-background border text-sm">
                        <p className="font-medium">Mémoire à court terme</p>
                        <p className="text-xs text-muted-foreground">Attention classique pour le contexte immédiat</p>
                      </div>
                      <div className="p-4 rounded-md bg-background border text-sm">
                        <p className="font-medium">Mémoire à long terme</p>
                        <p className="text-xs text-muted-foreground">Persistante pour les séquences extrêmes (millions de tokens)</p>
                      </div>
                      <div className="p-3 rounded-md bg-background border text-sm">Têtes de sortie spécialisées par tâche</div>
                    </div>
                    <div className="mt-2 text-center text-sm text-muted-foreground">
                      Capacité d'apprentissage en temps réel et test-time training
                    </div>
                  </div>
                </div>

                {/* Flèches de connexion */}
                <div className="hidden lg:block absolute top-1/2 left-1/3 transform -translate-y-1/2 -translate-x-4">
                  <div className="w-8 h-1 bg-primary/50 rounded-full"></div>
                </div>
                <div className="hidden lg:block absolute top-1/2 left-2/3 transform -translate-y-1/2 -translate-x-4">
                  <div className="w-8 h-1 bg-primary/50 rounded-full"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Innovations Section */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Innovations algorithmiques clés</h2>
              <p className="text-muted-foreground text-lg">
                Des avancées techniques qui permettent à notre architecture de surpasser les approches traditionnelles en termes d'efficacité et de performance.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Innovation 1 */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ ...transitionProps, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-background/80 backdrop-blur-sm rounded-xl overflow-hidden border shadow-sm"
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                      <Zap className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Attentions et SSM linéaires</h3>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Notre architecture s'appuie sur des remplacements efficaces de l'attention dense traditionnelle. Des blocs de type Structured State Space Model (SSM) comme Mamba et des convolutions longues implicites comme Hyena réalisent un traitement séquentiel sub-quadratique en temps.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2"></div>
                      <span className="text-sm">5× plus rapide en inférence que les Transformers</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2"></div>
                      <span className="text-sm">Complexité linéaire sur longues séquences</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2"></div>
                      <span className="text-sm">Qualité égale ou supérieure aux Transformers</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Innovation 2 */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ ...transitionProps, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-background/80 backdrop-blur-sm rounded-xl overflow-hidden border shadow-sm"
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mr-4">
                      <Brain className="w-6 h-6 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-semibold">Mémoire neuronale multi-niveaux</h3>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Notre architecture introduit un module de mémoire à long terme apprenant, en parallèle d'une mémoire à court terme. Cette mémoire persiste entre différentes utilisations, ce qui permet au modèle de retrouver des souvenirs anciens ou des connaissances spécialisées.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                      <span className="text-sm">Traitement de plus de 2 millions de tokens</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                      <span className="text-sm">Recherche précise dans d'énormes contextes</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                      <span className="text-sm">Strates de mémoire dédiées par domaine</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Innovation 3 */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ ...transitionProps, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-background/80 backdrop-blur-sm rounded-xl overflow-hidden border shadow-sm"
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center mr-4">
                      <GitBranch className="w-6 h-6 text-amber-500" />
                    </div>
                    <h3 className="text-xl font-semibold">Routage adaptatif et modules indépendants</h3>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    L'architecture est segmentée en sous-modules ou « experts » spécialisés. Des mécanismes de type mixture-of-experts permettent de choisir dynamiquement quels sous-modules activer pour une tâche donnée.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
                      <span className="text-sm">Économie de calcul par routage conditionnel</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
                      <span className="text-sm">Experts spécialisés par domaine ou modalité</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
                      <span className="text-sm">Mise à jour sélective des modules pertinents</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Innovation 4 */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ ...transitionProps, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-background/80 backdrop-blur-sm rounded-xl overflow-hidden border shadow-sm"
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mr-4">
                      <BarChart4 className="w-6 h-6 text-green-500" />
                    </div>
                    <h3 className="text-xl font-semibold">Test-time training</h3>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Des boucles internes entre le cœur latent et la mémoire permettent la mémorisation continue (apprentissage en temps réel) afin que le modèle affûte sa réponse au fur et à mesure de son utilisation.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm">Adaptation en temps réel aux données</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm">Amélioration continue des performances</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm">Personnalisation à l'utilisateur</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Research Papers Section */}
        <section className="py-20 bg-gradient-to-r from-background to-primary/5">
          <div className="container px-4 mx-auto">
            <motion.div
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={transitionProps}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Publications de recherche</h2>
              <p className="text-muted-foreground text-lg">
                Découvrez nos publications scientifiques détaillant les innovations de notre architecture.
              </p>
            </motion.div>

            <div className="space-y-6">
              {[
                {
                  title: "Architecture universelle d'IA: Une approche modulaire pour le traitement multi-modal",
                  authors: "D. Diallo, S. Ndiaye, M. Lefort, T. Mercier",
                  year: "2025",
                  journal: "Journal of Artificial Intelligence Research",
                  link: "/publications/universal-ai-architecture"
                },
                {
                  title: "Mémoire neuronale multi-niveaux pour le traitement de séquences ultra-longues",
                  authors: "S. Ndiaye, D. Diallo, A. Kumar",
                  year: "2024",
                  journal: "Conference on Neural Information Processing Systems (NeurIPS)",
                  link: "/publications/multi-level-neural-memory"
                },
                {
                  title: "Routage adaptatif dans les architectures d'IA à grande échelle",
                  authors: "T. Mercier, D. Diallo, J. Chen",
                  year: "2024",
                  journal: "International Conference on Machine Learning (ICML)",
                  link: "/publications/adaptive-routing"
                }
              ].map((paper, i) => (
                <motion.div
                  key={paper.title}
                  variants={fadeInUp}
                  initial="initial"
                  whileInView="animate"
                  transition={{ ...transitionProps, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-lg bg-background/80 backdrop-blur-sm border hover:shadow-md transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold mb-2">{paper.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{paper.authors} • {paper.year}</p>
                  <p className="text-muted-foreground">{paper.journal}</p>
                  <div className="mt-4">
                    <Button variant="outline" size="sm" asChild>
                      <Link to={paper.link}>
                        Lire la publication
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-muted/5 border-y">
          <div className="container px-4 mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Découvrez nos modèles basés sur cette architecture</h2>
              <p className="text-muted-foreground mb-8">
                Explorez comment notre architecture universelle est implémentée dans notre gamme de modèles d'IA.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                  <Link to="/models">
                    Voir nos modèles
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/research">
                    Publications scientifiques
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

export default ModelArchitecture;
