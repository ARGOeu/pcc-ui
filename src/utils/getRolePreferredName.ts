import type { Role } from '@/types/roles'

const getRolePreferredName = (
  roles: Role[] | undefined,
  name: string,
  displayName?: string | null,
): string => {
  const trimmedDisplayName = displayName?.trim()
  if (trimmedDisplayName) {
    return trimmedDisplayName
  }
  return (
    roles?.find((role) => role.name === name)?.attributes
      ?.preferred_name?.[0] ?? name
  )
}

export default getRolePreferredName
