import { IsEmail, IsNotEmpty, Length, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateSubmitDataDto {
  @IsNotEmpty()
  @IsString()
  @Length(1, 100)
  name: string;

  @IsNotEmpty()
  @IsString()
  @Transform(({ value }) => String(value))
  @Length(5, 20)
  phoneNumber: string;

  @IsNotEmpty()
  @IsEmail()
  @IsString()
  @Length(5, 150)
  email: string;
}
