import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const testimonials = [
  {
    content: "La gestion de nos datasets d'images médicales n'a jamais été aussi simple. L'étiquetage collaboratif et l'analyse de qualité nous ont permis d'améliorer considérablement la précision de nos modèles.",
    author: {
      name: 'Sarah Chen',
      role: 'Responsable IA',
      company: 'MedInnov',
      image: '/avatars/sarah.jpg',
    },
    domain: 'Images médicales',
    results: 'Précision +23%',
  },
  {
    content: "Nous avons réduit notre temps de développement de 60% grâce à cette plateforme. La possibilité de gérer à la fois nos datasets et nos modèles dans un même environnement a transformé notre workflow.",
    author: {
      name: 'Michel Rodriguez',
      role: 'Ingénieur ML',
      company: 'DataFlow',
      image: '/avatars/michael.jpg',
    },
    domain: 'NLP & Audio',
    results: 'Délai -60%',
  },
  {
    content: "L'intégration transparente entre la gestion des datasets et l'entraînement des modèles est exceptionnelle. Notre équipe est plus productive et nos modèles de vision par ordinateur atteignent des performances record.",
    author: {
      name: 'Emma Dubois',
      role: 'CTO',
      company: 'VisionTech',
      image: '/avatars/emma.jpg',
    },
    domain: 'Vision par ordinateur',
    results: 'ROI +42%',
  },
  {
    content: "Les outils d'analyse de qualité des datasets nous ont permis d'identifier et corriger des biais que nous n'aurions jamais détectés autrement. Indispensable pour des IA éthiques et performantes.",
    author: {
      name: 'Jean Moreau',
      role: 'Data Scientist',
      company: 'EthicAI',
      image: '/avatars/jean.jpg',
    },
    domain: 'Multimodal',
    results: 'Biais -78%',
  },
];

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-background/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge className="mb-4 px-3 py-1" variant="outline">Témoignages</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            Ce que disent nos utilisateurs
          </h2>
          <p className="text-lg text-muted-foreground">
            Découvrez comment nos utilisateurs transforment leur workflow de gestion de datasets et de modèles d'IA
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.author.name}
              variants={item}
              className="h-full"
            >
              <Card className="h-full overflow-hidden group border border-primary/10 hover:border-primary/30 transition-colors duration-300">
                <CardContent className="p-0">
                  <div className="p-6 pb-4">
                    <Badge variant="secondary" className="mb-4">
                      {testimonial.domain}
                    </Badge>
                    <p className="text-base leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    <div className="mt-4 text-sm font-medium text-primary">
                      {testimonial.results}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-x-4 border-t border-border p-6 pt-4 mt-auto bg-card/50">
                    <Avatar>
                      <AvatarImage src={testimonial.author.image} />
                      <AvatarFallback>
                        {testimonial.author.name
                          .split(' ')
                          .map(n => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{testimonial.author.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.author.role}, {testimonial.author.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
