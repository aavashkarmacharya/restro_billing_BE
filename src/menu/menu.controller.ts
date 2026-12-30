import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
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
import { MenuService } from './menu.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { Menu } from './entities/menu.entity';

@Controller('menu')
@ApiTags('menus')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  @Post()
  @ApiOperation({ summary: 'Create a menu' })
  @ApiCreatedResponse({ description: 'The created menu', type: Menu })
  create(@Body() createMenuDto: CreateMenuDto) {
    return this.menuService.create(createMenuDto);
  }

  @Get()
  @ApiOperation({ summary: 'List menus, optionally filtered by ID or code' })
  @ApiQuery({ name: 'menuId', required: false, type: Number })
  @ApiQuery({
    name: 'code',
    required: false,
    type: String,
    description: 'Four-character alphanumeric menu code',
  })
  @ApiOkResponse({
    description: 'Menus with their catalogs and items',
    type: Menu,
    isArray: true,
  })
  findAll(
    @Query('menuId', new ParseIntPipe({ optional: true })) menuId?: number,
    @Query('code') code?: string,
  ) {
    return this.menuService.findAll(menuId, code);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a menu by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Menu ID' })
  @ApiOkResponse({ description: 'The requested menu', type: Menu })
  @ApiNotFoundResponse({ description: 'Menu not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menuService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a menu' })
  @ApiParam({ name: 'id', type: Number, description: 'Menu ID' })
  @ApiOkResponse({ description: 'The updated menu', type: Menu })
  @ApiNotFoundResponse({ description: 'Menu not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMenuDto: UpdateMenuDto,
  ) {
    return this.menuService.update(id, updateMenuDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a menu' })
  @ApiParam({ name: 'id', type: Number, description: 'Menu ID' })
  @ApiOkResponse({
    description: 'Deletion result',
    schema: { example: { deleted: true } },
  })
  @ApiNotFoundResponse({ description: 'Menu not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.menuService.remove(id);
  }
}
