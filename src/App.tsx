import { BrowserRouter, Route, Routes } from 'react-router-dom'
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { Toaster, toast } from 'sonner'
import Layout from '@/Layout'
import Home from '@/pages/Home'
import Dashboard from '@/pages/dashboard/Dashboard'
import NotFound from '@/pages/NotFound'
import Prefixes from '@/pages/prefixes/Prefixes'
import CreatePrefix from '@/pages/prefixes/CreatePrefix'
import PrefixDetails from '@/pages/prefixes/PrefixDetails'
import SetStatistics from '@/pages/prefixes/SetStatistics'
import EndpointsAccess from '@/pages/endpoints-access'
import InviteUser from '@/pages/prefixes/InviteUser'
import Accounts from '@/pages/prefixes/Accounts'
import Handles from '@/pages/handles/Handles'
import CreateHandle from '@/pages/handles/CreateHandle'
import HandleDetails from '@/pages/handles/HandleDetails'
import HandlesEntry from '@/pages/handles/HandlesEntry'
import CreateAccount from '@/pages/prefixes/CreateAccount'
import Providers from '@/pages/providers/Providers'
import CreateProvider from '@/pages/providers/CreateProvider'
import Requests from '@/pages/requests/Requests'
import CreateRequest from '@/pages/requests/CreateRequest'
import RequestDetails from '@/pages/requests/RequestDetails'
import MyInvitations from '@/pages/MyInvitations'
import InvitationReview from '@/pages/InvitationReview'
import AdminInviteUser from '@/pages/AdminInviteUser'
import Invitations from '@/pages/invitations'
import ManageUsers from '@/pages/manage-users'
import ResourceMembers from '@/pages/resource-members'
import InviteProviderUser from '@/pages/providers/InviteProviderUser'
import { AuthProvider } from '@/auth/AuthProvider'
import { HandleAccessProvider } from '@/auth/HandleAccessProvider'
import { notifySessionExpired } from '@/auth/authEvents'

const isUnauthorized = (error: Error) =>
  error.message.includes('401') || error.message.includes('Unauthorized')

// Detects a 401 and signals that the session is no longer valid.
const handleUnauthorized = (error: Error) => {
  if (isUnauthorized(error) && notifySessionExpired()) {
    toast.error('Your session has expired. Please log in again.')
  }
}

const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleUnauthorized }),
  mutationCache: new MutationCache({ onError: handleUnauthorized }),
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (isUnauthorized(error)) {
          return false
        }
        return failureCount < 3
      },
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
    },
    mutations: {
      retry: false,
    },
  },
})

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <HandleAccessProvider>
            <Routes>
              <Route path="invitation/:id" element={<InvitationReview />} />
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="prefixes" element={<Prefixes />} />
                <Route
                  path="providers/:providerId/prefixes/add"
                  element={<CreatePrefix />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/details"
                  element={<PrefixDetails />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/edit"
                  element={<CreatePrefix />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/statistics"
                  element={<SetStatistics />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/invite"
                  element={<InviteUser />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/members"
                  element={<ResourceMembers />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/accounts"
                  element={<Accounts />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/accounts/add"
                  element={<CreateAccount />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/accounts/:accountId/edit"
                  element={<CreateAccount />}
                />
                <Route path="handles" element={<HandlesEntry />} />
                <Route
                  path="providers/:providerId/prefixes/:id/handles"
                  element={<Handles />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/handles/:suffix"
                  element={<HandleDetails />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/create-handle"
                  element={<CreateHandle />}
                />
                <Route
                  path="providers/:providerId/prefixes/:id/handles/:suffix/edit"
                  element={<CreateHandle />}
                />
                <Route path="providers" element={<Providers />} />
                <Route path="providers/add" element={<CreateProvider />} />
                <Route
                  path="providers/:providerId/edit"
                  element={<CreateProvider />}
                />
                <Route
                  path="providers/:providerId/invite"
                  element={<InviteProviderUser />}
                />
                <Route
                  path="providers/:providerId/members"
                  element={<ResourceMembers />}
                />
                <Route path="requests" element={<Requests />} />
                <Route path="requests/add" element={<CreateRequest />} />
                <Route
                  path="requests/:id/details"
                  element={<RequestDetails />}
                />
                <Route path="requests/:id/edit" element={<CreateRequest />} />
                <Route path="invitations" element={<Invitations />} />
                <Route path="my-invitations" element={<MyInvitations />} />
                <Route path="invite-user" element={<AdminInviteUser />} />
                <Route path="manage-users" element={<ManageUsers />} />
                <Route path="endpoints-access" element={<EndpointsAccess />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </HandleAccessProvider>
        </AuthProvider>
        <Toaster richColors position="top-center" duration={2000} />
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
