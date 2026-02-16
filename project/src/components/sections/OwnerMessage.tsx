import { useEffect, useState } from 'react';
import { Section } from '../Section';
import { supabase, TeamMember } from '../../lib/supabase';

export function OwnerMessage() {
  const [principal, setPrincipal] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPrincipal() {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .eq('is_principal', true)
        .maybeSingle();

      if (!error && data) {
        setPrincipal(data);
      }
      setLoading(false);
    }

    fetchPrincipal();
  }, []);

  if (loading) {
    return (
      <Section background="beige" padding="xl">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-stone-900 border-r-transparent"></div>
        </div>
      </Section>
    );
  }

  if (!principal) {
    return null;
  }

  return (
    <Section background="beige" padding="xl">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2">
            <img
              src={principal.image_url}
              alt={principal.name}
              className="w-full h-auto shadow-2xl"
            />
          </div>
          <div className="lg:col-span-3">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4">
              A Message from Our Principal Architect
            </h2>
            <div className="text-lg text-stone-600 leading-relaxed space-y-4 mb-6">
              {principal.bio.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="border-t border-stone-300 pt-6">
              <div className="font-serif text-2xl font-bold text-stone-900">
                {principal.name}
              </div>
              <div className="text-stone-600 mt-1">
                {principal.title}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
