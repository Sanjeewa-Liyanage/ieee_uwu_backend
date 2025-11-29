import { Test, TestingModule } from '@nestjs/testing';
import { ExcomController } from './excom.controller';

describe('ExcomController', () => {
  let controller: ExcomController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExcomController],
    }).compile();

    controller = module.get<ExcomController>(ExcomController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
