import type User from '#models/user'
import { BaseTransformer } from '@adonisjs/core/transformers'

export default class UserTransformer extends BaseTransformer<User> {
  toObject() {
    return {
      id: this.resource.id,
      email: this.resource.email,
      role: this.resource.role,
      createdAt: this.resource.createdAt,
      updatedAt: this.resource.updatedAt,
      initials: this.resource.initials,

      profile: this.resource.profile
        ? {
            id: this.resource.profile.id,
            fullName: this.resource.profile.fullName,
            mobile: this.resource.profile.mobile,
            gender: this.resource.profile.gender,
            dateOfBirth: this.resource.profile.dateOfBirth,
            createdAt: this.resource.profile.createdAt,
            updatedAt: this.resource.profile.updatedAt,
          }
        : null,
    }
  }
}
