import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  ArrowRight,
  Mail,
  MapPin
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const ContactPage = () => {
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
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                  Contactez-nous
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Nous sommes une jeune entreprise. N'hésitez pas à nous contacter pour toute question ou proposition.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Contact form section */}
          <section className="py-16 bg-muted/5">
            <div className="container px-4 mx-auto">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="order-2 md:order-1"
                >
                  <div className="bg-background/80 backdrop-blur-sm border rounded-xl p-8 shadow-md">
                    <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
                    <form className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-medium">
                            Nom complet
                          </label>
                          <Input 
                            id="name" 
                            placeholder="Votre nom" 
                            className="w-full" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-medium">
                            Email
                          </label>
                          <Input 
                            id="email" 
                            type="email" 
                            placeholder="votre@email.com" 
                            className="w-full" 
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-medium">
                          Sujet
                        </label>
                        <Input 
                          id="subject" 
                          placeholder="Comment pouvons-nous vous aider ?" 
                          className="w-full" 
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium">
                          Message
                        </label>
                        <Textarea 
                          id="message" 
                          placeholder="Détaillez votre demande ici..." 
                          className="w-full min-h-[150px]" 
                        />
                      </div>
                      
                      <Button type="submit" className="w-full">
                        Envoyer le message
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="order-1 md:order-2"
                >
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Nos coordonnées</h2>
                    <motion.div 
                      variants={stagger}
                      initial="initial"
                      whileInView="animate"
                      viewport={{ once: true }}
                      className="space-y-8"
                    >
                      <motion.div 
                        variants={fadeIn}
                        className="flex items-start gap-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Mail className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-medium mb-1">Email</h3>
                          <p className="text-muted-foreground mb-1">Contactez-nous :</p>
                          <a href="mailto:contact@hakille.com" className="text-primary hover:underline">
                            contact@hakille.com
                          </a>
                        </div>
                      </motion.div>

                      <motion.div
                        variants={fadeIn}
                        className="flex items-start gap-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                          <MapPin className="w-5 h-5 text-amber-500" />
                        </div>
                        <div>
                          <h3 className="text-lg font-medium mb-1">Localisation</h3>
                          <p className="text-muted-foreground">
                            Paris, France
                          </p>
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>


        </main>
    </div>
  );
};

export default ContactPage;
