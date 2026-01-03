import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Code, Play, Database, Rocket } from "lucide-react"

const steps = [
  {
    id: "data",
    icon: Database,
    title: "1. Data Preparation",
    description: "Upload and preprocess your data",
    code: `
# Load and preprocess data
import pandas as pd
from sklearn.preprocessing import StandardScaler

data = pd.read_csv("your_data.csv")
scaler = StandardScaler()
X = scaler.fit_transform(data)
    `
  },
  {
    id: "model",
    icon: Brain,
    title: "2. Model Selection",
    description: "Choose and configure your AI model",
    code: `
# Define your model
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense

model = Sequential([
    Dense(128, activation='relu'),
    Dense(64, activation='relu'),
    Dense(1, activation='sigmoid')
])
    `
  },
  {
    id: "train",
    icon: Play,
    title: "3. Training",
    description: "Train and optimize your model",
    code: `
# Train the model
history = model.fit(
    X_train, y_train,
    epochs=100,
    validation_split=0.2,
    callbacks=[
        EarlyStopping(patience=10)
    ]
)
    `
  },
  {
    id: "deploy",
    icon: Rocket,
    title: "4. Deployment",
    description: "Deploy your model to production",
    code: `
# Deploy model
import tensorflow as tf

model.save("model.h5")
converter = tf.lite.TFLiteConverter.from_keras_model(model)
tflite_model = converter.convert()
    `
  }
]

export function InteractiveDemo() {
  const [activeStep, setActiveStep] = useState("data")
  const [isAnimating, setIsAnimating] = useState(false)

  const handleStepChange = (step: string) => {
    setIsAnimating(true)
    setActiveStep(step)
    setTimeout(() => setIsAnimating(false), 500)
  }

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
            See It in Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Experience how easy it is to build AI models with our platform
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <Tabs value={activeStep} onValueChange={handleStepChange}>
            <TabsList className="grid grid-cols-2 lg:grid-cols-4 mb-8">
              {steps.map((step) => (
                <TabsTrigger
                  key={step.id}
                  value={step.id}
                  className="data-[state=active]:bg-primary/20"
                >
                  <step.icon className="w-5 h-5 mr-2" />
                  <span className="hidden md:inline">{step.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="relative">
              <AnimatePresence mode="wait">
                {steps.map((step) => (
                  step.id === activeStep && (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="p-6 backdrop-blur-sm bg-background/50 border-primary/10">
                        <div className="grid md:grid-cols-2 gap-8">
                          <div>
                            <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                              <step.icon className="w-6 h-6 text-primary" />
                              {step.title}
                            </h3>
                            <p className="text-muted-foreground mb-6">
                              {step.description}
                            </p>
                            <Button className="bg-primary/10 hover:bg-primary/20">
                              Learn More
                            </Button>
                          </div>
                          
                          <ScrollArea className="h-[300px] rounded-md border bg-muted p-4">
                            <pre className="font-mono text-sm">
                              <code>{step.code}</code>
                            </pre>
                          </ScrollArea>
                        </div>
                      </Card>
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
