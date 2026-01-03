import { motion } from 'framer-motion';
import { Brain, Cpu, Code2, Layers, LineChart, Shield, Zap, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const features = [
  {
    title: 'Smart Training',
    description: 'Advanced algorithms optimize your model\'s performance automatically',
    icon: Brain,
  },
  {
    title: 'Fast Deployment',
    description: 'Deploy your models to production in minutes, not days',
    icon: Zap,
  },
  {
    title: 'Real-time Analytics',
    description: 'Monitor and optimize your models with comprehensive analytics',
    icon: LineChart,
  },
  {
    title: 'Secure Infrastructure',
    description: 'Enterprise-grade security for your data and models',
    icon: Shield,
  },
  {
    title: 'Team Collaboration',
    description: 'Work together seamlessly with built-in collaboration tools',
    icon: Users,
  },
  {
    title: 'API Integration',
    description: 'Easy integration with your existing infrastructure',
    icon: Code2,
  },
  {
    title: 'Model Versioning',
    description: 'Track and manage different versions of your models',
    icon: Layers,
  },
  {
    title: 'GPU Acceleration',
    description: 'Leverage powerful GPU infrastructure for faster training',
    icon: Cpu,
  },
];

export default function FeaturesPage() {
  return (
      <div className="container mx-auto px-4 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h1 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/50">
            Powerful Features
          </h1>
          <p className="text-xl text-muted-foreground">
            Everything you need to build and deploy AI models with confidence
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          initial="hidden"
          animate="show"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow duration-200">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Get Started Now
          </Button>
        </div>
      </div>
  );
}
