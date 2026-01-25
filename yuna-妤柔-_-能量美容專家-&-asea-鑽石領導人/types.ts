
// Add React import to resolve "Cannot find namespace 'React'" error
import React from 'react';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface AchievementItem {
  year: string;
  text: string;
}

export interface NavLink {
  label: string;
  href: string;
}