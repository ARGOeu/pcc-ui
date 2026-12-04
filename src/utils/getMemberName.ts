import getMemberUsername from '@/utils/getMemberUsername'
import type { MemberIdentity } from '@/types/members'

const getMemberName = (member: MemberIdentity): string =>
  [member.firstName, member.lastName].filter(Boolean).join(' ') ||
  getMemberUsername(member)

export default getMemberName
