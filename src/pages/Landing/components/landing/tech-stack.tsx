import { motion } from "framer-motion"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card } from "@/components/ui/card"

const technologies = [
  {
    name: "TensorFlow",
    icon: "/icons/tensorflow.svg",
    description: "Deep Learning & Neural Networks"
  },
  {
    name: "PyTorch",
    icon: "/icons/pytorch.svg",
    description: "Advanced AI Research & Development"
  },
  {
    name: "Scikit-learn",
    icon: "/icons/scikit.svg",
    description: "Machine Learning Algorithms"
  },
  {
    name: "CUDA",
    icon: "/icons/cuda.svg",
    description: "GPU Acceleration"
  },
  {
    name: "Docker",
    icon: "/icons/docker.svg",
    description: "Containerized Deployment"
  },
  {
    name: "Kubernetes",
    icon: "/icons/kubernetes.svg",
    description: "Scalable Infrastructure"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
}

export function TechStack() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-background/80" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60"
            variants={itemVariants}
          >
            Powered by Cutting-Edge Technology
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-muted-foreground"
            variants={itemVariants}
          >
            Built on industry-leading frameworks and tools
          </motion.p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="relative group"
            >
              <Card className="p-6 h-full backdrop-blur-sm bg-background/50 hover:bg-background/80 transition-all duration-300 border-primary/10">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 p-2 group-hover:bg-primary/20 transition-colors">
                    <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{tech.name}</h3>
                    <p className="text-muted-foreground">{tech.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
