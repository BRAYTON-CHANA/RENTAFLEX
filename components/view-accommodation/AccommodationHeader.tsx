'use client';

import React from 'react';

interface AccommodationHeaderProps {
  title: string;
  city: string;
  country: string;
}

const AccommodationHeader: React.FC<AccommodationHeaderProps> = ({ title, city, country }) => {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold tracking-tight text-black">{title}</h1>
      <p className="text-lg text-black mt-2">{city}, {country}</p>
    </div>
  );
};

export default AccommodationHeader;
