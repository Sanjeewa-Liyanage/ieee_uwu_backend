/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable prettier/prettier */


import { Injectable } from '@nestjs/common';
import { SupabaseService } from 'src/supabase/supabase.service';
import { InsertExcomDto } from './dto/insert-excom.dto';

@Injectable()
export class ExcomService {
    constructor(private readonly supabase: SupabaseService) {}

    async insertExcomMember(dto: InsertExcomDto){
        const excomMember = {
            name: dto.name,
            position: dto.position,
            description: dto.description,
            image_url: dto.image_url,
            linkedin: dto.linkedin_url,
            facebook: dto.facebook_url,
            instagram: dto.instagram_url,
            x: dto.x_url,
            year: dto.year,
            chapter_id: dto.chapter_id,
            
        }
        return this.supabase.insertRow('excom', excomMember);
    }

    async getExcomMembersByChapter(chapter_id: number) {
        const { data, error } = await this.supabase.getClient()
            .from('excom')
            .select('*, chapters(name)')
            .eq('chapter_id', chapter_id)
            .order('year', { ascending: false })
            .order('position', { ascending: true });
        if (error) throw error;
        // Map chapter name to top-level property for each excom member
        return data?.map((item: any) => ({
            ...item,
            chapter_name: item.chapters?.name || null,
            chapter_id: undefined,
            chapters: undefined,
        }));
    }

    async getAll (page =1, limit =10){
        const from = (page-1)*limit;
        const to = from + limit -1;
        const {data,error,count} = await this.supabase.getClient()
            .from('excom')
            .select('*, chapters(name)', { count: 'exact' })
            .range(from,to)
            .order('year', { ascending: false })
            .order('position', { ascending: true });
        if(error) throw error;
        // Map chapter name to top-level property for each excom member
        const mapped = data?.map((item: any) => ({
            ...item,
            chapter_name: item.chapters?.name || null,
            chapter_id: undefined,
            chapters: undefined,
        }));
        return {data: mapped, page, limit, total: count, totalPages: count? Math.ceil(count/limit):1};
    }

    async updateExcomMember(id: number, update: { name?: string; position?: string; description?: string; image_url?: string; linkedin_url?: string; facebook_url?: string; instagram_url?: string; x_url?: string; year?: string; chapter_id?: number }) {
        const fields: Record<string, unknown> = {};
        if (update.name !== undefined) fields.name = update.name;
        if (update.position !== undefined) fields.position = update.position;
        if (update.description !== undefined) fields.description = update.description;
        if (update.image_url !== undefined) fields.image_url = update.image_url;
        if (update.linkedin_url !== undefined) fields.linkedin = update.linkedin_url;
        if (update.facebook_url !== undefined) fields.facebook = update.facebook_url;
        if (update.instagram_url !== undefined) fields.instagram = update.instagram_url;
        if (update.x_url !== undefined) fields.x = update.x_url;
        if (update.year !== undefined) fields.year = update.year;
        if (update.chapter_id !== undefined) fields.chapter_id = update.chapter_id;
        if (Object.keys(fields).length === 0) return { message: 'No fields to update' };
        const { data, error } = await this.supabase.getClient()
            .from('excom')
            .update(fields)
            .eq('id', id)
            .select();
        if (error) throw error;
        return data;
    }

    async deleteExcomMember(id: number) {
        const { data, error } = await this.supabase.getClient()
            .from('excom')
            .delete()
            .eq('id', id)
            .select();
        if (error) throw error;
        if (data && data.length > 0) {
            return { message: 'Excom member deleted successfully.' };
        } else {
            return { message: 'Excom member not found or already deleted.' };
        }
    }

}

