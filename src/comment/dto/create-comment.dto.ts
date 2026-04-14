import { IsString, IsInt } from 'class-validator'

export class CreateCommentDto {
  @IsString()
  message: string

  @IsInt()
  userId: number

  @IsInt()
  kosId: number
}