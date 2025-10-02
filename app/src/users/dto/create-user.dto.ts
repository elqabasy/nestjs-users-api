

import { OmitType } from "@nestjs/mapped-types";
import { User } from "./base-user.dto";

export class CreateUserDto extends OmitType(User, ['id']) {
}