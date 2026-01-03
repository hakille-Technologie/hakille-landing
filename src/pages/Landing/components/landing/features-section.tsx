import { motion } from "framer-motion"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card } from "@/components/ui/card"
import { Brain, Cpu, Rocket, Sliders } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Smart Model Selection",
    description: "Our AI automatically selects the best model architecture for your specific use case."
  },
  {
    icon: Sliders,
    title: "Easy Fine-tuning",
    description: "Fine-tune pre-trained models with your custom data through an intuitive interface."
  },
  {
    icon: Cpu,
    title: "Optimized Training",
    description: "Advanced training pipelines with automatic hyperparameter optimization."
  },
  {
    icon: Rocket,
    title: "One-Click Deployment",
    description: "Deploy your models to production with a single click. We handle the infrastructure."
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
}

export function FeaturesSection() {
  return (
    <ScrollArea className="min-h-screen w-full bg-gradient-to-br from-background to-background/95">
      <div className="container mx-auto px-4 py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="space-y-16"
        >
          <motion.div className="text-center space-y-4" variants={itemVariants}>
            <h2 className="text-4xl font-bold">Powerful Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to build production-ready AI models
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="p-6 h-full backdrop-blur-sm bg-background/50 hover:bg-background/80 transition-colors border-primary/20">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </ScrollArea>
  )
}
