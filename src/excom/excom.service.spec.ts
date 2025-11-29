import { Test, TestingModule } from '@nestjs/testing';
import { ExcomService } from './excom.service';

describe('ExcomService', () => {
  let service: ExcomService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExcomService],
    }).compile();

    service = module.get<ExcomService>(ExcomService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
