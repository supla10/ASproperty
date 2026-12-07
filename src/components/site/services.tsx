import { Home, Key, FileText, Calculator, Building, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Home,
    title: "Property Buying",
    description: "Find your dream home from thousands of verified listings across India"
  },
  {
    icon: Key,
    title: "Property Selling",
    description: "List your property for free and connect with genuine buyers"
  },
  {
    icon: FileText,
    title: "Legal Assistance",
    description: "Get expert legal support for property documentation and verification"
  },
  {
    icon: Calculator,
    title: "Home Loans",
    description: "Compare and get the best home loan rates from top banks"
  },
  {
    icon: Building,
    title: "Property Management",
    description: "Professional property management services for landlords"
  },
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    description: "Expert guidance on property investment opportunities"
  },
];

export function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive real estate solutions to make your property journey hassle-free
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
