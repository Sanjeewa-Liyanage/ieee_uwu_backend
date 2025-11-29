/* eslint-disable prettier/prettier */

import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ExcomService } from './excom.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { InsertExcomDto } from './dto/insert-excom.dto';

import { Patch, Delete, Param, Get, Query } from '@nestjs/common';

@Controller('excom')
export class ExcomController {
    constructor(private readonly excomService: ExcomService){}
    
    @Post('insert')
    @UseGuards(JwtAuthGuard)
    async insertExcomMember(@Body()dto:InsertExcomDto,@Req()req){
        console.log('Inserting excom member by user:', req);
        return this.excomService.insertExcomMember(dto);

    }

    @Patch('update/:id')
    @UseGuards(JwtAuthGuard)
    async updateExcomMember(
        @Param('id') id: string,
        @Body() update: Partial<InsertExcomDto>,
        @Req() req
    ) {
        console.log('Updating excom member by user:', req);
        return this.excomService.updateExcomMember(Number(id), update);
    }

    @Delete('delete/:id')
    @UseGuards(JwtAuthGuard)
    async deleteExcomMember(
        @Param('id') id: string,
        @Req() req
    ) {
        console.log('Deleting excom member by user:', req);
        return this.excomService.deleteExcomMember(Number(id));
    }

    @Get('chapter/:chapter_id')
    async getExcomMembersByChapter(@Param('chapter_id') chapterId: string) {
        return this.excomService.getExcomMembersByChapter(Number(chapterId));
    }

    @Get('all')
    async getAllExcomMembers(
        @Query('page') page?: string,
        @Query('limit') limit?: string
    ) {
        const pageNum = page ? Number(page) : 1;
        const limitNum = limit ? Number(limit) : 10;
        return this.excomService.getAll(pageNum, limitNum);
    }
}
