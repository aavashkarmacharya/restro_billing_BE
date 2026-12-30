import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MenuService } from './menu.service';
import { Menu } from './entities/menu.entity';

describe('MenuService', () => {
  let service: MenuService;
  let repository: {
    create: jest.Mock;
    find: jest.Mock;
    findOne: jest.Mock;
    findOneBy: jest.Mock;
    save: jest.Mock;
    remove: jest.Mock;
  };

  beforeEach(async () => {
    repository = {
      create: jest.fn(),
      find: jest.fn(),
      findOne: jest.fn(),
      findOneBy: jest.fn(),
      save: jest.fn(),
      remove: jest.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MenuService,
        {
          provide: getRepositoryToken(Menu),
          useValue: repository,
        },
      ],
    }).compile();

    service = module.get<MenuService>(MenuService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('filters menus by ID and code', async () => {
    repository.find.mockResolvedValue([]);

    await service.findAll(7, 'M123');

    expect(repository.find).toHaveBeenCalledWith({
      where: { menuId: 7, code: 'M123' },
      relations: { catalogs: { items: true } },
    });
  });

  it('rejects menu codes that are not exactly four alphanumeric characters', async () => {
    await expect(
      service.create({ name: 'Breakfast', code: 'AB-1' }),
    ).rejects.toThrow(
      'Menu code must be exactly four letters or numbers with no symbols',
    );
  });

  it('rejects a menu code already in use', async () => {
    repository.findOneBy.mockResolvedValue({ menuId: 1, code: 'M123' });

    await expect(
      service.create({ name: 'Breakfast', code: 'M123' }),
    ).rejects.toThrow('Menu code M123 already exists');
  });
});
