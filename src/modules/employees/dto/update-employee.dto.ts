import { IsOptional, IsString, Matches } from 'class-validator';

export class UpdateEmployeeDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[0-9]{11}$/, { message: 'cpf must be 11 digits' })
  cpf?: string;
}
