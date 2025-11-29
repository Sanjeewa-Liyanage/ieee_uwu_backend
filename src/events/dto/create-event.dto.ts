/* eslint-disable prettier/prettier */

import { IsNotEmpty, IsString, IsOptional, IsInt, IsDateString, IsUrl } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  event_name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsInt()
  chapter_id: number;

  @IsDateString()
  event_date: string; 
  @IsString()
  @IsNotEmpty()
  event_time: string; 

  @IsString()
  @IsNotEmpty()
  venue: string;

  @IsUrl()
  @IsOptional()
  registration_link?: string;

  @IsUrl()
  @IsOptional()
  image_url?: string;
}
