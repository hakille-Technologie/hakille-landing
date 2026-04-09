import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  Brain,
  Users,
  Rocket,
  GraduationCap,
  Award,
  Globe,
  Target,
  Clock,
  Lightbulb,
  Code
} from 'lucide-react';
import { BrainCircuit as BrainCircuitVisual, FloatingParticles } from '@/components/Common/AnimatedVisuals';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 }
};

// Young company - no elaborate history or large leadership team yet

// Core values data
const coreValues = [
  {
    title: "Excellence scientifique",
    description: "Nous nous engageons à repousser les limites de l'état de l'art en IA, avec une approche rigoureuse basée sur la recherche fondamentale."
  },
  {
    title: "Alignement et éthique",
    description: "Nous développons nos technologies avec un accent particulier sur la sécurité, la transparence et l'alignement avec les valeurs humaines."
  },
  {
    title: "Impact positif",
    description: "Notre mission est de créer des technologies d'IA qui augmentent les capacités humaines et contribuent à résoudre les défis mondiaux les plus pressants."
  },
  {
    title: "Collaboration ouverte",
    description: "Nous croyons au pouvoir de la collaboration interdisciplinaire et internationale pour faire avancer le domaine de l'IA."
  }
];


const AboutPage = () => {
  return (
    <div className="flex flex-col">
      <main>
        {/* Hero section */}
        <section className="py-24 bg-gradient-to-b from-background via-background to-muted/10 relative overflow-hidden">
          <FloatingParticles count={10} />
          <div className="container px-4 mx-auto relative z-10">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial="initial"
              animate="animate"
              variants={fadeInUp}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                À propos de Hakille
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Nous sommes une jeune entreprise qui s'intéresse au développement de l'intelligence artificielle.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                  <a href="#mission">
                    Notre mission
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact">
                    Contactez-nous
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission section */}
        <section id="mission" className="py-16 bg-muted/5 scroll-mt-20">
          <div className="container px-4 mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                  <Target className="w-4 h-4 mr-2" />
                  Notre mission
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Notre mission</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Chez Hakille, nous nous intéressons au développement de l'intelligence artificielle et à ses applications potentielles pour résoudre des problèmes complexes.
                </p>
                <p className="text-lg text-muted-foreground mb-6">
                  Nous sommes une entreprise récemment créée qui explore différentes approches de l'IA, notamment :
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span>Les modèles de langage et leur compréhension contextuelle</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span>Les systèmes multimodaux capables de traiter différents types de données</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span>L'efficacité et l'optimisation des modèles d'IA</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span>L'IA éthique et responsable</span>
                  </li>
                </ul>
                <p className="text-lg text-muted-foreground">
                  Notre ambition est d'explorer ces domaines et de contribuer au développement d'une IA bénéfique pour l'humanité.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="rounded-2xl relative overflow-hidden shadow-2xl shadow-primary/20">
                  <img
                    src="/images/hero-ai-brain.png"
                    alt="Hakille AI - Notre Mission"
                    className="w-full h-auto rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent rounded-2xl" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>


        {/* Core values section */}
        <section className="py-16 bg-gradient-to-b from-background via-muted/5 to-primary/5">
          <div className="container px-4 mx-auto">
            <motion.div
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                <Award className="w-4 h-4 mr-2" />
                Nos valeurs
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ce qui nous guide</h2>
              <p className="text-muted-foreground text-lg">
                Les principes fondamentaux qui définissent notre approche de l'architecture universelle d'IA.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {coreValues.map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-background/80 backdrop-blur-sm border rounded-xl p-6 shadow-sm h-full">
                    <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* CTA section */}
        <section className="py-24 bg-primary/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">En savoir plus</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Nous sommes une jeune entreprise qui commence son parcours dans l'IA. Contactez-nous pour en savoir plus sur nos projets et notre vision.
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
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutPage;
