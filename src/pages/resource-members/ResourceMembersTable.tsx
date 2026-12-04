import { useGetRoles } from '@/hooks/useRoles'
import DataTable, { tdBase } from '@/components/DataTable'
import MemberIdentityCells from '@/components/MemberIdentityCells'
import MembershipChip from '@/components/MembershipChip'
import MembersTableHead, { columnGap } from '@/components/MembersTableHead'
import getRolePreferredName from '@/utils/getRolePreferredName'
import getRolesOnResource from '@/utils/getRolesOnResource'
import type { MembershipToRevoke, ResourceMember } from '@/types/members'

interface ResourceMembersTableProps {
  members: ResourceMember[]
  resourceType: string
  resourceId: number
  emptyMessage: string
  onRevoke?: (target: MembershipToRevoke) => void
}

const ResourceMembersTable = ({
  members,
  resourceType,
  resourceId,
  emptyMessage,
  onRevoke,
}: ResourceMembersTableProps) => {
  const { data: roles } = useGetRoles()

  return (
    <DataTable
      isEmpty={!members.length}
      emptyMessage={emptyMessage}
      emptyColSpan={5}
      tableClassName="min-w-225"
      header={<MembersTableHead />}
    >
      <tbody className="divide-y divide-gray-100">
        {members.map((member) => (
          <tr key={member.id} className="hover:bg-surface-muted">
            <MemberIdentityCells member={member} />
            <td className={`${tdBase} ${columnGap}`}>
              <div className="flex flex-wrap gap-1.5">
                {getRolesOnResource(member, resourceType, resourceId).map(
                  (membership) => (
                    <MembershipChip
                      key={membership.role}
                      role={getRolePreferredName(
                        roles,
                        membership.role,
                        membership.role_display_name,
                      )}
                      tone="brand"
                      onRevoke={
                        onRevoke
                          ? () =>
                              onRevoke({
                                member,
                                group: resourceType,
                                resourceId: membership.resource_id,
                                resourceName: membership.resource_name,
                                role: membership.role,
                                roleDisplayName: membership.role_display_name,
                              })
                          : undefined
                      }
                    />
                  ),
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </DataTable>
  )
}

export default ResourceMembersTable
