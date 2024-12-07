import { Controller, Get, Post, Body, Param, Res, ValidationPipe } from '@nestjs/common';
import { Response } from 'express';
import { UrlService } from './url.service';
import { CreateUrlDto } from './dto/create-url.dto';

@Controller()
export class UrlController {
  constructor(private readonly urlService: UrlService) {}

  @Post('api/v1/urls')
  create(@Body(ValidationPipe) createUrlDto: CreateUrlDto) {
    const url = this.urlService.create(createUrlDto);
    return {
      success: true,
      data: {
        id: url.id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `http://localhost:3001/${url.shortCode}`,
        clicks: url.clicks,
        expiresAt: url.expiresAt,
        createdAt: url.createdAt,
      },
    };
  }

  @Get('api/v1/urls')
  findAll() {
    const urls = this.urlService.findAll();
    return {
      success: true,
      data: urls.map(url => ({
        id: url.id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `http://localhost:3001/${url.shortCode}`,
        clicks: url.clicks,
        expiresAt: url.expiresAt,
        createdAt: url.createdAt,
      })),
    };
  }

  @Get('api/v1/urls/:shortCode')
  getUrl(@Param('shortCode') shortCode: string) {
    const url = this.urlService.findByShortCode(shortCode);
    return {
      success: true,
      data: {
        originalUrl: url.originalUrl,
        clicks: url.clicks,
      },
    };
  }

  @Get('api/v1/urls/:shortCode/stats')
  getStats(@Param('shortCode') shortCode: string) {
    const url = this.urlService.getStats(shortCode);
    return {
      success: true,
      data: {
        id: url.id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `http://localhost:3001/${url.shortCode}`,
        clicks: url.clicks,
        expiresAt: url.expiresAt,
        createdAt: url.createdAt,
      },
    };
  }

  @Get(':shortCode')
  redirect(@Param('shortCode') shortCode: string, @Res() res: Response) {
    const url = this.urlService.incrementClicks(shortCode);
    return res.redirect(url.originalUrl);
  }
}