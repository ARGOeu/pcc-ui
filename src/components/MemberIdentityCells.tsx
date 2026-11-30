import { tdBase } from '@/components/DataTable'
import { columnGap } from '@/components/MembersTableHead'
import getMemberUsername from '@/utils/getMemberUsername'
import type { MemberIdentity } from '@/types/members'

interface MemberIdentityCellsProps {
  member: MemberIdentity
}

const MemberIdentityCells = ({ member }: MemberIdentityCellsProps) => (
  <>
    <td
      className={`${tdBase} font-medium text-foreground`}
      title={member.username}
    >
      {getMemberUsername(member)
        .split(/(?=@)/)
        .map((part) => (
          <span key={part} className="inline-block">
            {part}
          </span>
        ))}
    </td>
    <td className={`${tdBase} ${columnGap} whitespace-nowrap`}>
      {member.firstName}
    </td>
    <td className={`${tdBase} ${columnGap} whitespace-nowrap`}>
      {member.lastName}
    </td>
    <td className={`${tdBase} ${columnGap} text-muted whitespace-nowrap`}>
      {member.email}
    </td>
  </>
)

export default MemberIdentityCells
