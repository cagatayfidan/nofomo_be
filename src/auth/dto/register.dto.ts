import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'john' })
  username: string;

  @ApiProperty({ example: 'secret123' })
  password: string;
}
