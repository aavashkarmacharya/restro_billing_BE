import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuService } from './menu.service';
import { MenuController } from './menu.controller';
import { Menu } from './entities/menu.entity';
import { MenuCatalog } from './entities/menu-catalog.entity';
import { MenuItem } from './entities/menu-item.entity';
import { MenuCatalogService } from './menu-catalog.service';
import { MenuCatalogController } from './menu-catalog.controller';
import { MenuItemService } from './menu-item.service';
import { MenuItemController } from './menu-item.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Menu, MenuCatalog, MenuItem])],
  controllers: [MenuController, MenuCatalogController, MenuItemController],
  providers: [MenuService, MenuCatalogService, MenuItemService],
})
export class MenuModule {}
