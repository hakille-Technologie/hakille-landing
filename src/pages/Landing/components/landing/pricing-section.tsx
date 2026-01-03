import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useAuthStore } from "@/store/authStore";
import { SUBSCRIPTION_PRICES } from "@/services/Subscription/stripeService";
import { useToast } from "@/components/ui/use-toast";
import SubscriptionButton from "@/components/Subscription/SubscriptionButton";

const pricingPlans = [
  {
    name: "Free",
    price: "0",
    priceId: SUBSCRIPTION_PRICES.FREE,
    description: "Perfect for trying out our platform",
    features: [
      "1 AI Model",
      "1,000 API calls/month",
      "Basic analytics",
      "Community support",
      "Basic documentation",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "50",
    priceId: SUBSCRIPTION_PRICES.PRO,
    description: "For professionals and small teams",
    features: [
      "10 AI Models",
      "50,000 API calls/month",
      "Advanced analytics",
      "Priority support",
      "Full documentation",
      "Team collaboration",
      "Custom model training",
    ],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    priceId: SUBSCRIPTION_PRICES.ENTERPRISE,
    description: "For large organizations with custom needs",
    features: [
      "Unlimited AI Models",
      "Custom API limits",
      "Enterprise analytics",
      "24/7 Premium support",
      "Custom documentation",
      "Advanced team management",
      "Custom model architecture",
      "SLA guarantees",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function PricingSection() {
  const { user } = useAuthStore();
  const { toast } = useToast();

  const handleEnterpriseClick = () => {
    window.location.href = "mailto:sales@aimodelbuilder.com?subject=Enterprise Plan Inquiry";
  };

  const handleSubscriptionClick = (plan: typeof pricingPlans[0]) => {
    if (!user) {
      window.location.href = "/signin?redirect=/pricing";
      return;
    }

    if (plan.name === "Enterprise") {
      handleEnterpriseClick();
      return;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8">
      {pricingPlans.map((plan) => (
        <Card
          key={plan.name}
          className={`p-6 flex flex-col ${
            plan.popular
              ? "border-primary shadow-lg scale-105"
              : "border-border"
          }`}
        >
          {plan.popular && (
            <div className="absolute top-0 right-0 -translate-y-1/2 px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
              Most Popular
            </div>
          )}
          <div className="mb-6">
            <h3 className="text-2xl font-bold">{plan.name}</h3>
            <div className="mt-2 flex items-baseline">
              {plan.price === "Custom" ? (
                <span className="text-4xl font-bold">Custom</span>
              ) : (
                <>
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="ml-2 text-muted-foreground">/month</span>
                </>
              )}
            </div>
            <p className="mt-2 text-muted-foreground">{plan.description}</p>
          </div>

          <ul className="space-y-3 mb-8 flex-grow">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-center">
                <Check className="h-4 w-4 text-primary mr-2" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {plan.name === "Enterprise" ? (
            <SubscriptionButton
              priceId={plan.priceId}
              variant="outline"
              className="w-full"
              onClick={handleEnterpriseClick}
            >
              {plan.cta}
            </SubscriptionButton>
          ) : (
            <SubscriptionButton
              priceId={plan.priceId}
              variant={plan.popular ? "default" : "outline"}
              className="w-full"
              onClick={() => handleSubscriptionClick(plan)}
            >
              {plan.cta}
            </SubscriptionButton>
          )}
        </Card>
      ))}
    </div>
  );
}
