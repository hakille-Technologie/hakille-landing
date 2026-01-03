import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { Badge } from '@/components/ui/badge';

const stats = [
  { id: 1, name: 'Modèles IA créés', value: '15', suffix: 'K+', icon: '🧠' },
  { id: 2, name: 'Datasets gérés', value: '25', suffix: 'K+', icon: '📊' },
  { id: 3, name: 'Utilisateurs actifs', value: '7', suffix: 'K+', icon: '👥' },
  { id: 4, name: 'Éléments étiquetés', value: '1.2', suffix: 'B+', icon: '🏷️' },
  { id: 5, name: 'Précision moyenne', value: '94.8', suffix: '%', icon: '🎯' },
  { id: 6, name: 'Efficacité améliorée', value: '68', suffix: '%', icon: '⚡' },
];

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.2,
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export function Stats() {
  return (
    <section className="py-24 sm:py-32 bg-muted/20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          <div className="text-center mb-14">
            <Badge className="mb-4 px-3 py-1" variant="outline">Statistiques</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              La plateforme de référence pour l'IA
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Notre plateforme est utilisée par des milliers de data scientists, chercheurs et entreprises
            </p>
          </div>
          
          <motion.dl 
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-8 text-center"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.id}
                variants={item}
                className="flex flex-col items-center bg-card rounded-xl shadow-sm border border-border p-6 hover:border-primary/30 transition-colors duration-300"
              >
                <span className="text-2xl mb-2" aria-hidden="true">{stat.icon}</span>
                <dt className="text-sm font-medium text-muted-foreground mb-1">
                  {stat.name}
                </dt>
                <dd className="text-3xl font-bold tracking-tight text-primary">
                  <CountUp
                    end={parseFloat(stat.value)}
                    duration={2.5}
                    decimals={stat.value.toString().includes('.') ? 1 : 0}
                    separator=" "
                    suffix={stat.suffix}
                  />
                </dd>
              </motion.div>
            ))}
          </motion.dl>
          
          <div className="mt-16 flex justify-center">
            <p className="text-center text-sm text-muted-foreground max-w-lg">
              Rejoignez les milliers d'organisations qui utilisent notre plateforme pour créer, gérer et déployer des datasets et modèles d'IA de haute qualité.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
