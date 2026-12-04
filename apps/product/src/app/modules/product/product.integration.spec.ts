import { PostgreSqlContainer, StartedPostgreSqlContainer } from '@testcontainers/postgresql'
import { HttpStatus } from '@nestjs/common'
import { DataSource } from 'typeorm'
import { SnakeNamingStrategy } from 'typeorm-naming-strategies'
import { randomUUID } from 'node:crypto'
import { Product } from '@common/entities/product.entity'
import { ERROR_CODE } from '@common/constants/enum/error-code.enum'
import type { CreateProductRequestDto } from '@common/interfaces/gateway/product'
import { CreateProductTable1795442104441 } from '../../../migrations/1795442104441-CreateProductTable'
import { ProductController } from './controllers/product.controller'
import { ProductService } from './services/product.service'
import { ProductRepo } from './repos/product.repo'

// shortcut: @nestjs/*, uuid v14 là ESM-only, jest (CommonJS) chưa load được; mock decorator + wire tay thay vì @nestjs/testing tới khi jest chạy ESM.
jest.mock('@nestjs/common', () => ({
  Injectable: () => () => undefined,
  Controller: () => () => undefined,
  UseInterceptors: () => () => undefined,
  BadRequestException: class BadRequestException extends Error {},
  HttpStatus: { OK: 200 },
}))
jest.mock('@nestjs/microservices', () => ({ MessagePattern: () => () => undefined }))
jest.mock('@nestjs/typeorm', () => ({ InjectRepository: () => () => undefined }))
jest.mock('@common/interceptors/tcp-logging.interceptor', () => ({
  TcpLoggingInterceptor: class {},
}))
jest.mock('@common/decorators/request-param.decorator', () => ({
  RequestParams: () => () => undefined,
}))
jest.mock('@common/interfaces/gateway/product', () => ({ CreateProductRequestDto: class {} }))
jest.mock('uuid', () => ({ v7: () => randomUUID() }))

describe('Product Integration', () => {
  let postgresContainer: StartedPostgreSqlContainer
  let dataSource: DataSource
  let repo: ProductRepo
  let controller: ProductController

  beforeAll(async () => {
    postgresContainer = await new PostgreSqlContainer('postgres:16-alpine').start()

    // Giữ giống data-source.ts; schema tạo bằng migration thật, không dùng synchronize.
    dataSource = await new DataSource({
      type: 'postgres',
      url: postgresContainer.getConnectionUri(),
      entities: [Product],
      migrations: [CreateProductTable1795442104441],
      namingStrategy: new SnakeNamingStrategy(),
    }).initialize()
    await dataSource.runMigrations()

    repo = new ProductRepo(dataSource.getRepository(Product))
    controller = new ProductController(new ProductService(repo))
  }, 120000) // pull image + start container

  afterAll(async () => {
    await dataSource?.destroy()
    await postgresContainer?.stop()
  })

  afterEach(async () => {
    await dataSource.getRepository(Product).clear()
  })

  it('should create a product and persist it', async () => {
    const createDto: CreateProductRequestDto = {
      name: 'Test Product',
      sku: 'TEST-SKU',
      description: 'Test Description',
      price: 100,
      unit: 'pcs',
      vatRate: 10,
    }

    const response = await controller.create(createDto)

    expect(response.statusCode).toBe(HttpStatus.OK)
    expect(response.data).toMatchObject(createDto)

    const saved = await repo.findById(response.data?.id ?? '')
    expect(saved).toMatchObject(createDto)
  })

  it('should reject a product whose sku or name already exists', async () => {
    await repo.create({ name: 'Product 1', sku: 'SKU-1', price: 10, unit: 'pcs', vatRate: 10 })

    await expect(
      controller.create({ name: 'Other', sku: 'SKU-1', price: 20, unit: 'box', vatRate: 8 })
    ).rejects.toThrow(ERROR_CODE.PRODUCT_ALREADY_EXISTS)
    expect(await repo.findAll()).toHaveLength(1)
  })

  it('should get list of products', async () => {
    await repo.create({ name: 'Product 1', sku: 'SKU-1', price: 10, unit: 'pcs', vatRate: 10 })
    await repo.create({ name: 'Product 2', sku: 'SKU-2', price: 20, unit: 'box', vatRate: 8 })

    const response = await controller.getList()

    expect(response.statusCode).toBe(HttpStatus.OK)
    expect(response.data?.map((p) => p.sku).sort()).toEqual(['SKU-1', 'SKU-2'])
  })
})
