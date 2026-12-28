import Image from "next/image";
import type { TeamMember } from "@/lib/team";

type TeamGridProps = {
  members: TeamMember[];
  className?: string;
};

/** "Ronny Thoresen" -> RT. Abbreviated first names are skipped ("H. Isak Vilmundarson" -> IV). */
function initials(name: string) {
  const parts = name.split(" ").filter((part) => !part.endsWith("."));
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}

/**
 * /om-oss's "Vårt team". Live put every card on the same black silhouette;
 * without real portraits a card shows the person's initials in ELBA red
 * instead (approved deviation, VALA #36). Give a member an `image` in
 * lib/team.ts and the portrait takes the initials' place.
 */
export function TeamGrid({ members, className }: TeamGridProps) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 md:gap-6${className ? ` ${className}` : ""}`}>
      {members.map((member) => (
        <li key={member.name} className="flex items-center gap-4 rounded-[20px] bg-surface p-5">
          {member.image ? (
            <Image
              src={member.image.src}
              alt=""
              width={member.image.width}
              height={member.image.height}
              sizes="64px"
              className="h-16 w-16 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand font-ui text-[20px] font-semibold text-white"
            >
              {initials(member.name)}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="font-ui text-[17px] leading-[1.3] font-semibold text-black">{member.name}</h3>
            <p className="mt-0.5 font-ui text-[14px] leading-[1.5] text-ink-muted">{member.role}</p>
            {member.email ? (
              <a href={`mailto:${member.email}`} className="font-ui text-[14px] leading-[1.5] text-brand hover:underline">
                {member.email}
              </a>
            ) : null}
            {member.phone ? (
              <a href={`tel:${member.phone.replace(/\s+/g, "")}`} className="block font-ui text-[14px] leading-[1.5] text-brand hover:underline">
                {member.phone}
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
