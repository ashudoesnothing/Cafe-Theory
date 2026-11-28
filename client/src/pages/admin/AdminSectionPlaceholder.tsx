import { Link } from 'react-router-dom';
import { ArrowLeft, Wrench } from 'lucide-react';

export function AdminSectionPlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-8 sm:p-12 max-w-2xl space-y-4">
      <div className="w-12 h-12 rounded-xl bg-warm-cream border-2 border-espresso-brown flex items-center justify-center">
        <Wrench className="w-6 h-6 text-admin-caramel" />
      </div>
      <h2 className="font-display text-3xl font-bold text-espresso-brown">
        {title}
      </h2>
      <p className="text-sm text-espresso-brown/75 leading-relaxed">
        {description}
      </p>
      <Link
        to="/admin"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-espresso-brown text-warm-cream border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to Dashboard Overview
      </Link>
    </div>
  );
}
