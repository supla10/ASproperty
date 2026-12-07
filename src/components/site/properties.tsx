"use client";

import { Heart, Bed, Bath, Square, MapPin, Star, ChevronRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const propertyData = [
  {
    id: 1,
    title: "Luxury 3 BHK Apartment in Prime Location",
    location: "Whitefield, Bangalore",
    price: "₹85 Lacs",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
    bhk: 3,
    bathrooms: 2,
    area: "1450 sq.ft",
    type: "Apartment",
    featured: true,
    readyToMove: true,
  },
  {
    id: 2,
    title: "Modern 2 BHK Independent House",
    location: "Electronic City, Bangalore",
    price: "₹65 Lacs",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    bhk: 2,
    bathrooms: 2,
    area: "1200 sq.ft",
    type: "House",
    featured: false,
    readyToMove: false,
  },
  {
    id: 3,
    title: "Spacious 4 BHK Villa with Garden",
    location: "Sarjapur Road, Bangalore",
    price: "₹1.2 Cr",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    bhk: 4,
    bathrooms: 3,
    area: "2500 sq.ft",
    type: "Villa",
    featured: true,
    readyToMove: true,
  },
  {
    id: 4,
    title: "Elegant 3 BHK with Premium Amenities",
    location: "Indiranagar, Bangalore",
    price: "₹95 Lacs",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    bhk: 3,
    bathrooms: 2,
    area: "1600 sq.ft",
    type: "Apartment",
    featured: false,
    readyToMove: true,
  },
  {
    id: 5,
    title: "2 BHK Apartment in Tech Hub",
    location: "Koramangala, Bangalore",
    price: "₹72 Lacs",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    bhk: 2,
    bathrooms: 2,
    area: "1150 sq.ft",
    type: "Apartment",
    featured: false,
    readyToMove: false,
  },
  {
    id: 6,
    title: "Penthouse with Skyline Views",
    location: "MG Road, Bangalore",
    price: "₹2.5 Cr",
    image: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=800",
    bhk: 4,
    bathrooms: 4,
    area: "3200 sq.ft",
    type: "Penthouse",
    featured: true,
    readyToMove: true,
  },
];

const collections = [
  { title: "Owner Properties", count: "15,234+", image: "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=600", color: "from-blue-600 to-blue-800" },
  { title: "Ready to Move", count: "8,452+", image: "https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=600", color: "from-green-600 to-green-800" },
  { title: "New Projects", count: "2,156+", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600", color: "from-orange-600 to-orange-800" },
  { title: "Budget Homes", count: "9,876+", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600", color: "from-purple-600 to-purple-800" },
];

export function Properties() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Collections Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">We&apos;ve got properties for everyone</h2>
            <Button variant="link" className="text-blue-600">
              Explore All <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {collections.map((collection, index) => (
              <div
                key={index}
                className="relative h-56 rounded-xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${collection.color} opacity-80`} />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <div className="text-2xl font-bold mb-1">{collection.count}</div>
                  <div className="text-lg font-semibold">{collection.title}</div>
                  <Button variant="ghost" size="sm" className="text-white hover:text-white hover:bg-white/20 w-fit mt-2 px-2">
                    Explore <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Properties */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Properties</h2>
              <p className="text-gray-600">Handpicked properties for you</p>
            </div>
            <Button variant="outline">
              View All Properties
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {propertyData.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <button className="absolute top-3 right-3 bg-white rounded-full p-2 hover:bg-red-50 transition-colors">
                    <Heart className="h-5 w-5 text-gray-600 hover:text-red-500" />
                  </button>
                  {property.featured && (
                    <Badge className="absolute top-3 left-3 bg-blue-600">
                      <Star className="h-3 w-3 mr-1" fill="white" />
                      Featured
                    </Badge>
                  )}
                  {property.readyToMove && (
                    <Badge className="absolute bottom-3 left-3 bg-green-600">
                      Ready to Move
                    </Badge>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-lg line-clamp-2 flex-1">
                      {property.title}
                    </h3>
                  </div>

                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                    <span className="line-clamp-1">{property.location}</span>
                  </div>

                  {/* Property Details */}
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4 pb-4 border-b">
                    <div className="flex items-center gap-1">
                      <Bed className="h-4 w-4" />
                      <span>{property.bhk} BHK</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      <span>{property.bathrooms} Bath</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Square className="h-4 w-4" />
                      <span>{property.area}</span>
                    </div>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">
                        {property.price}
                      </div>
                      <div className="text-xs text-gray-500">{property.type}</div>
                    </div>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Property Stats Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">25,000+</div>
              <div className="text-blue-100">Properties Listed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15,000+</div>
              <div className="text-blue-100">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Verified Agents</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Cities Covered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
