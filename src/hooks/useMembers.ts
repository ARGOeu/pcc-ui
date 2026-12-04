import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useAuth } from '@/auth/useAuth'
import {
  fetchMembers,
  fetchPrefixMembers,
  fetchProviderMembers,
} from '@/api/members'
import type { MembersResponse, ResourceMembersResponse } from '@/types/members'

export const useGetMembers = (
  page = 1,
  size = 10,
  resource?: string,
  search?: string,
  enabled = true,
) => {
  const { token } = useAuth()

  return useQuery<MembersResponse, Error>({
    queryKey: ['members', page, size, resource, search],
    queryFn: () => {
      if (!token) {
        throw new Error('No authentication token available')
      }
      return fetchMembers(token, page, size, resource, search)
    },
    placeholderData: keepPreviousData,
    retry: false,
    enabled: enabled && !!token,
  })
}

export const useGetProviderMembers = (
  providerId: number,
  page = 1,
  size = 10,
  search?: string,
  enabled = true,
) => {
  const { token } = useAuth()

  return useQuery<ResourceMembersResponse, Error>({
    queryKey: ['members', 'provider', providerId, page, size, search],
    queryFn: () => {
      if (!token) {
        throw new Error('No authentication token available')
      }
      return fetchProviderMembers(providerId, token, page, size, search)
    },
    placeholderData: keepPreviousData,
    retry: false,
    enabled: enabled && !!token && !!providerId,
  })
}

export const useGetPrefixMembers = (
  providerId: number,
  prefixId: number,
  page = 1,
  size = 10,
  search?: string,
  enabled = true,
) => {
  const { token } = useAuth()

  return useQuery<ResourceMembersResponse, Error>({
    queryKey: ['members', 'prefix', providerId, prefixId, page, size, search],
    queryFn: () => {
      if (!token) {
        throw new Error('No authentication token available')
      }
      return fetchPrefixMembers(providerId, prefixId, token, page, size, search)
    },
    placeholderData: keepPreviousData,
    retry: false,
    enabled: enabled && !!token && !!providerId && !!prefixId,
  })
}
