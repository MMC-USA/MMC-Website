import { Img } from "@/components/Img";

type Partner = { name: string; src: string; category: string; description: string; position?: string };

export function PartnerTile({ partner }: { partner: Partner }) {
  return (
    <li className="group flex flex-col border-t border-plum/15 pt-5">
      <div className="overflow-hidden bg-plum-950">
        <Img
          src={partner.src}
          alt={`${partner.name} logo`}
          style={partner.position ? { objectPosition: partner.position } : undefined}
          className="aspect-[2.1/1] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <p className="index-label mt-5 text-gold-600">{partner.category}</p>
      <h3 className="title-sm mt-2 text-plum">{partner.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{partner.description}</p>
    </li>
  );
}
