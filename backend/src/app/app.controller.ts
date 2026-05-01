/* eslint-disable @typescript-eslint/no-explicit-any */
import { Controller, Get} from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  [x: string]: any;
  constructor(private readonly appService: AppService) {}

  @Get()
  findAll() {
    return this.appService.getData();
  }
  
}
