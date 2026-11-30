import type { Membership } from '@/types/profile'

export interface MemberIdentity {
  id: string
  username: string
  uid?: string | null
  firstName?: string | null
  lastName?: string | null
  email?: string | null
}

export interface Member extends MemberIdentity {
  memberships: Record<string, Membership[]>
}

export interface MembersResponse {
  content: Member[]
  size_of_page: number
  number_of_page: number
  total_elements: number
  total_pages: number
}

export interface ResourceMembership {
  resource_id: string
  resource_name?: string | null
  role: string
  role_display_name?: string | null
}

export interface ResourceMember extends MemberIdentity {
  memberships: Record<string, ResourceMembership[]>
}

export interface ResourceMembersResponse extends Omit<
  MembersResponse,
  'content'
> {
  content: ResourceMember[]
}

export interface MembershipToRevoke {
  member: MemberIdentity
  group: string
  resourceId: string
  resourceName?: string | null
  role: string
  roleDisplayName?: string | null
}
