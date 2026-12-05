import Image from "next/image";

const avatarSrc = (login: string) => `https://github.com/${login}.png?size=96`;
const profileHref = (login: string) => `https://github.com/${login}`;

/** Me first, then teammates (data lists teammates only). */
const OWNER = "furqaannabi";
const withOwner = (team: string[]) => [OWNER, ...team.filter((l) => l !== OWNER)];

/** Row of round team GitHub avatars (me first), each linking to the profile. */
export function TeamStack({
  team,
  className = "",
}: {
  team: string[];
  className?: string;
}) {
  return (
    <ul
      aria-label={`Team: ${withOwner(team).map((l) => `@${l}`).join(", ")}`}
      className={`flex items-center gap-1 xl:gap-1.5 ${className}`}
    >
      {withOwner(team).map((login) => (
        <li key={login}>
          <a
            href={profileHref(login)}
            target="_blank"
            rel="noopener noreferrer"
            title={`@${login}`}
            className="team-avatar block w-5 h-5 xl:w-6 xl:h-6 rounded-full bg-surface-variant overflow-hidden"
          >
            <Image
              src={avatarSrc(login)}
              alt={`@${login}`}
              width={24}
              height={24}
              className="w-full h-full object-cover"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Avatar + handle list for the project detail modal. */
export function TeamList({ team }: { team: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {withOwner(team).map((login) => (
        <li key={login}>
          <a
            href={profileHref(login)}
            target="_blank"
            rel="noopener noreferrer"
            className="team-avatar flex items-center gap-2 border border-surface-variant p-1 pr-3 font-label-caps text-label-caps text-on-surface-variant hover:text-secondary hover:border-outline transition-colors"
          >
            <Image
              src={avatarSrc(login)}
              alt=""
              width={28}
              height={28}
              className="w-7 h-7 rounded-full object-cover bg-surface-variant"
            />
            {`@${login}`}
          </a>
        </li>
      ))}
    </ul>
  );
}
