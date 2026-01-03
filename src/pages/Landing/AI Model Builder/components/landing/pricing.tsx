import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for exploring and learning",
    features: [
      "1 AI model",
      "Basic training capabilities",
      "Community support",
      "5GB storage",
      "Basic analytics"
    ]
  },
  {
    name: "Standard",
    price: "€30",
    period: "per month",
    description: "For individual developers",
    features: [
      "5 AI models",
      "Advanced training options",
      "Email support",
      "25GB storage",
      "Standard analytics",
      "API access",
      "Model versioning"
    ]
  },
  {
    name: "Pro",
    price: "€90",
    period: "per month",
    description: "For professionals and freelancers",
    features: [
      "Unlimited AI models",
      "Advanced training options",
      "Priority support",
      "100GB storage",
      "Advanced analytics",
      "Custom deployment options",
      "Premium API access",
      "Model optimization tools"
    ],
    popular: true
  },
  {
    name: "Team",
    price: "€70",
    period: "per user/month",
    description: "For teams and organizations",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "User management",
      "Shared workspaces",
      "Team analytics",
      "Training workshops",
      "Custom integrations",
      "Dedicated support"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations",
    features: [
      "Everything in Team",
      "Unlimited everything",
      "24/7 dedicated support",
      "Custom infrastructure",
      "SLA guarantee",
      "Advanced security",
      "On-premise deployment",
      "Custom training"
    ]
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

const cardVariants = {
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

function Pricing() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={cardVariants}
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60"
          >
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p 
            variants={cardVariants}
            className="mt-4 text-lg text-muted-foreground"
          >
            Choose the perfect plan for your needs
          </motion.p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 max-w-[1400px] mx-auto"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="relative"
            >
              <Card className={`p-6 h-full backdrop-blur-sm transition-all duration-300 ${
                plan.popular 
                  ? "bg-primary/10 border-primary shadow-lg" 
                  : "bg-background/50 hover:bg-background/80 border-primary/10"
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-3">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    {plan.period && (
                      <span className="text-muted-foreground text-sm">{plan.period}</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-6 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? "bg-primary hover:bg-primary/90" 
                        : "bg-primary/10 hover:bg-primary/20"
                    }`}
                  >
                    Get Started
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export { Pricing as PricingSection };
