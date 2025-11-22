import React from 'react';

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  imageUrl: string;
  category: string;
  content?: string; // Optional because list view might not have full content
}

export interface NavItem {
  label: string;
  href: string;
  subItems?: { label: string; href: string }[];
}

export interface StatItem {
  value: string;
  label: string;
  icon: React.ReactNode;
}

// Dynamic Content Types
export interface Slide {
  id: number;
  image: string;
  badge: string;
  title: string;
  description: string;
  buttonPrimary: string;
  linkPrimary: string; // Can be a URL, a route name, or empty if detail
  actionType: 'internal' | 'external' | 'detail'; // New field to determine click behavior
  content?: string; // HTML content for detail page
  buttonSecondary: string | null;
  linkSecondary: string | null;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  mapEmbedUrl?: string;
  socials: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
  }
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterMenu {
  title: string;
  links: FooterLink[];
}

export interface BoardMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  content?: string; // Full HTML profile/resume
  socials?: {
    twitter?: string;
    linkedin?: string;
    email?: string;
    facebook?: string;
    instagram?: string;
  }
}

export interface FeatureItem {
  id: string;
  iconName: string; // Store icon name as string (e.g., "Scale") for DB compatibility
  title: string;
  description: string;
  content: string; // Full HTML content for detail page
  gradient: string;
  shadow: string;
  textColor: string;
  image: string; // New image field for hero background
}

export interface LegislationDoc {
  id: number;
  title: string;
  category: 'Tüzük' | 'Kanun' | 'Yönetmelik' | 'Sözleşme' | 'Genelge' | 'Diğer';
  date: string;
  size: string;
  url: string; // Download link
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}