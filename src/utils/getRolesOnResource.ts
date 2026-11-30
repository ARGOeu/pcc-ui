import type { ResourceMember, ResourceMembership } from '@/types/members'

const getRolesOnResource = (
  member: ResourceMember,
  resourceType: string,
  resourceId: number,
): ResourceMembership[] =>
  (member.memberships[resourceType] ?? []).filter(
    (membership) => membership.resource_id === String(resourceId),
  )

export default getRolesOnResource
