import { ApiProperty } from '@nestjs/swagger';

export class CreateMenuDto {
  @ApiProperty({ example: 'Breakfast Menu', description: 'Menu name' })
  name: string;

  @ApiProperty({
    example: 'M123',
    minLength: 4,
    maxLength: 4,
    pattern: '^[A-Za-z0-9]{4}$',
    description: 'Unique four-character alphanumeric menu code',
  })
  code: string;
}
