import { Injectable, NotFoundException } from '@nestjs/common';
import { Url } from './url.entity';
import { CreateUrlDto } from './dto/create-url.dto';

@Injectable()
export class UrlService {
  private urls: Url[] = [];
  private idCounter = 1;

  private generateShortCode(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    // Check if code already exists
    if (this.urls.find(url => url.shortCode === result)) {
      return this.generateShortCode();
    }
    
    return result;
  }

  create(createUrlDto: CreateUrlDto): Url {
    const url = new Url({
      id: this.idCounter++,
      originalUrl: createUrlDto.originalUrl,
      shortCode: this.generateShortCode(),
      expiresAt: createUrlDto.expiresAt ? new Date(createUrlDto.expiresAt) : undefined,
    });

    this.urls.push(url);
    return url;
  }

  findAll(): Url[] {
    return this.urls.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  findByShortCode(shortCode: string): Url {
    const url = this.urls.find(u => u.shortCode === shortCode);
    if (!url) {
      throw new NotFoundException('URL not found');
    }

    if (url.expiresAt && url.expiresAt < new Date()) {
      throw new NotFoundException('URL has expired');
    }

    return url;
  }

  incrementClicks(shortCode: string): Url {
    const url = this.findByShortCode(shortCode);
    url.clicks++;
    url.updatedAt = new Date();
    return url;
  }

  getStats(shortCode: string): Url {
    return this.findByShortCode(shortCode);
  }
}