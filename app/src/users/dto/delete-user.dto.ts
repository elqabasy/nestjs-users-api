

import { User } from './base-user.dto'

import { PickType } from '@nestjs/mapped-types'

export class DeleteUserDto extends PickType(User, ['id'] as const) {

}