import React from 'react';
import { useApp } from '../../context/AppContext';
import { MessageSquare } from 'lucide-react';

export const WhatsAppFloatButton: React.FC = () => {
  const { settings } = useApp();

  const formattedNumber = settings.whatsapp.replace(/[^0-9]/g, '');
  const message = encodeURIComponent(
    `Hello Sea Millenium Trade (M) Sdn Bhd,\n\nI would like to inquire about FMCG wholesale product pricing and availability.\n\nThank you!`
  );

  return (
    <a
      href={`https://wa.me/${formattedNumber}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 left-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 group transition-all duration-300 hover:scale-105"
      title="Order via WhatsApp"
    >
      <MessageSquare className="w-6 h-6 fill-current" />
      <span className="hidden group-hover:inline text-xs font-bold pr-1">
        Order via WhatsApp
      </span>
    </a>
  );
};
