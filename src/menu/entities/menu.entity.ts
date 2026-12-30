import { Entity, OneToMany, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { MenuCatalog } from './menu-catalog.entity';

@Entity('menus')
export class Menu {
  @PrimaryGeneratedColumn({ name: 'menuID' })
  @ApiProperty({ example: 1, description: 'Menu ID' })
  menuId: number;

  @Column()
  @ApiProperty({ example: 'Breakfast Menu' })
  name: string;

  @Column({ length: 4, unique: true })
  @ApiProperty({
    example: 'M123',
    minLength: 4,
    maxLength: 4,
    pattern: '^[A-Za-z0-9]{4}$',
    description: 'Unique four-character alphanumeric menu code',
  })
  code: string;

  @OneToMany(() => MenuCatalog, (catalog) => catalog.menu)
  @ApiProperty({ type: () => [MenuCatalog], required: false })
  catalogs: MenuCatalog[];
}
