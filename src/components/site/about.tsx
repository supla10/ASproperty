import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">About Dream Properties</h2>
            <p className="text-gray-600 mb-6">
              Dream Properties is India&apos;s leading real estate platform, connecting millions of buyers, sellers, and renters with their perfect property match. With over a decade of experience, we&apos;ve revolutionized how people search for and find their dream homes.
            </p>
            
            <div className="space-y-3 mb-6">
              {[
                "Verified property listings from trusted sources",
                "Zero brokerage on owner properties",
                "Expert guidance at every step",
                "Transparent pricing and documentation",
                "Pan-India presence in 50+ cities"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Learn More About Us
            </Button>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600"
                alt="Modern property"
                className="rounded-lg shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600"
                alt="Property interior"
                className="rounded-lg shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
