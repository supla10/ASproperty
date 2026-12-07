import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Property Buyer",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    text: "Found my dream apartment in just 2 weeks! The process was smooth and the team was very supportive throughout."
  },
  {
    name: "Priya Sharma",
    role: "Property Owner",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text: "Listed my property for free and got genuine buyer leads within days. Highly recommended!"
  },
  {
    name: "Amit Patel",
    role: "First Time Buyer",
    image: "https://i.pravatar.cc/150?img=33",
    rating: 5,
    text: "The home loan assistance was excellent. Got the best rates and the documentation was hassle-free."
  }
];

export function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">What Our Customers Say</h2>
          <p className="text-gray-600">Don&apos;t just take our word for it</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 italic">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={testimonial.image} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
