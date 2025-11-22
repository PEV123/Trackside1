import React from 'react';

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  profit: string;
  quote: string;
  image: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export interface FaqItem {
  question: string;
  answer: string;
}