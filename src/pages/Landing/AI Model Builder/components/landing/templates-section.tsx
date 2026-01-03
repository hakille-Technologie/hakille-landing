import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, Search, Filter, ArrowRight } from 'lucide-react';

const templates = [
  {
    id: 1,
    name: "Image Classification",
    description: "Pre-configured model for image classification tasks",
    category: "Computer Vision",
    difficulty: "Beginner",
    estimatedTime: "30 min",
    popularity: 4.8
  },
  {
    id: 2,
    name: "Text Generation",
    description: "Generate human-like text with transformers",
    category: "NLP",
    difficulty: "Intermediate",
    estimatedTime: "45 min",
    popularity: 4.9
  },
  {
    id: 3,
    name: "Time Series Forecasting",
    description: "Predict future values based on historical data",
    category: "Time Series",
    difficulty: "Advanced",
    estimatedTime: "60 min",
    popularity: 4.7
  }
];

const categories = [
  "All",
  "Computer Vision",
  "NLP",
  "Time Series",
  "Reinforcement Learning",
  "GANs"
];

export function TemplatesSection() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">AI Model Templates</h2>
            <p className="text-muted-foreground text-lg">
              Jump-start your AI development with our pre-built templates
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 items-center max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search templates..."
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Categories */}
          <Tabs defaultValue="All" className="w-full">
            <TabsList className="w-full justify-start overflow-auto">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="All" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template) => (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className="p-6 h-full flex flex-col">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Brain className="h-6 w-6 text-primary" />
                        </div>
                        <div className="text-sm text-muted-foreground">
                          ⭐ {template.popularity}
                        </div>
                      </div>

                      <h3 className="text-xl font-semibold mb-2">{template.name}</h3>
                      <p className="text-muted-foreground mb-4 flex-grow">
                        {template.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-2 py-1 rounded-full bg-primary/10 text-xs">
                          {template.category}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-primary/10 text-xs">
                          {template.difficulty}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-primary/10 text-xs">
                          {template.estimatedTime}
                        </span>
                      </div>

                      <Button className="w-full gap-2">
                        Use Template
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
