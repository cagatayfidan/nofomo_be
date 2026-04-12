import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { DigestsService } from './digests.service';
import { UpdateProgressDto } from './dto/update-progress.dto';

interface AuthUser {
  id: string;
  username: string;
}

@ApiTags('digests')
@Controller('digests')
export class DigestsController {
  constructor(private readonly digestsService: DigestsService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all unread digests for the current user' })
  findForUser(@CurrentUser() user: AuthUser) {
    return this.digestsService.findForUser(String(user.id));
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get a single digest with all its cards' })
  findOne(@Param('id') id: string) {
    return this.digestsService.findOne(id);
  }

  @Post(':id/progress')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update the current card index for this digest' })
  updateProgress(
    @CurrentUser() user: AuthUser,
    @Param('id') digestId: string,
    @Body() dto: UpdateProgressDto,
  ) {
    return this.digestsService.updateProgress(
      String(user.id),
      digestId,
      dto.cardIndex,
    );
  }

  @Post(':id/complete')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Mark this digest as completed for the current user',
  })
  completeDigest(@CurrentUser() user: AuthUser, @Param('id') digestId: string) {
    return this.digestsService.completeDigest(String(user.id), digestId);
  }
}
