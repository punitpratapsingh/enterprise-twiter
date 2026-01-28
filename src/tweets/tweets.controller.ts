import { Controller, Post, Get, Body, Req } from '@nestjs/common';
import { TweetsService } from './tweets.service';
import { CreateTweetDto } from './dto/create-tweet.dto';

@Controller('tweets')
export class TweetsController {
  constructor(private readonly tweetsService: TweetsService) {}

  @Post()
  create(@Body() dto: CreateTweetDto, @Req() req) {
    return this.tweetsService.create(dto, req.user);
  }

  @Get('timeline')
  timeline(@Req() req) {
    return this.tweetsService.timeline(req.user);
  }
}
