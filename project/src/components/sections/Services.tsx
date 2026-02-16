import { useEffect, useState } from 'react';
import { Section } from '../Section';
import { supabase, Service as ServiceType } from '../../lib/supabase';
import { Home, Building, Trees, FileText, Ruler, PenTool, LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  home: Home,
  building: Building,
  trees: Trees,
  fileText: FileText,
  ruler: Ruler,
  penTool: PenTool
};

const gradientColors = [
  'from-blue-500 to-cyan-500',
  'from-purple-500 to-pink-500',
  'from-amber-500 to-orange-500',
  'from-green-500 to-emerald-500',
  'from-red-500 to-rose-500',
  'from-indigo-500 to-purple-500'
];

export function Services() {
  const [services, setServices] = useState<ServiceType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('order_index');

      if (!error && data) {
        setServices(data);
      }
      setLoading(false);
    }

    fetchServices();
  }, []);

  if (loading) {
    return (
      <Section id="services" background="white" padding="xl">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-stone-900 border-r-transparent"></div>
        </div>
      </Section>
    );
  }

  return (
    <Section id="services" background="white" padding="xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => {
          const Icon = iconMap[service.icon] || Building;
          const gradientColor = gradientColors[index % gradientColors.length];
          return (
            <div
              key={service.id}
              className="bg-stone-50 p-8 rounded-xl hover:bg-white hover:shadow-luxury transition-all duration-300 group border border-stone-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${gradientColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <Icon className="text-white" size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mb-4">
                {service.title}
              </h3>
              <p className="text-stone-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              {service.features && service.features.length > 0 && (
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-stone-600 flex items-start">
                      <span className="text-stone-900 mr-3 font-bold">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
