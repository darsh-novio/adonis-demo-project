/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'auth.login': {
    methods: ["POST"],
    pattern: '/login',
    tokens: [{"old":"/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.register': {
    methods: ["POST"],
    pattern: '/register',
    tokens: [{"old":"/register","type":0,"val":"register","end":""}],
    types: placeholder as Registry['auth.register']['types'],
  },
  'auth.logout': {
    methods: ["POST"],
    pattern: '/logout',
    tokens: [{"old":"/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['auth.logout']['types'],
  },
  'profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/user/profile',
    tokens: [{"old":"/user/profile","type":0,"val":"user","end":""},{"old":"/user/profile","type":0,"val":"profile","end":""}],
    types: placeholder as Registry['profile.show']['types'],
  },
  'profile.store': {
    methods: ["POST"],
    pattern: '/user/profile',
    tokens: [{"old":"/user/profile","type":0,"val":"user","end":""},{"old":"/user/profile","type":0,"val":"profile","end":""}],
    types: placeholder as Registry['profile.store']['types'],
  },
  'profile.update': {
    methods: ["PUT"],
    pattern: '/user/profile',
    tokens: [{"old":"/user/profile","type":0,"val":"user","end":""},{"old":"/user/profile","type":0,"val":"profile","end":""}],
    types: placeholder as Registry['profile.update']['types'],
  },
  'profile.destroy': {
    methods: ["DELETE"],
    pattern: '/user/profile',
    tokens: [{"old":"/user/profile","type":0,"val":"user","end":""},{"old":"/user/profile","type":0,"val":"profile","end":""}],
    types: placeholder as Registry['profile.destroy']['types'],
  },
  'admin.fetch_users': {
    methods: ["GET","HEAD"],
    pattern: '/admin/fetch-users',
    tokens: [{"old":"/admin/fetch-users","type":0,"val":"admin","end":""},{"old":"/admin/fetch-users","type":0,"val":"fetch-users","end":""}],
    types: placeholder as Registry['admin.fetch_users']['types'],
  },
  'admin.data_user': {
    methods: ["GET","HEAD"],
    pattern: '/admin/data-user',
    tokens: [{"old":"/admin/data-user","type":0,"val":"admin","end":""},{"old":"/admin/data-user","type":0,"val":"data-user","end":""}],
    types: placeholder as Registry['admin.data_user']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
