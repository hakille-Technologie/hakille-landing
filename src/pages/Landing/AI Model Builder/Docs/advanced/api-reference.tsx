import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';

export default function ApiReference() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <div className="mb-8">
        <Link to="/docs" className="inline-flex items-center text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Documentation
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>API Reference</h1>
        
        <Tabs defaultValue="rest" className="w-full">
          <TabsList>
            <TabsTrigger value="rest">REST API</TabsTrigger>
            <TabsTrigger value="python">Python SDK</TabsTrigger>
            <TabsTrigger value="javascript">JavaScript SDK</TabsTrigger>
          </TabsList>

          <TabsContent value="rest">
            <Card className="p-6">
              <h2>REST API Endpoints</h2>
              
              <h3>Authentication</h3>
              <pre><code>{`curl -X POST https://api.aimodelbuilder.com/v1/auth/token \\
  -H "Content-Type: application/json" \\
  -d '{
    "apiKey": "your-api-key"
  }'`}</code></pre>

              <h3>Models</h3>
              <pre><code>{`# List models
GET /v1/models

# Create model
POST /v1/models
{
  "name": "my-model",
  "type": "classification",
  "architecture": "resnet50"
}

# Get model details
GET /v1/models/{model_id}

# Delete model
DELETE /v1/models/{model_id}`}</code></pre>

              <h3>Training</h3>
              <pre><code>{`# Start training
POST /v1/models/{model_id}/train
{
  "dataset_id": "dataset_123",
  "epochs": 10,
  "batch_size": 32
}

# Get training status
GET /v1/models/{model_id}/train/status`}</code></pre>
            </Card>
          </TabsContent>

          <TabsContent value="python">
            <Card className="p-6">
              <h2>Python SDK</h2>
              
              <h3>Installation</h3>
              <pre><code>{`pip install aimodelbuilder`}</code></pre>

              <h3>Basic Usage</h3>
              <pre><code>{`from aimodelbuilder import Client

client = Client("your-api-key")

# Create and train a model
model = client.models.create(
    name="my-model",
    type="classification",
    architecture="resnet50"
)

model.train(
    dataset_id="dataset_123",
    epochs=10,
    batch_size=32
)`}</code></pre>
            </Card>
          </TabsContent>

          <TabsContent value="javascript">
            <Card className="p-6">
              <h2>JavaScript SDK</h2>
              
              <h3>Installation</h3>
              <pre><code>{`npm install @aimodelbuilder/sdk`}</code></pre>

              <h3>Basic Usage</h3>
              <pre><code>{`import { AIModelBuilder } from '@aimodelbuilder/sdk';

const client = new AIModelBuilder('your-api-key');

// Create and train a model
const model = await client.models.create({
  name: 'my-model',
  type: 'classification',
  architecture: 'resnet50'
});

await model.train({
  datasetId: 'dataset_123',
  epochs: 10,
  batchSize: 32
});`}</code></pre>
            </Card>
          </TabsContent>
        </Tabs>

        <h2 className="mt-8">Rate Limits</h2>
        <ul>
          <li>Free tier: 1000 requests/day</li>
          <li>Pro tier: 10000 requests/day</li>
          <li>Enterprise tier: Custom limits</li>
        </ul>

        <h2>Error Handling</h2>
        <pre><code>{`{
  "error": {
    "code": "invalid_request",
    "message": "Invalid model configuration",
    "details": {
      "field": "architecture",
      "reason": "unsupported_value"
    }
  }
}`}</code></pre>

        <h2>Next Steps</h2>
        <ul>
          <li>View <Link to="/docs/advanced/examples">API Examples</Link></li>
          <li>Learn about <Link to="/docs/advanced/webhooks">Webhooks</Link></li>
          <li>See <Link to="/docs/advanced/authentication">Authentication Guide</Link></li>
        </ul>
      </motion.div>
    </div>
  );
} 