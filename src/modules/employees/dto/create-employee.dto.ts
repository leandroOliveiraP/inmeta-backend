import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateEmployeeDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  // simple cpf validation: only digits, 11 chars
  @Matches(/^[0-9]{11}$/, { message: 'cpf must be 11 digits' })
  cpf: string;
}
