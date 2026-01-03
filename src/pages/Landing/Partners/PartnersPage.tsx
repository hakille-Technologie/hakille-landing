import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Building, 
  Briefcase, 
  GraduationCap, 
  Globe, 
  Award, 
  Users, 
  Gift, 
  Clock,
  Zap,
  Share2
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};



// No partners yet - young company

// What we envision offering to future partners
const partnerBenefits = [
  {
    title: "Collaboration technique",
    description: "Nous aimerions collaborer avec des partenaires pour développer ensemble des solutions d'IA innovantes.",
    icon: Users
  },
  {
    title: "Échange de connaissances",
    description: "Partager nos recherches et apprendre de nos partenaires pour faire progresser l'IA ensemble.",
    icon: Globe
  },
  {
    title: "Co-innovation",
    description: "Travailler ensemble sur des projets innovants qui pourraient bénéficier à tous.",
    icon: Award
  },
  {
    title: "Croissance mutuelle",
    description: "Développer des partenariats qui favorisent la croissance et l'apprentissage mutuel.",
    icon: Share2
  }
];

const PartnersPage = () => {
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
                  <Share2 className="w-4 h-4 mr-2" />
                  Ensemble vers l'avenir
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                  Partenaires
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Nous sommes une jeune entreprise qui cherche à développer des partenariats. Nous n'avons pas encore de partenaires établis.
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
              </motion.div>
            </div>
          </section>


          {/* Benefits section */}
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
                  <Gift className="w-4 h-4 mr-2" />
                  Avantages
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Vision du partenariat</h2>
                <p className="text-muted-foreground text-lg">
                  Voici ce que nous envisageons d'offrir à nos futurs partenaires lorsque nous développerons notre écosystème.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                {partnerBenefits.map((benefit, i) => {
                  const IconComponent = benefit.icon;
                  return (
                    <motion.div
                      key={i}
                      variants={fadeInUp}
                      initial="initial"
                      whileInView="animate"
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="group"
                    >
                      <div className="h-full p-6 rounded-xl bg-background/80 backdrop-blur-sm border hover:shadow-lg transition-all duration-300">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                        <p className="text-muted-foreground">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Partner application CTA */}
          <section className="py-24 bg-primary/5">
            <div className="container px-4 mx-auto">
              <div className="max-w-3xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Intéressé par un partenariat ?</h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    Nous sommes une jeune entreprise ouverte aux collaborations et partenariats. Contactez-nous pour discuter de vos idées.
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
                        À propos de Hakille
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

export default PartnersPage;
