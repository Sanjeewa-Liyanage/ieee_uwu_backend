/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsEmail, IsEnum, IsNotEmpty, IsString, Matches, MinLength } from 'class-validator';

export enum Chapter {
  COMPUTER_SOCIETY = 'Computer Society',
  INDUSTRIAL_APPLICATION_SOCIETY = 'Industrial Application Society',
  WOMEN_IN_ENGINEERING = 'Women In Engineering',
  ROBOTICS_AND_AUTOMATION_SOCIETY = 'Robotics and Automation Society',
  UWU_STUDENT_BRANCH = 'UWU Student branch',
}

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^UWU\/[A-Z]{3,4}\/\d{2}\/\d{3,4}$/, {
    message: 'Registration number must be in format UWU/XXX/XX/XXX',
  })
  registrationNumber: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsEnum(Chapter)
  chapter: Chapter;

  @IsString()
  @IsNotEmpty()
  excomPosition: string;
}

export class LoginUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}
