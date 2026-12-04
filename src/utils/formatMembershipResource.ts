const formatMembershipResource = (
  group: string,
  resourceId: string,
  resourceName?: string | null,
): string | undefined =>
  resourceId === group
    ? undefined
    : `${group} ${resourceName?.trim() ? resourceName.trim() : resourceId}`

export default formatMembershipResource
