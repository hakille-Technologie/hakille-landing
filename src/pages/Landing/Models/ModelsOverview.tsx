// ModelsOverview Component
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Code, Sparkles, Zap } from 'lucide-react';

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

const ModelsOverview = () => {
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
                Hakille Modèles
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                Nos Modèles d'IA
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Nous travaillons sur le développement de modèles d'intelligence artificielle. Aucun modèle n'est encore disponible publiquement.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Models overview section */}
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Types de modèles envisagés</h2>
              <p className="text-muted-foreground text-lg">
                Voici les différents types de modèles d'IA que nous envisageons de développer pour répondre à divers besoins.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
              {/* Type 1 */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ ...transitionProps, delay: 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-md transition-all duration-300 border-l-4 border-primary">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mr-4">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold">Modèles de Langage</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Développement de modèles capables de comprendre et générer du texte dans plusieurs langues avec une compréhension contextuelle approfondie.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2"></div>
                      <span className="text-sm">Traitement de texte multilingue</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2"></div>
                      <span className="text-sm">Compréhension contextuelle</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2"></div>
                      <span className="text-sm">Génération de contenu</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Type 2 */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ ...transitionProps, delay: 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-md transition-all duration-300 border-l-4 border-blue-500">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center mr-4">
                      <Brain className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold">Modèles de Vision</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Exploration de modèles capables d'analyser et comprendre des images, vidéos et contenus visuels complexes.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                      <span className="text-sm">Analyse d'images</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                      <span className="text-sm">Reconnaissance d'objets</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                      <span className="text-sm">Traitement de vidéos</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Type 3 */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ ...transitionProps, delay: 0.3 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-md transition-all duration-300 border-l-4 border-amber-500">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center mr-4">
                      <Code className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold">Assistants de Code</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Développement d'assistants pour aider à la programmation, génération et compréhension de code.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
                      <span className="text-sm">Support multi-langages</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
                      <span className="text-sm">Complétion de code</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
                      <span className="text-sm">Détection d'erreurs</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Type 4 */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ ...transitionProps, delay: 0.4 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-md transition-all duration-300 border-l-4 border-green-500">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center mr-4">
                      <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold">Modèles Spécialisés</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Modèles adaptés à des domaines spécifiques comme la santé, le climat, la finance ou la recherche scientifique.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm">Applications médicales</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm">Analyse climatique</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm">Recherche scientifique</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Type 5 */}
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                transition={{ ...transitionProps, delay: 0.5 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-md transition-all duration-300 border-l-4 border-purple-500">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center mr-4">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold">Modèles Multimodaux</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Systèmes capables de traiter et combiner plusieurs types de données (texte, image, audio, vidéo).
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div>
                      <span className="text-sm">Traitement multi-modal</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div>
                      <span className="text-sm">Fusion de données</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div>
                      <span className="text-sm">Compréhension unifiée</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-muted/5 border-y">
          <div className="container px-4 mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Intéressé par nos travaux ?</h2>
              <p className="text-muted-foreground mb-8">
                Nous développons des modèles d'IA innovants. Contactez-nous pour discuter de vos besoins ou en savoir plus sur notre approche.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Nous contacter
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/intelligence">
                    Notre vision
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

export default ModelsOverview;
