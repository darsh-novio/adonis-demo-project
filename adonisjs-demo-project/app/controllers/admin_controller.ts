import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class AdminController {
  async fetchUsers({ auth, response, serialize }: HttpContext) {
    const user = auth.getUserOrFail()

    // Authorization check: Only admin_1 is authorized
    if (user.role !== 'admin_1') {
      return response.forbidden({ message: 'Unauthorized. Only admin_1 can access this resource.' })
    }

    // Fetch all users
    const users = await User.query().select('email')
    const emails = users.map((u) => u.email)

    return serialize({
      user: emails,
    })
  }

  async dataUser({ auth, request, response, serialize }: HttpContext) {
    const user = auth.getUserOrFail()

    // Authorization check: Only admin_2 is authorized
    if (user.role !== 'admin_2') {
      return response.forbidden({ message: 'Unauthorized. Only admin_2 can access this resource.' })
    }

    const userId = request.input('userId')
    if (!userId) {
      return response.badRequest({ message: 'userId query parameter is required' })
    }

    // Fetch user and load their profile
    const targetUser = await User.find(userId)
    if (!targetUser) {
      return response.notFound({ message: 'User not found' })
    }

    await targetUser.load((preloader) => preloader.load('profile'))

    return serialize({
      email: targetUser.email,
      mobile: targetUser.profile?.mobile || null,
      full_name: targetUser.profile?.fullName || null,
      fullName: targetUser.profile?.fullName || null,
      gender: targetUser.profile?.gender || null,
      date_of_birth: targetUser.profile?.dateOfBirth
        ? targetUser.profile.dateOfBirth.toISODate()
        : null,
      dob: targetUser.profile?.dateOfBirth ? targetUser.profile.dateOfBirth.toISODate() : null,
    })
  }
}
