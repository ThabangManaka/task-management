import type { Member } from '../data'

type Props = {
  people: Member[]
  extra?: number
  size?: number
}

export function Avatars({ people, extra = 0, size = 28 }: Props) {
  return (
    <div className="avatars" style={{ height: size }}>
      {people.map((person) => (
        <img
          key={person.id}
          className="avatar"
          src={person.avatar}
          alt={person.name}
          width={size}
          height={size}
          style={{ width: size, height: size }}
        />
      ))}
      {extra > 0 ? (
        <span className="avatar extra" style={{ width: size, height: size, fontSize: size * 0.32 }}>
          +{extra}
        </span>
      ) : null}
    </div>
  )
}
