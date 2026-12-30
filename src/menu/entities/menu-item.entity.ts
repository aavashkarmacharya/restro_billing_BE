import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { MenuCatalog } from './menu-catalog.entity';

export enum MenuItemType {
  VEG = 'veg',
  NON_VEG = 'non-veg',
}

@Entity('menu_items')
export class MenuItem {
  @PrimaryGeneratedColumn({ name: 'itemID' })
  @ApiProperty({ example: 1, description: 'Menu item ID' })
  itemId: number;

  @Column()
  @ApiProperty({ example: 'Cappuccino' })
  name: string;

  @Column({ type: 'simple-enum', enum: MenuItemType })
  @ApiProperty({ enum: MenuItemType, enumName: 'MenuItemType' })
  type: MenuItemType;

  @ManyToOne(() => MenuCatalog, (catalog) => catalog.items, {
    onDelete: 'CASCADE',
  })
  @ApiProperty({ type: () => MenuCatalog, required: false })
  catalog: MenuCatalog;
}
