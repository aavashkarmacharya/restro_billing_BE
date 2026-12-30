import { ApiProperty } from '@nestjs/swagger';

export class CreateMenuCatalogDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the menu this catalog belongs to',
  })
  menuId: number;

  @ApiProperty({ example: 'Hot Drinks', description: 'Catalog name' })
  catalogName: string;

  @ApiProperty({ example: 'Coffee, tea, and other hot beverages' })
  description: string;
}
