import { Test, TestingModule } from '@nestjs/testing';
import { UrlService } from './url.service';
import { NotFoundException } from '@nestjs/common';

describe('UrlService', () => {
  let service: UrlService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UrlService],
    }).compile();

    service = module.get<UrlService>(UrlService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a short URL', () => {
    const createUrlDto = {
      originalUrl: 'https://example.com/very-long-url',
    };

    const url = service.create(createUrlDto);

    expect(url).toBeDefined();
    expect(url.originalUrl).toBe(createUrlDto.originalUrl);
    expect(url.shortCode).toBeDefined();
    expect(url.shortCode.length).toBe(6);
    expect(url.clicks).toBe(0);
  });

  it('should find URL by short code', () => {
    const createUrlDto = {
      originalUrl: 'https://example.com/test',
    };

    const createdUrl = service.create(createUrlDto);
    const foundUrl = service.findByShortCode(createdUrl.shortCode);

    expect(foundUrl).toBeDefined();
    expect(foundUrl.id).toBe(createdUrl.id);
    expect(foundUrl.originalUrl).toBe(createdUrl.originalUrl);
  });

  it('should throw NotFoundException for non-existent short code', () => {
    expect(() => {
      service.findByShortCode('nonexistent');
    }).toThrow(NotFoundException);
  });

  it('should increment clicks', () => {
    const createUrlDto = {
      originalUrl: 'https://example.com/test',
    };

    const createdUrl = service.create(createUrlDto);
    const updatedUrl = service.incrementClicks(createdUrl.shortCode);

    expect(updatedUrl.clicks).toBe(1);
  });

  it('should handle expired URLs', () => {
    const createUrlDto = {
      originalUrl: 'https://example.com/expired',
      expiresAt: '2020-01-01T00:00:00Z',
    };

    const createdUrl = service.create(createUrlDto);

    expect(() => {
      service.findByShortCode(createdUrl.shortCode);
    }).toThrow(NotFoundException);
  });
});