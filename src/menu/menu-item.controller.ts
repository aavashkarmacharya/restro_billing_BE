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
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { UpdateMenuItemDto } from './dto/update-menu-item.dto';
import { MenuItemService } from './menu-item.service';
import { MenuItem } from './entities/menu-item.entity';

@Controller('menu-items')
@ApiTags('menu items')
export class MenuItemController {
  constructor(private readonly itemService: MenuItemService) {}

  @Post()
  @ApiOperation({ summary: 'Create a menu item' })
  @ApiCreatedResponse({ description: 'The created menu item', type: MenuItem })
  create(@Body() dto: CreateMenuItemDto) {
    return this.itemService.create(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'List menu items, optionally filtered by menu or catalog ID',
  })
  @ApiQuery({ name: 'menuId', required: false, type: Number })
  @ApiQuery({ name: 'menuCatalogId', required: false, type: Number })
  @ApiOkResponse({ description: 'Menu items', type: MenuItem, isArray: true })
  findAll(
    @Query('menuId', new ParseIntPipe({ optional: true })) menuId?: number,
    @Query('menuCatalogId', new ParseIntPipe({ optional: true }))
    menuCatalogId?: number,
  ) {
    return this.itemService.findAll(menuId, menuCatalogId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a menu item by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Menu item ID' })
  @ApiOkResponse({ description: 'The requested menu item', type: MenuItem })
  @ApiNotFoundResponse({ description: 'Menu item not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.itemService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a menu item' })
  @ApiParam({ name: 'id', type: Number, description: 'Menu item ID' })
  @ApiOkResponse({ description: 'The updated menu item', type: MenuItem })
  @ApiNotFoundResponse({ description: 'Menu item not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMenuItemDto,
  ) {
    return this.itemService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a menu item' })
  @ApiParam({ name: 'id', type: Number, description: 'Menu item ID' })
  @ApiOkResponse({
    description: 'Deletion result',
    schema: { example: { deleted: true } },
  })
  @ApiNotFoundResponse({ description: 'Menu item not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.itemService.remove(id);
  }
}
