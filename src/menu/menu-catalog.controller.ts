import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { CreateMenuCatalogDto } from './dto/create-menu-catalog.dto';
import { UpdateMenuCatalogDto } from './dto/update-menu-catalog.dto';
import { MenuCatalogService } from './menu-catalog.service';
import { MenuCatalog } from './entities/menu-catalog.entity';

@Controller('menu-catalogs')
@ApiTags('menu catalogs')
export class MenuCatalogController {
  constructor(private readonly catalogService: MenuCatalogService) {}

  @Post()
  @ApiOperation({ summary: 'Create a menu catalog' })
  @ApiCreatedResponse({
    description: 'The created menu catalog',
    type: MenuCatalog,
  })
  create(@Body() dto: CreateMenuCatalogDto) {
    return this.catalogService.create(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'List menu catalogs, optionally filtered by menu ID',
  })
  @ApiQuery({
    name: 'menuId',
    required: false,
    type: Number,
    description: 'Filter catalogs by their parent menu ID',
  })
  @ApiOkResponse({
    description: 'Menu catalogs with their items and parent menu',
    type: MenuCatalog,
    isArray: true,
  })
  findAll(
    @Query('menuId', new ParseIntPipe({ optional: true })) menuId?: number,
  ) {
    return this.catalogService.findAll(menuId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a menu catalog by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Menu catalog ID' })
  @ApiOkResponse({
    description: 'The requested menu catalog',
    type: MenuCatalog,
  })
  @ApiNotFoundResponse({ description: 'Menu catalog not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.catalogService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a menu catalog' })
  @ApiParam({ name: 'id', type: Number, description: 'Menu catalog ID' })
  @ApiOkResponse({ description: 'The updated menu catalog', type: MenuCatalog })
  @ApiNotFoundResponse({ description: 'Menu catalog not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMenuCatalogDto,
  ) {
    return this.catalogService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a menu catalog' })
  @ApiParam({ name: 'id', type: Number, description: 'Menu catalog ID' })
  @ApiOkResponse({
    description: 'Deletion result',
    schema: { example: { deleted: true } },
  })
  @ApiNotFoundResponse({ description: 'Menu catalog not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.catalogService.remove(id);
  }
}
