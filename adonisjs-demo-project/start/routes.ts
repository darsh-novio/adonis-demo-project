/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

router.get('/', () => {
  return { hello: 'world' }
})

// Guest routes
router.post('/login', [controllers.Auth, 'login'])
router.post('/register', [controllers.Auth, 'register'])

// Authenticated routes
router
  .group(() => {
    router.post('/logout', [controllers.Auth, 'logout'])
    router.get('/user/profile', [controllers.Profile, 'show'])
    router.post('/user/profile', [controllers.Profile, 'store'])
    router.put('/user/profile', [controllers.Profile, 'update'])
    router.delete('/user/profile', [controllers.Profile, 'destroy'])

    // Admin routes
    router.get('/admin/fetch-users', [controllers.Admin, 'fetchUsers'])
    router.get('/admin/data-user', [controllers.Admin, 'dataUser'])
  })
  .use(middleware.auth())
