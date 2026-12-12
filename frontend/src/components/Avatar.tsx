import type { Member } from '../types'

interface AvatarProps {
  member: Pick<Member, 'initials' | 'avatarBg' | 'avatarInk'>
  size?: number
  fontSize?: number
}

/** The round "blob" with a person's initials. Colors come from the database. */
export function Avatar({ member, size = 26, fontSize = 10.5 }: AvatarProps) {
  return (
    <span
      className="avatar"
      aria-hidden="true"
      style={{ width: size, height: size, fontSize, background: member.avatarBg, color: member.avatarInk }}
    >
      {member.initials}
    </span>
  )
}
