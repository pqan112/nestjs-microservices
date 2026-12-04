import axios from 'axios'
import { ROLE_ID } from '@common/constants/enum/role.enum'
// type-only imports: @nestjs/* v12 is ESM-only, ts-jest (commonjs) cannot load it at runtime
import type { CreateUserRequestDto } from '@common/interfaces/gateway/user'
import type { LoginRequestDto, LoginResponseDto } from '@common/interfaces/gateway/authorizer'

export interface TestUserCredentials {
  email: string
}

export const getAccessToken = async (): Promise<{
  accessToken: string
  user: TestUserCredentials
}> => {
  const testEmail = `test${Date.now()}@example.com`
  const testPassword = 'Password@123'

  const testUser: CreateUserRequestDto = {
    firstName: 'Test',
    lastName: 'User',
    email: testEmail,
    password: testPassword,
    roles: [ROLE_ID.ADMINISTRATOR],
  }

  // 1. Register
  try {
    await axios.post('/user', testUser)
  } catch (e) {
    const message = axios.isAxiosError(e) ? e.response?.data?.message : undefined
    console.warn('Registration failed/skipped (user might exist)', message ?? (e as Error).message)
  }

  // 2. Login
  try {
    const loginPayload: LoginRequestDto = { username: testEmail, password: testPassword }
    const res = await axios.post<{ data: LoginResponseDto }>('/authorizer/login', loginPayload)
    const accessToken = res.data.data.accessToken

    if (!accessToken) {
      throw new Error('No access token received')
    }

    return { accessToken, user: { email: testEmail } }
  } catch (e) {
    console.error('Login failed', axios.isAxiosError(e) ? e.response?.data : (e as Error).message)
    throw e
  }
}
