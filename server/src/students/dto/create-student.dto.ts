import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @MinLength(3, { message: 'Nama minimal 3 huruf' })
  name: string;

  @IsEmail({}, { message: 'Email harus valid' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Jurusan tidak boleh kosong' })
  major: string;
}
