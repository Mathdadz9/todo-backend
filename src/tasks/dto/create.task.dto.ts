import { IsString, MaxLength } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @MaxLength(50)
  title: string;

  @IsString()
  @MaxLength(200)
  description: string;
}