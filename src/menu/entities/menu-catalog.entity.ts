import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Menu } from './menu.entity';
import { MenuItem } from './menu-item.entity';

@Entity('menu_catalogs')
export class MenuCatalog {
  @PrimaryGeneratedColumn({ name: 'menuCatalogID' })
  @ApiProperty({ example: 1, description: 'Menu catalog ID' })
  menuCatalogId: number;

  @Column()
  @ApiProperty({ example: 'Hot Drinks' })
  catalogName: string;

  @Column({ type: 'text' })
  @ApiProperty({ example: 'Coffee, tea, and other hot beverages' })
  description: string;

  @ManyToOne(() => Menu, (menu) => menu.catalogs, { onDelete: 'CASCADE' })
  @ApiProperty({ type: () => Menu, required: false })
  menu: Menu;

  @OneToMany(() => MenuItem, (item) => item.catalog)
  @ApiProperty({ type: () => [MenuItem], required: false })
  items: MenuItem[];
}
