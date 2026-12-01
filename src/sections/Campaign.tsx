import { } from 'react';
import { cn } from '@/lib/utils';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';
import { campaignConfig } from '@/config';

export function Campaign() {
  if (!campaignConfig.statement && campaignConfig.priorities.length === 0) return null;

  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation({ threshold: 0.15 });
  const { containerRef: cardsRef, visibleItems } = useStaggerAnimation(
    campaignConfig.priorities.length || 3,
    150
  );

  return (
    <section id="campaign" className="w-full py-24 lg:py-32 bg-exvia-subtle">
      <div className="container-large px-6 lg:px-12">
        <div ref={sectionRef} className="max-w-3xl mx-auto text-center space-y-8">
          {/* Section Label */}
          {campaignConfig.label && (
            <div
              className={cn(
                'transition-all duration-800 ease-out-quart',
                sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              <span className="text-xs font-geist-mono uppercase tracking-widest text-exvia-black/50">
                {campaignConfig.label}
              </span>
            </div>
          )}

          {/* Heading */}
          {campaignConfig.heading && (
            <h2
              className={cn(
                'text-3xl lg:text-5xl font-semibold text-exvia-black tracking-tight transition-all duration-800 ease-out-quart',
                sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '100ms' }}
            >
              {campaignConfig.heading}
            </h2>
          )}

          {/* Statement */}
          {campaignConfig.statement && (
            <p
              className={cn(
                'text-lg lg:text-xl text-exvia-black/70 leading-relaxed transition-all duration-800 ease-out-quart',
                sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '200ms' }}
            >
              {campaignConfig.statement}
            </p>
          )}
        </div>

        {/* Priority Cards */}
        {campaignConfig.priorities.length > 0 && (
          <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-16 lg:mt-20">
            {campaignConfig.priorities.map((priority, index) => (
              <div
                key={index}
                className={cn(
                  'bg-white rounded-2xl p-8 lg:p-10 border border-exvia-border transition-all duration-700 ease-out-quart hover:shadow-lg hover:-translate-y-1',
                  visibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                )}
              >
                <span className="block text-sm font-geist-mono text-exvia-blue mb-4">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-semibold text-exvia-black mb-4 tracking-tight">
                  {priority.title}
                </h3>
                <p className="text-sm text-exvia-black/60 leading-relaxed">
                  {priority.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Closing Statement */}
        {campaignConfig.closing && (
          <div className="max-w-3xl mx-auto text-center mt-16 lg:mt-20">
            <p
              className={cn(
                'text-xl lg:text-2xl text-exvia-black font-medium leading-relaxed transition-all duration-800 ease-out-quart',
                sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '400ms' }}
            >
              “{campaignConfig.closing}”
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
