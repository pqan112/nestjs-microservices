import { BadRequestException } from '@nestjs/common'
import type { CreateProductRequestDto } from '@common/interfaces/gateway/product'
import { ERROR_CODE } from '@common/constants/enum/error-code.enum'
import { ProductRepo } from '../repos/product.repo'
import { ProductService } from './product.service'

// shortcut: @nestjs/common v12 là ESM-only, jest (CommonJS) chưa load được; mock decorator + exception tới khi jest chạy ESM.
jest.mock('@nestjs/common', () => ({
  Injectable: () => () => undefined,
  BadRequestException: class BadRequestException extends Error {},
}))
jest.mock('../repos/product.repo', () => ({ ProductRepo: class {} }))

describe('ProductService', () => {
  const productRepo = {
    exists: jest.fn(),
    create: jest.fn(),
    findAll: jest.fn(),
  }
  let service: ProductService

  beforeEach(() => {
    jest.clearAllMocks()
    service = new ProductService(productRepo as unknown as ProductRepo)
  })

  describe('create', () => {
    const createDto: CreateProductRequestDto = {
      sku: 'SKU-001',
      name: 'Test Product',
      description: 'Test Description',
      price: 100,
      unit: 'pcs',
      vatRate: 10,
    }

    it('should create a product when it does not exist', async () => {
      const created = { id: '1', ...createDto, createdAt: new Date(), updatedAt: new Date() }
      productRepo.exists.mockResolvedValue(false)
      productRepo.create.mockResolvedValue(created)

      const result = await service.create(createDto)

      expect(productRepo.exists).toHaveBeenCalledWith(createDto.sku, createDto.name)
      expect(productRepo.create).toHaveBeenCalledWith(createDto)
      expect(result).toEqual(created)
    })

    it('should throw BadRequestException when product already exists', async () => {
      productRepo.exists.mockResolvedValue(true)

      const promise = service.create(createDto)

      await expect(promise).rejects.toThrow(BadRequestException)
      await expect(promise).rejects.toThrow(ERROR_CODE.PRODUCT_ALREADY_EXISTS)
      expect(productRepo.exists).toHaveBeenCalledWith(createDto.sku, createDto.name)
      expect(productRepo.create).not.toHaveBeenCalled()
    })
  })

  describe('getList', () => {
    it('should return all products', async () => {
      const products = [
        { id: '1', sku: 'SKU-1', name: 'P1', price: 100, unit: 'pcs', vatRate: 10 },
        { id: '2', sku: 'SKU-2', name: 'P2', price: 200, unit: 'box', vatRate: 8 },
      ]
      productRepo.findAll.mockResolvedValue(products)

      const result = await service.getList()

      expect(productRepo.findAll).toHaveBeenCalled()
      expect(result).toEqual(products)
    })
  })
})
