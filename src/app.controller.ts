import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller() // Decorator
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get() // Decorator
  getHello(): string {
    return this.appService.getHello();
  }
  @Get("detail")
  public getDetail(): string {
    return this.appService.getDetail();
  }
}
  