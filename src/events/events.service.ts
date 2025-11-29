/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable prettier/prettier */


import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class EventsService {
	constructor(private readonly supabase: SupabaseService) {}

	async createEvent(dto: CreateEventDto) {
		const event = {
			event_name: dto.event_name,
			description: dto.description,
			chapter_id: dto.chapter_id,
			event_date: dto.event_date, //  YYYY-MM-DD
			event_time: dto.event_time, //  HH:MM:SS
			venue: dto.venue,
			registration_link: dto.registration_link,
			image_url: dto.image_url,
		};
		return this.supabase.insertRow('events', event);
	}
    	async updateEvent(id: number, update: { description?: string; event_name?: string; event_date?: string; venue?: string, image_url?: string, event_time?: string }) {
			
			const fields: any = {};
			if (update.description !== undefined) fields.description = update.description;
			if (update.event_name !== undefined) fields.event_name = update.event_name;
			if (update.event_date !== undefined) fields.event_date = update.event_date;
			if (update.venue !== undefined) fields.venue = update.venue;
            if(update.event_time !== undefined) fields.event_time = update.event_time;
            if(update.image_url !== undefined) fields.image_url = update.image_url;
			// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
			if (Object.keys(fields).length === 0) return { message: 'No fields to update' };
			const { data, error } = await this.supabase.getClient()
				.from('events')
				.update(fields)
				.eq('id', id)
				.select();
			if (error) throw error;
			return data;
		}
	
	async deleteEvent(id: number) {
		const { data, error } = await this.supabase.getClient()
			.from('events')
			.delete()
			.eq('id', id)
			.select();
		if (error) throw error;
		if (data && data.length > 0) {
			return { message: 'Event deleted successfully.' };
		} else {
			return { message: 'Event not found or already deleted.' };
		}
	}

	async getEventsWithPagination(page = 1, limit = 10) {
		const from = (page - 1) * limit;
		const to = from + limit - 1;
		const { data, error, count } = await this.supabase.getClient()
			.from('events')
			.select('*', { count: 'exact' })
			.order('event_date', { ascending: false })
			.range(from, to);
		if (error) throw error;
		return {
			data,
			page,
			limit,
			total: count,
			totalPages: count ? Math.ceil(count / limit) : 1,
		};
	}
}
