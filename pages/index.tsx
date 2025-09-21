import React, { useState } from 'react';
import Card from '@/components/common/Card';
import Pill from '@/components/common/Pill';
import { PROPERTYLISTINGSAMPLE, HERO_BACKGROUND } from '@/constants';
import { PropertyProps } from '@/interfaces';

const filters = ["Top Villa", "Self Checkin", "Pet Friendly", "Free Parking"];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filteredProperties = activeFilter
    ? PROPERTYLISTINGSAMPLE.filter(property => property.category.includes(activeFilter))
    : PROPERTYLISTINGSAMPLE;

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-96 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${HERO_BACKGROUND})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Find your favorite place here!</h1>
          <p className="text-xl">The best prices for over 2 million properties worldwide.</p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {filters.map(filter => (
              <Pill
                key={filter}
                label={filter}
                active={activeFilter === filter}
                onClick={() => setActiveFilter(activeFilter === filter ? null : filter)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Listing Section */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.map((property: PropertyProps, index: number) => (
              <Card
                key={index}
                title={property.name}
                image={property.image}
                price={`$${property.price}`}
                location={`${property.address.city}, ${property.address.country}`}
                rating={property.rating}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
