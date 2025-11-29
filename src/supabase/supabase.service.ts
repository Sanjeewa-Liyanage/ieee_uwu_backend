/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService implements OnModuleInit {
  private readonly logger = new Logger(SupabaseService.name);
  private client: SupabaseClient;

  onModuleInit() {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_KEY;
    if (!url || !key) {
      this.logger.error('Missing SUPABASE_URL or SUPABASE_KEY in environment');
      throw new Error('Missing SUPABASE_URL or SUPABASE_KEY in environment');
    }

    this.client = createClient(url, key, { auth: { persistSession: false } });
    this.logger.log('Supabase client initialized');
  }

  getClient(): SupabaseClient {
    return this.client;
  }

  async uploadImage(
    bucket: string,
    path: string,
    file: any,
    contentType?: string,
    options: Record<string, any> = {},
  ) {
    const uploadOptions: any = { ...options };
    if (contentType) uploadOptions.contentType = contentType;

    const { data, error } = await this.client.storage
      .from(bucket)
      .upload(path, file, uploadOptions);
    if (error) throw error;
    return data;
  }

  getPublicUrl(bucket: string, path: string): string {
    const { data } = this.client.storage.from(bucket).getPublicUrl(path);
    return data?.publicUrl ?? null;
  }

  async listImages(
    bucket: string,
    prefix?: string,
    options?: { limit?: number; offset?: number },
  ) {
    const { data, error } = await this.client.storage
      .from(bucket)
      .list(prefix ?? '', options ?? {});
    if (error) throw error;
    return data;
  }

  async insertRow(table: string, row: Record<string, any>) {
    const { data, error } = await this.client.from(table).insert(row).select();
    if (error) throw error;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return data;
  }

  async selectRows(table: string, columns = '*', match?: Record<string, any>) {
    let query = this.client.from(table).select(columns);
    if (match) query = query.match(match);
    const { data, error } = await query;
    if (error) throw error;
    return data;
  }
}
