import {
  ConflictException,
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { Menu } from './entities/menu.entity';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(Menu) private readonly menuRepository: Repository<Menu>,
  ) {}

  async create(createMenuDto: CreateMenuDto) {
    this.validateCode(createMenuDto.code);
    if (await this.menuRepository.findOneBy({ code: createMenuDto.code })) {
      throw new ConflictException(
        `Menu code ${createMenuDto.code} already exists`,
      );
    }
    return this.menuRepository.save(this.menuRepository.create(createMenuDto));
  }

  findAll(menuId?: number, code?: string) {
    return this.menuRepository.find({
      where: {
        ...(menuId === undefined ? {} : { menuId }),
        ...(code === undefined ? {} : { code }),
      },
      relations: { catalogs: { items: true } },
    });
  }

  async findOne(id: number) {
    const menu = await this.menuRepository.findOne({
      where: { menuId: id },
      relations: { catalogs: { items: true } },
    });
    if (!menu) throw new NotFoundException(`Menu ${id} not found`);
    return menu;
  }

  async update(id: number, updateMenuDto: UpdateMenuDto) {
    const menu = await this.findOne(id);
    if (updateMenuDto.code !== undefined) {
      this.validateCode(updateMenuDto.code);
      const existingMenu = await this.menuRepository.findOneBy({
        code: updateMenuDto.code,
      });
      if (existingMenu && existingMenu.menuId !== id) {
        throw new ConflictException(
          `Menu code ${updateMenuDto.code} already exists`,
        );
      }
    }
    Object.assign(menu, updateMenuDto);
    return this.menuRepository.save(menu);
  }

  async remove(id: number) {
    const menu = await this.findOne(id);
    await this.menuRepository.remove(menu);
    return { deleted: true };
  }

  private validateCode(code: string) {
    if (!/^[A-Za-z0-9]{4}$/.test(code ?? '')) {
      throw new BadRequestException(
        'Menu code must be exactly four letters or numbers with no symbols',
      );
    }
  }
}
