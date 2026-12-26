import Image from "next/image";
import { Check } from "lucide-react";
import type { MagazineTemplate } from "@/lib/order-types";

interface TemplateCardProps {
  template: MagazineTemplate;
  selected?: boolean;
  onSelect?: (templateId: string) => void;
}

export function TemplateCard({
  template,
  selected = false,
  onSelect,
}: TemplateCardProps) {
  const isInteractive = typeof onSelect === "function";

  const content = (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-offwhite text-left transition-all ${
        selected
          ? "border-terracotta ring-2 ring-terracotta/30 shadow-md"
          : "border-cream shadow-sm hover:border-terracotta/50"
      }`}
    >
      {/* Cover / Coming soon visual */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream/40">
        {!template.comingSoon && template.imageSrc ? (
          <Image
            src={template.imageSrc}
            alt={`${template.title} (${template.id}) magazine template`}
            fill
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col justify-between p-4"
            style={{
              background: `linear-gradient(155deg, ${template.palettePreview[0]} 0%, ${template.palettePreview[1]}22 100%)`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-dark-brown/15 bg-offwhite/90 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-dark-brown">
                {template.id}
              </span>
              <span className="rounded-full bg-soft-blush/80 px-2.5 py-0.5 text-[11px] font-medium text-dark-brown">
                Coming soon
              </span>
            </div>

            <div className="my-auto space-y-2 border-y border-dark-brown/15 py-4 text-center">
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted-brown">
                The Bandhan Frames
              </p>
              <p className="font-editorial text-xl font-semibold leading-snug text-dark-brown">
                {template.title}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[11px] text-muted-brown">Palette</span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {template.palettePreview.map((hex) => (
                  <span
                    key={hex}
                    className="h-3.5 w-3.5 rounded-full border border-dark-brown/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {selected && (
          <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-terracotta text-offwhite shadow">
            <Check className="h-4 w-4" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-editorial text-lg font-semibold text-dark-brown">
              {template.title}
            </h3>
            <span className="text-xs font-medium text-terracotta">
              {template.id}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted-brown">
            {template.subtitle}
          </p>
        </div>
      </div>
    </div>
  );

  if (isInteractive) {
    return (
      <button
        type="button"
        onClick={() => onSelect(template.id)}
        aria-pressed={selected}
        className="h-full w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
      >
        {content}
      </button>
    );
  }

  return content;
}
