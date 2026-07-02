import { ProfileSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import User from '#models/user'

export default class Profile extends ProfileSchema {
  @belongsTo(() => User, {
    foreignKey: 'id',
  })
  declare user: BelongsTo<typeof User>
}
