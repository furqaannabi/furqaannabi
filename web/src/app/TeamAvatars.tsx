import Image from "next/image";

const avatarSrc = (login: string) => `https://github.com/${login}.png?size=96`;
const profileHref = (login: string) => `https://github.com/${login}`;

/** Overlapping stack of teammate GitHub avatars, each linking to the profile. */
export function TeamStack({
  team,
  className = "",
}: {
  team: string[];
  className?: string;
}) {
  return (
    <ul
      aria-label={`Built with ${team.map((l) => `@${l}`).join(", ")}`}
      className={`flex items-center -space-x-1 ${className}`}
    >
      {team.map((login) => (
        <li key={login} className="relative hover:z-10 focus-within:z-10">
          <a
            href={profileHref(login)}
            target="_blank"
            rel="noopener noreferrer"
            title={`@${login}`}
            className="team-avatar block w-6 h-6 border border-surface-container-lowest bg-surface-variant overflow-hidden"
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
      {team.map((login) => (
        <li key={login}>
          <a
            href={profileHref(login)}
            target="_blank"
            rel="noopener noreferrer"
            className="team-avatar flex items-center gap-2 border border-surface-variant pr-3 font-label-caps text-label-caps text-on-surface-variant hover:text-secondary hover:border-outline transition-colors"
          >
            <Image
              src={avatarSrc(login)}
              alt=""
              width={32}
              height={32}
              className="w-8 h-8 object-cover bg-surface-variant"
            />
            {`@${login}`}
          </a>
        </li>
      ))}
    </ul>
  );
}
