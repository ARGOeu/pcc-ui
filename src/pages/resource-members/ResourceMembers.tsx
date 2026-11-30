import { useEffect, useState } from 'react'
import { useGetPrefixMembers, useGetProviderMembers } from '@/hooks/useMembers'
import { useGetPrefix } from '@/hooks/usePrefixes'
import { useGetProvider } from '@/hooks/useProviders'
import { usePermissions } from '@/auth/usePermissions'
import { PREFIX_RESOURCE, PROVIDER_RESOURCE } from '@/auth/roles'
import { Navigate, useParams } from 'react-router-dom'
import PageHeader from '@/components/PageHeader'
import SearchInput from '@/components/SearchInput'
import LoadingSpinner from '@/components/LoadingSpinner'
import ErrorDisplay from '@/components/ErrorDisplay'
import Pagination from '@/components/Pagination'
import RevokeRoleDialog from '@/components/RevokeRoleDialog'
import getRolesOnResource from '@/utils/getRolesOnResource'
import ResourceMembersTable from './ResourceMembersTable'
import type { MembershipToRevoke } from '@/types/members'

const pageSize = 10

const ResourceMembers = () => {
  const { providerId: providerIdParam, id } = useParams<{
    providerId: string
    id?: string
  }>()
  const providerId = Number(providerIdParam)
  const prefixId = id === undefined ? undefined : Number(id)
  const isPrefix = prefixId !== undefined
  const resourceType = isPrefix ? PREFIX_RESOURCE : PROVIDER_RESOURCE
  const resourceId = prefixId ?? providerId
  const { isAllowed, rolesReady } = usePermissions()
  const canView = isAllowed(isPrefix ? 'prefix.members' : 'provider.members', {
    providerId,
    prefixId,
  })
  const canRevoke = isAllowed(
    isPrefix ? 'prefix.members.revoke' : 'provider.members.revoke',
    { providerId, prefixId },
  )

  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [roleToRevoke, setRoleToRevoke] = useState<MembershipToRevoke | null>(
    null,
  )

  const { data: provider } = useGetProvider(providerId, canView && !isPrefix)
  const { data: prefix } = useGetPrefix(
    providerId,
    prefixId ?? 0,
    canView && isPrefix,
  )
  const providerMembers = useGetProviderMembers(
    providerId,
    currentPage,
    pageSize,
    searchQuery || undefined,
    canView && !isPrefix,
  )
  const prefixMembers = useGetPrefixMembers(
    providerId,
    prefixId ?? 0,
    currentPage,
    pageSize,
    searchQuery || undefined,
    canView && isPrefix,
  )
  const { data, isLoading, error } = isPrefix ? prefixMembers : providerMembers

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput)
      setCurrentPage(1)
    }, 500)
    return () => clearTimeout(timer)
  }, [searchInput])

  if (!rolesReady) {
    return null
  }

  if (!canView) {
    return (
      <Navigate
        to={
          isPrefix
            ? `/providers/${providerId}/prefixes/${prefixId}/details`
            : '/providers'
        }
        replace
      />
    )
  }

  const totalPages = data?.total_pages ?? 0

  const handleSearchClear = () => {
    setSearchInput('')
    setSearchQuery('')
    setCurrentPage(1)
  }

  const handleRevoked = ({ member }: MembershipToRevoke) => {
    const revoked = data?.content.find(({ id }) => id === member.id)
    const shownRoles = revoked
      ? getRolesOnResource(revoked, resourceType, resourceId)
      : []
    if (
      data?.content.length === 1 &&
      shownRoles.length === 1 &&
      currentPage > 1
    ) {
      setCurrentPage((prev) => prev - 1)
    }
  }

  return (
    <div className="page-container">
      <RevokeRoleDialog
        target={roleToRevoke}
        onClose={() => setRoleToRevoke(null)}
        onRevoked={handleRevoked}
      />
      <PageHeader
        title="Members"
        subtitle={
          isPrefix ? (
            <>
              The users who have a role on the prefix{' '}
              {prefix?.name && (
                <strong className="font-mono">{prefix.name}</strong>
              )}
            </>
          ) : (
            <>
              The users who have a role on the provider{' '}
              {provider?.name && <strong>{provider.name}</strong>}
            </>
          )
        }
        navigateTo={
          isPrefix
            ? {
                label: 'Back to prefixes',
                to: `/prefixes?provider=${providerId}`,
              }
            : { label: 'Back to providers', to: '/providers' }
        }
        className="mb-4"
      />

      <div className="mb-3">
        <SearchInput
          value={searchInput}
          onChange={setSearchInput}
          onClear={handleSearchClear}
          placeholder="Search by name or email..."
          className="mb-0! max-w-xs"
        />
      </div>

      {isLoading ? (
        <div className="loading-container">
          <LoadingSpinner size="md" />
        </div>
      ) : error ? (
        <ErrorDisplay
          error={error}
          context="members"
          forbiddenMessage={`You cannot see the members of this ${isPrefix ? 'prefix' : 'provider'}`}
          notFoundMessage={`The members of this ${isPrefix ? 'prefix' : 'provider'} are not available`}
        />
      ) : (
        <>
          <ResourceMembersTable
            members={data?.content ?? []}
            resourceType={resourceType}
            resourceId={resourceId}
            emptyMessage={
              searchQuery ? 'No members match your search' : 'No members found'
            }
            onRevoke={canRevoke ? setRoleToRevoke : undefined}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalElements={data?.total_elements ?? 0}
            itemLabel="members"
            onPrev={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            onNext={() =>
              setCurrentPage((prev) => Math.min(totalPages, prev + 1))
            }
          />
        </>
      )}
    </div>
  )
}

export default ResourceMembers
