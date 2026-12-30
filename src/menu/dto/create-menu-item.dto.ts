import { MenuItemType } from '../entities/menu-item.entity';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMenuItemDto {
  @ApiProperty({
    example: 1,
    description: 'ID of the catalog this item belongs to',
  })
  menuCatalogId: number;

  @ApiProperty({ example: 'Cappuccino', description: 'Menu item name' })
  name: string;

  @ApiProperty({
    enum: MenuItemType,
    enumName: 'MenuItemType',
    example: MenuItemType.VEG,
  })
  type: MenuItemType;
}
