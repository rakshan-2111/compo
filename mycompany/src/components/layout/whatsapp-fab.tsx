import { siteConfig } from '@/data/site';

export function WhatsAppFab() {
  const message = encodeURIComponent(
    'Hello Gravitax Innovations, I would like to discuss a software or web project.'
  );
  const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Gravitax Innovations on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-[38px] items-center gap-2 border border-ink/25 bg-paper/95 px-4 text-[11px] font-normal uppercase tracking-[0.2em] text-ink backdrop-blur-sm transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
    >
      <span>WhatsApp</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}
