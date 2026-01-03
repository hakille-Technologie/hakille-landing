import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function SecurityGuide() {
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
        <h1>Security Best Practices</h1>
        
        <h2>Authentication</h2>
        <p>
          Secure your AI Model Builder implementation with proper authentication:
        </p>
        <pre><code>{`// Generate a secure API key
const apiKey = await client.auth.createApiKey({
  name: 'production-key',
  expiresIn: '90d',
  permissions: ['model:read', 'model:train']
});

// Use environment variables for sensitive data
const client = new AIModelBuilder({
  apiKey: process.env.AI_MODEL_BUILDER_API_KEY,
  environment: process.env.NODE_ENV
});`}</code></pre>

        <h2>Data Protection</h2>
        <ul>
          <li>All data is encrypted at rest using AES-256</li>
          <li>Data in transit is protected with TLS 1.3</li>
          <li>Regular security audits and penetration testing</li>
          <li>GDPR and CCPA compliant data handling</li>
        </ul>

        <h2>Access Control</h2>
        <pre><code>{`// Set up role-based access control
await client.teams.setPermissions({
  userId: 'user123',
  permissions: {
    models: ['view', 'train'],
    datasets: ['view'],
    deployment: ['view']
  }
});

// Implement IP restrictions
await client.security.setIpRestrictions({
  allowedIps: ['192.168.1.0/24'],
  allowedRegions: ['US', 'EU']
});`}</code></pre>

        <h2>Model Security</h2>
        <ul>
          <li>Model versioning and audit trails</li>
          <li>Secure model deployment pipelines</li>
          <li>Regular vulnerability scanning</li>
          <li>Automated security testing</li>
        </ul>

        <h2>Compliance</h2>
        <p>Our platform adheres to major security standards:</p>
        <ul>
          <li>SOC 2 Type II certified</li>
          <li>HIPAA compliant</li>
          <li>GDPR compliant</li>
          <li>ISO 27001 certified</li>
        </ul>

        <h2>Monitoring and Alerts</h2>
        <pre><code>{`// Set up security alerts
await client.monitoring.createAlert({
  type: 'security',
  conditions: {
    event: 'unauthorized_access',
    threshold: 3,
    timeWindow: '5m'
  },
  notifications: {
    email: ['security@company.com'],
    slack: '#security-alerts'
  }
});`}</code></pre>

        <h2>Best Practices</h2>
        <ul>
          <li>Rotate API keys regularly</li>
          <li>Implement the principle of least privilege</li>
          <li>Enable two-factor authentication</li>
          <li>Regular security training for team members</li>
          <li>Keep dependencies up to date</li>
        </ul>

        <h2>Next Steps</h2>
        <ul>
          <li>Review our <Link to="/docs/advanced/compliance">Compliance Guide</Link></li>
          <li>Learn about <Link to="/docs/advanced/audit-logs">Audit Logs</Link></li>
          <li>Set up <Link to="/docs/advanced/monitoring">Security Monitoring</Link></li>
        </ul>
      </motion.div>
    </div>
  );
} 