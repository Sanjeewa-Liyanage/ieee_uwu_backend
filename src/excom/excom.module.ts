import { Module } from '@nestjs/common';
import { ExcomService } from './excom.service';
import { ExcomController } from './excom.controller';
import { SupabaseModule } from 'src/supabase/supabase.module';

@Module({
  imports: [SupabaseModule],
  providers: [ExcomService],
  controllers: [ExcomController],
})
export class ExcomModule {}
