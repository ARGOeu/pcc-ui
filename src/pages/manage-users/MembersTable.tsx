import { useGetRoles } from '@/hooks/useRoles'
import {
  MEMBERS_GROUP,
  PREFIX_RESOURCE,
  PROVIDER_RESOURCE,
  SUPER_ADMIN_ROLE,
} from '@/auth/roles'
import DataTable, { tdBase } from '@/components/DataTable'
import MemberIdentityCells from '@/components/MemberIdentityCells'
import MembershipChip from '@/components/MembershipChip'
import MembersTableHead, { columnGap } from '@/components/MembersTableHead'
import formatMembershipResource from '@/utils/formatMembershipResource'
import getRolePreferredName from '@/utils/getRolePreferredName'
import type { Member, MembershipToRevoke } from '@/types/members'

const groupOrder = [SUPER_ADMIN_ROLE, PROVIDER_RESOURCE, PREFIX_RESOURCE]

const getGroupRank = (group: string): number => {
  const index = groupOrder.indexOf(group)
  return index === -1 ? groupOrder.length : index
}

const getRoleAssignments = (member: Member): MembershipToRevoke[] =>
  Object.entries(member.memberships)
    .filter(([group]) => group !== MEMBERS_GROUP)
    .sort(([groupA], [groupB]) => getGroupRank(groupA) - getGroupRank(groupB))
    .flatMap(([group, memberships]) =>
      [...memberships]
        .sort((a, b) =>
          a.name.localeCompare(b.name, undefined, { numeric: true }),
        )
        .map(({ name, role }) => ({
          member,
          group,
          resourceId: name,
          role,
        })),
    )

interface MembersTableProps {
  members: Member[]
  onRevoke: (target: MembershipToRevoke) => void
}

const MembersTable = ({ members, onRevoke }: MembersTableProps) => {
  const { data: roles } = useGetRoles()

  return (
    <DataTable
      isEmpty={!members.length}
      emptyMessage="No users found"
      emptyColSpan={5}
      tableClassName="min-w-225"
      header={<MembersTableHead />}
    >
      <tbody className="divide-y divide-gray-100">
        {members.map((member) => {
          const roleAssignments = getRoleAssignments(member)

          return (
            <tr key={member.id} className="hover:bg-surface-muted">
              <MemberIdentityCells member={member} />
              <td className={`${tdBase} ${columnGap}`}>
                {roleAssignments.length ? (
                  <div className="flex flex-wrap gap-1.5">
                    {roleAssignments.map((assignment) => {
                      const { group, resourceId, role } = assignment
                      const canRevoke = role !== SUPER_ADMIN_ROLE

                      return (
                        <MembershipChip
                          key={`${group}-${resourceId}-${role}`}
                          resource={formatMembershipResource(group, resourceId)}
                          role={getRolePreferredName(roles, role)}
                          onRevoke={
                            canRevoke ? () => onRevoke(assignment) : undefined
                          }
                        />
                      )
                    })}
                  </div>
                ) : (
                  <span className="text-muted">No roles</span>
                )}
              </td>
            </tr>
          )
        })}
      </tbody>
    </DataTable>
  )
}

export default MembersTable
