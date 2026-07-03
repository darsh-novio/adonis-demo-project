/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    login: typeof routes['auth.login']
    register: typeof routes['auth.register']
    logout: typeof routes['auth.logout']
  }
  profile: {
    show: typeof routes['profile.show']
    store: typeof routes['profile.store']
    update: typeof routes['profile.update']
    destroy: typeof routes['profile.destroy']
  }
  admin: {
    fetchUsers: typeof routes['admin.fetch_users']
    dataUser: typeof routes['admin.data_user']
  }
}
