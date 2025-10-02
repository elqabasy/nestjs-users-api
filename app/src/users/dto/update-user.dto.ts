




import { OmitType, PartialType } from '@nestjs/mapped-types';
import { User } from './base-user.dto'


export class UpdateUserDto extends PartialType(
  OmitType(User, ['id' as const])
) {

}