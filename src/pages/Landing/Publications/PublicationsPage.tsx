import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  BookOpen, 
  FileText, 
  Search, 
  Calendar, 
  Users, 
  Tag, 
  ExternalLink, 
  Download, 
  TrendingUp,
  Brain
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

// No publications yet - young company

// Research areas
const researchAreas = [
  {
    title: "Architecture Universelle et Noyau Latent Partagé",
    description: "Étude des architectures capables d'unifier différentes modalités d'entrée dans un espace de représentation commun, permettant un transfert de connaissances entre domaines."
  },
  {
    title: "Mémoire Neuronale Multi-niveaux",
    description: "Développement de systèmes de mémoire stratifiés permettant une rétention contextuelle des informations sur des séquences extrêmement longues."
  },
  {
    title: "Modèles d'Espace d'État Linéaires (SSM)",
    description: "Intégration et optimisation des SSM comme Mamba pour améliorer l'efficacité computationnelle tout en maintenant la capacité de traitement sur longue distance."
  },
  {
    title: "Routage Adaptatif et Mixture-of-Experts",
    description: "Mécanismes permettant d'activer dynamiquement différents sous-modules spécialisés en fonction du type de contenu et de la tâche."
  },
  {
    title: "Transfert Multi-modal",
    description: "Exploration des techniques permettant à un modèle d'appliquer des connaissances apprises dans une modalité à d'autres modalités sans entraînement spécifique."
  },
  {
    title: "Applications Éthiques et Alignement",
    description: "Recherche sur l'intégration de principes éthiques et d'alignement avec les valeurs humaines directement dans l'architecture d'IA universelle."
  }
];

const PublicationsPage = () => {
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
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-4 py-1 mb-4">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Recherche et Innovation
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                  Publications
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Nous travaillons sur la recherche en intelligence artificielle. Aucune publication n'est encore disponible pour le moment.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button size="lg" asChild>
                    <Link to="/research">
                      Notre recherche
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/contact">
                      Nous contacter
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>


          {/* Research areas section */}
          <section className="py-16 bg-muted/5">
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
                  <Brain className="w-4 h-4 mr-2" />
                  Domaines de Recherche
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Domaines d'intérêt</h2>
                <p className="text-muted-foreground text-lg">
                  Voici les domaines de recherche qui nous intéressent et sur lesquels nous aimerions contribuer à l'avenir.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {researchAreas.map((area, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-background/80 backdrop-blur-sm border rounded-xl p-6 h-full hover:shadow-md transition-all">
                      <h3 className="text-xl font-semibold mb-3">{area.title}</h3>
                      <p className="text-muted-foreground">
                        {area.description}
                      </p>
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
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Intéressé par la recherche en IA ?</h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    Nous sommes une jeune entreprise qui s'intéresse à la recherche en intelligence artificielle. Contactez-nous pour discuter de vos idées ou en savoir plus sur notre approche.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Button size="lg" asChild>
                      <Link to="/contact">
                        Nous contacter
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <Link to="/research">
                        Notre recherche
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

export default PublicationsPage;
