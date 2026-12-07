"use client";

import { useState } from "react";
import { Search, MapPin, Building2, Home, Warehouse, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const popularLocations = [
  "Mumbai", "Delhi NCR", "Bengaluru", "Hyderabad", "Pune", "Chennai", "Kolkata", "Ahmedabad"
];

const propertyTypes = [
  { value: "residential-apartment", label: "Residential Apartment", icon: Building2 },
  { value: "independent-house", label: "Independent House/Villa", icon: Home },
  { value: "residential-land", label: "Residential Land", icon: Warehouse },
  { value: "commercial-office", label: "Commercial Office", icon: TrendingUp },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState("buy");
  
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Find Your Dream Property
            </h1>
            <p className="text-lg text-white/90">
              Search from thousands of properties across India
            </p>
          </div>

          {/* Search Card */}
          <div className="bg-white rounded-xl shadow-2xl p-6">
            {/* Tabs */}
            <Tabs defaultValue="buy" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-6">
                <TabsTrigger value="buy" className="text-base font-semibold">Buy</TabsTrigger>
                <TabsTrigger value="rent" className="text-base font-semibold">Rent</TabsTrigger>
                <TabsTrigger value="sell" className="text-base font-semibold">Sell</TabsTrigger>
              </TabsList>

              <TabsContent value="buy" className="space-y-6">
                <SearchForm type="buy" />
              </TabsContent>
              
              <TabsContent value="rent" className="space-y-6">
                <SearchForm type="rent" />
              </TabsContent>
              
              <TabsContent value="sell" className="space-y-6">
                <div className="text-center py-8">
                  <h3 className="text-2xl font-bold mb-3">Post Your Property for FREE</h3>
                  <p className="text-gray-600 mb-6">List your property and get genuine leads</p>
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Post Property Free
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            {/* Property Type Quick Links */}
            <div className="mt-6 pt-6 border-t">
              <p className="text-sm font-semibold text-gray-700 mb-3">Popular Property Types:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {propertyTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.value}
                      className="flex items-center gap-2 p-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
                    >
                      <Icon className="h-5 w-5 text-blue-600 flex-shrink-0" />
                      <span className="text-sm font-medium text-gray-700">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Popular Locations */}
          <div className="mt-6 text-center">
            <p className="text-white/90 mb-3 font-medium">Popular Locations:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {popularLocations.map((location) => (
                <button
                  key={location}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-medium backdrop-blur-sm transition-all"
                >
                  {location}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SearchForm({ type }: { type: string }) {
  return (
    <div className="space-y-4">
      {/* Main Search Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* Location Input - Larger */}
        <div className="md:col-span-5">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Enter City, Locality, Project"
              className="pl-10 h-12 text-base"
            />
          </div>
        </div>

        {/* Property Type */}
        <div className="md:col-span-3">
          <Select defaultValue="all">
            <SelectTrigger className="h-12 text-base">
              <SelectValue placeholder="Property Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Properties</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="house">Independent House</SelectItem>
              <SelectItem value="villa">Villa</SelectItem>
              <SelectItem value="plot">Plot/Land</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Budget Range */}
        <div className="md:col-span-3">
          <Select defaultValue="any">
            <SelectTrigger className="h-12 text-base">
              <SelectValue placeholder="Budget" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any Budget</SelectItem>
              <SelectItem value="0-25">Under ₹25 Lac</SelectItem>
              <SelectItem value="25-50">₹25 Lac - ₹50 Lac</SelectItem>
              <SelectItem value="50-75">₹50 Lac - ₹75 Lac</SelectItem>
              <SelectItem value="75-100">₹75 Lac - ₹1 Cr</SelectItem>
              <SelectItem value="100+">Above ₹1 Cr</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Search Button */}
        <div className="md:col-span-1">
          <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700">
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Additional Filters */}
      <div className="flex flex-wrap gap-3">
        <Select defaultValue="any-bhk">
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any-bhk">Any BHK</SelectItem>
            <SelectItem value="1">1 BHK</SelectItem>
            <SelectItem value="2">2 BHK</SelectItem>
            <SelectItem value="3">3 BHK</SelectItem>
            <SelectItem value="4">4 BHK</SelectItem>
            <SelectItem value="5">5+ BHK</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="any-furnish">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any-furnish">Any Furnishing</SelectItem>
            <SelectItem value="furnished">Furnished</SelectItem>
            <SelectItem value="semi">Semi-Furnished</SelectItem>
            <SelectItem value="unfurnished">Unfurnished</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="any-status">
          <SelectTrigger className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any-status">Construction Status</SelectItem>
            <SelectItem value="ready">Ready to Move</SelectItem>
            <SelectItem value="under">Under Construction</SelectItem>
            <SelectItem value="new">New Launch</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="any-posted">
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any-posted">Posted By</SelectItem>
            <SelectItem value="owner">Owner</SelectItem>
            <SelectItem value="dealer">Dealer</SelectItem>
            <SelectItem value="builder">Builder</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" className="ml-auto">
          More Filters
        </Button>
      </div>
    </div>
  );
}
