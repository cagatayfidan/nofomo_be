import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class UpdateProgressDto {
  @ApiProperty({ description: 'Zero-based index of the current card' })
  @IsInt()
  @Min(0)
  cardIndex: number;
}
