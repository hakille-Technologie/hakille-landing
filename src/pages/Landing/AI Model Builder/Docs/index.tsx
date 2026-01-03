import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const guides = [
  {
    title: 'Getting Started',
    description: 'Learn the basics and start building your first AI model',
    href: '/docs/getting-started/quick-start',
    icon: '🚀'
  },
  {
    title: 'Core Concepts',
    description: 'Understand the fundamental concepts of AI Model Builder',
    href: '/docs/core-concepts/models',
    icon: '🧠'
  },
  {
    title: 'API Reference',
    description: 'Detailed documentation of our API endpoints',
    href: '/docs/advanced/api-reference',
    icon: '📚'
  },
  {
    title: 'Deployment',
    description: 'Learn how to deploy your models to production',
    href: '/docs/advanced/deployment',
    icon: '🚀'
  },
  {
    title: 'Custom Models',
    description: 'Create and train custom AI models',
    href: '/docs/advanced/custom-models',
    icon: '⚙️'
  },
  {
    title: 'Examples',
    description: 'Real-world examples and use cases',
    href: '/docs/examples',
    icon: '💡'
  }
];

export default function DocsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <motion.h1 
          className="text-4xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Documentation
        </motion.h1>
        <motion.p 
          className="text-lg text-muted-foreground mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Everything you need to build and deploy AI models with AI Model Builder
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          className="relative max-w-xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search documentation..." 
            className="w-full pl-10 py-6"
          />
        </motion.div>
      </div>

      {/* Guides Grid */}
      <motion.div 
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {guides.map((guide, index) => (
          <Link key={guide.href} to={guide.href}>
            <Card className="p-6 h-full hover:shadow-md transition-shadow">
              <div className="text-3xl mb-4">{guide.icon}</div>
              <h2 className="text-xl font-semibold mb-2">{guide.title}</h2>
              <p className="text-muted-foreground">{guide.description}</p>
            </Card>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}
