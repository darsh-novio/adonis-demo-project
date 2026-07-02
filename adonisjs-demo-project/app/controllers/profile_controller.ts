import { profileValidator, deleteProfileValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProfileController {
  async show({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    await user.load((preloader) => preloader.load('profile'))

    if (!user.profile) {
      return response.notFound({ message: 'Profile not found' })
    }

    return {
      fullName: user.profile.fullName,
      email: user.email,
      gender: user.profile.gender,
      dateOfBirth: user.profile.dateOfBirth,
    }
  }

  async store({ auth, request, response }: HttpContext) {
    const user = auth.getUserOrFail()

    let profile = await user.related('profile').query().first()
    if (profile) {
      return response.badRequest({ message: 'Profile already exists' })
    }

    const payload = await request.validateUsing(profileValidator)
    profile = await user.related('profile').create(payload)

    return response.created(profile)
  }

  async update({ auth, request, response }: HttpContext) {
    const user = auth.getUserOrFail()

    let profile = await user.related('profile').query().first()
    if (!profile) {
      return response.notFound({ message: 'Profile not found' })
    }

    const payload = await request.validateUsing(profileValidator)
    profile.merge(payload)
    await profile.save()

    return response.ok(profile)
  }

  async destroy({ auth, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const { mobile } = await request.validateUsing(deleteProfileValidator)

    await user.load((preloader) => preloader.load('profile'))
    if (!user.profile || user.profile.mobile !== mobile) {
      return response.badRequest({ message: 'Mobile number does not match user profile mobile' })
    }

    await user.delete()

    return response.ok({
      message: 'User and profile successfully deleted',
    })
  }
}
