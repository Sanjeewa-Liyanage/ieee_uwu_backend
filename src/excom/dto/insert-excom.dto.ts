/* eslint-disable prettier/prettier */

import { IsNotEmpty, IsString, IsOptional, IsInt,  IsUrl } from 'class-validator';
export class InsertExcomDto {
@IsString()
@IsNotEmpty()
name: string;

@IsString()
@IsNotEmpty()
position: string;

@IsString()
@IsNotEmpty()
description: string;

@IsUrl()
@IsOptional()
image_url?: string;

@IsUrl()
@IsOptional()
linkedin_url?: string;

@IsUrl()
@IsOptional()
facebook_url?: string;
@IsUrl()
@IsOptional()
instagram_url?: string;

@IsUrl()
@IsOptional()
x_url?: string;

@IsString()
@IsNotEmpty()
year: string;



@IsInt()
@IsNotEmpty()
chapter_id: number;

}