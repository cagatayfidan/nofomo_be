import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'john' })
  username: string;

  @ApiProperty({ example: 'secret123' })
  password: string;
}
