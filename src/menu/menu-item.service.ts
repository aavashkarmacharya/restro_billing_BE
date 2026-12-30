import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto';
import { MenuCatalog } from './entities/menu-catalog.entity';
import { MenuItem } from './entities/menu-item.entity';

@Injectable()
export class MenuItemService {
  constructor(
    @InjectRepository(MenuItem)
    private readonly itemRepository: Repository<MenuItem>,
    @InjectRepository(MenuCatalog)
    private readonly catalogRepository: Repository<MenuCatalog>,
  ) {}

  create(dto: CreateMenuItemDto) {
    return this.saveWithCatalog(dto.menuCatalogId, dto);
  }

  findAll(menuId?: number, menuCatalogId?: number) {
    return this.itemRepository.find({
      where:
        menuId === undefined && menuCatalogId === undefined
          ? undefined
          : {
              catalog: {
                ...(menuCatalogId === undefined ? {} : { menuCatalogId }),
                ...(menuId === undefined ? {} : { menu: { menuId } }),
              },
            },
      relations: { catalog: { menu: true } },
    });
  }

  async findOne(id: number) {
    const item = await this.itemRepository.findOne({
      where: { itemId: id },
      relations: { catalog: true },
    });
    if (!item) throw new NotFoundException(`Menu item ${id} not found`);
    return item;
  }

  async update(id: number, dto: UpdateMenuItemDto) {
    const item = await this.findOne(id);
    Object.assign(item, dto);
    if (dto.menuCatalogId !== undefined) {
      item.catalog = await this.findCatalog(dto.menuCatalogId);
    }
    return this.itemRepository.save(item);
  }

  async remove(id: number) {
    const item = await this.findOne(id);
    await this.itemRepository.remove(item);
    return { deleted: true };
  }

  private async saveWithCatalog(catalogId: number, dto: CreateMenuItemDto) {
    const catalog = await this.findCatalog(catalogId);
    const item = this.itemRepository.create({
      name: dto.name,
      type: dto.type,
      catalog,
    });
    return this.itemRepository.save(item);
  }

  private async findCatalog(id: number) {
    const catalog = await this.catalogRepository.findOneBy({
      menuCatalogId: id,
    });
    if (!catalog) throw new NotFoundException(`Menu catalog ${id} not found`);
    return catalog;
  }
}
