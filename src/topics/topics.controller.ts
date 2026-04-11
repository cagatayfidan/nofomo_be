import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { TopicsService } from './topics.service';

interface AuthUser {
  id: string;
  username: string;
}

@ApiTags('topics')
@Controller('topics')
export class TopicsController {
  constructor(private readonly topicsService: TopicsService) {}

  @Get()
  @ApiOperation({ summary: 'List all topics' })
  findAll() {
    return this.topicsService.findAll();
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List topics the authenticated user subscribes to' })
  findMine(@CurrentUser() user: AuthUser) {
    return this.topicsService.findByUser(String(user.id));
  }

  @Post(':id/subscribe')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Subscribe current user to a topic' })
  subscribe(@CurrentUser() user: AuthUser, @Param('id') topicId: string) {
    return this.topicsService.subscribe(String(user.id), topicId);
  }

  @Delete(':id/subscribe')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Unsubscribe current user from a topic' })
  unsubscribe(@CurrentUser() user: AuthUser, @Param('id') topicId: string) {
    return this.topicsService.unsubscribe(String(user.id), topicId);
  }
}
