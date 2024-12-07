export class Url {
  id: number;
  originalUrl: string;
  shortCode: string;
  clicks: number;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Url>) {
    Object.assign(this, partial);
    this.clicks = this.clicks || 0;
    this.createdAt = this.createdAt || new Date();
    this.updatedAt = this.updatedAt || new Date();
  }
}