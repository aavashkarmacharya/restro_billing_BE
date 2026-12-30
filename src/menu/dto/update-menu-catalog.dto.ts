import { PartialType } from '@nestjs/swagger';
import { CreateMenuCatalogDto } from './create-menu-catalog.dto';

export class UpdateMenuCatalogDto extends PartialType(CreateMenuCatalogDto) {}
