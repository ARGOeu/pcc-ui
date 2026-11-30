import { thBase } from '@/components/DataTable'

export const columnGap = 'pl-8! min-[1800px]:pl-12!'

const MembersTableHead = () => (
  <thead className="bg-gray-100">
    <tr>
      <th className={`${thBase} w-1/8 min-[1800px]:w-3/20`}>Username</th>
      <th className={`${thBase} ${columnGap} w-1/8 min-[1800px]:w-3/20`}>
        First name
      </th>
      <th className={`${thBase} ${columnGap} w-1/8 min-[1800px]:w-3/20`}>
        Last name
      </th>
      <th className={`${thBase} ${columnGap} w-1/6 min-[1800px]:w-1/5`}>
        Email
      </th>
      <th className={`${thBase} ${columnGap}`}>Roles</th>
    </tr>
  </thead>
)

export default MembersTableHead
