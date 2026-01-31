import React from 'react';

interface PanelCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export default function PanelCard({ title, icon, children }: PanelCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        {icon}
        {title}
      </h2>
      {children}
    </div>
  );
}
