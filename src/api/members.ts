import type { MembersResponse, ResourceMembersResponse } from '@/types/members'

const BACKEND_API = import.meta.env.VITE_BACKEND_URI

export const fetchMembers = async (
  token: string,
  page = 1,
  size = 10,
  resource?: string,
  search?: string,
): Promise<MembersResponse> => {
  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
  })
  if (resource) {
    params.set('resource', resource)
  }
  if (search) {
    params.set('search', search)
  }

  const response = await fetch(
    `${BACKEND_API}/api/v1/members?${params.toString()}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  )

  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as {
      message?: string
    }
    throw new Error(
      errorData.message ?? `HTTP error! status: ${response.status}`,
    )
  }

  return (await response.json()) as MembersResponse
}

type MembersError = Error & { forbidden?: boolean; notFound?: boolean }

const fetchMembersOf = async (
  path: string,
  token: string,
  page: number,
  size: number,
  search?: string,
): Promise<ResourceMembersResponse> => {
  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
  })
  if (search) {
    params.set('search', search)
  }

  const response = await fetch(
    `${BACKEND_API}/api/v1/${path}/members?${params.toString()}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  )

  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as {
      message?: string
    }
    const error: MembersError = new Error(
      errorData.message ?? `HTTP error! status: ${response.status}`,
    )
    error.forbidden = response.status === 403
    error.notFound = response.status === 404
    throw error
  }

  return (await response.json()) as ResourceMembersResponse
}

export const fetchProviderMembers = (
  providerId: number,
  token: string,
  page = 1,
  size = 10,
  search?: string,
): Promise<ResourceMembersResponse> =>
  fetchMembersOf(`providers/${providerId}`, token, page, size, search)

export const fetchPrefixMembers = (
  providerId: number,
  prefixId: number,
  token: string,
  page = 1,
  size = 10,
  search?: string,
): Promise<ResourceMembersResponse> =>
  fetchMembersOf(
    `providers/${providerId}/prefixes/${prefixId}`,
    token,
    page,
    size,
    search,
  )
