/* eslint-disable prettier/prettier */


import { Controller, Post, Body, UseGuards, Req, Put, Param, Get, Query, Delete } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post('create')
  @UseGuards(JwtAuthGuard)
  async create(@Body() dto: CreateEventDto, @Req() req) {
    console.log('Creating event by user:', req);
    return this.eventsService.createEvent(dto);
  }

  @Put('update/:id')
  @UseGuards(JwtAuthGuard)
  async updateEvent(
    @Param('id') id: string,
    @Body() update: { description?: string; event_name?: string; event_date?: string; venue?: string },
    @Req() req
  ) {
    console.log('Updating event by user:', req);
    return this.eventsService.updateEvent(Number(id), update);
  }
  @Get()
  @UseGuards(JwtAuthGuard)
  async getEvents(
    @Query('page') page?: string,
    @Query('limit') limit?: string
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.eventsService.getEventsWithPagination(pageNum, limitNum);
  }

  @Delete('delete/:id')
  @UseGuards(JwtAuthGuard)
  async deleteEvent(@Param('id') id: string) {
    return this.eventsService.deleteEvent(Number(id));
  }
}
