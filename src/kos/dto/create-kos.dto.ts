import { IsString, IsInt, Min } from 'class-validator'

export class CreateKosDto {
  @IsString()
  name: string

  @IsString()
  address: string

  @IsInt()
  @Min(0)
  price: number

  @IsString()
  gender: string

  @IsInt()
  ownerId: number
}