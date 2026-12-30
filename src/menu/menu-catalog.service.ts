import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMenuCatalogDto } from './dto/create-menu-catalog.dto';
import { UpdateMenuCatalogDto } from './dto/update-menu-catalog.dto';
import { MenuCatalog } from './entities/menu-catalog.entity';
import { Menu } from './entities/menu.entity';

@Injectable()
export class MenuCatalogService {
  constructor(
    @InjectRepository(MenuCatalog)
    private readonly catalogRepository: Repository<MenuCatalog>,
    @InjectRepository(Menu)
    private readonly menuRepository: Repository<Menu>,
  ) {}

  create(dto: CreateMenuCatalogDto) {
    return this.saveWithMenu(dto.menuId, dto);
  }

  findAll(menuId?: number) {
    return this.catalogRepository.find({
      where: menuId === undefined ? undefined : { menu: { menuId } },
      relations: { menu: true, items: true },
    });
  }

  async findOne(id: number) {
    const catalog = await this.catalogRepository.findOne({
      where: { menuCatalogId: id },
      relations: { items: true },
    });
    if (!catalog) throw new NotFoundException(`Menu catalog ${id} not found`);
    return catalog;
  }

  async update(id: number, dto: UpdateMenuCatalogDto) {
    const catalog = await this.findOne(id);
    Object.assign(catalog, dto);
    if (dto.menuId !== undefined) {
      catalog.menu = await this.findMenu(dto.menuId);
    }
    return this.catalogRepository.save(catalog);
  }

  async remove(id: number) {
    const catalog = await this.findOne(id);
    await this.catalogRepository.remove(catalog);
    return { deleted: true };
  }

  private async saveWithMenu(menuId: number, dto: CreateMenuCatalogDto) {
    const menu = await this.findMenu(menuId);
    const catalog = this.catalogRepository.create({
      catalogName: dto.catalogName,
      description: dto.description,
      menu,
    });
    return this.catalogRepository.save(catalog);
  }

  private async findMenu(id: number) {
    const menu = await this.menuRepository.findOneBy({ menuId: id });
    if (!menu) throw new NotFoundException(`Menu ${id} not found`);
    return menu;
  }
}
