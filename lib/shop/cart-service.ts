// lib/shop/cart-service.ts

import { API_URL } from '@/config'

export const getCart = async (
  userId?: string
) => {
  try {
    const localUser =
      localStorage.getItem('user')

    const finalUserId =
      localUser && localUser !== ''
        ? localUser
        : userId

    const response = await fetch(
      `${API_URL}/get-cart/by/${finalUserId}`
    )

    const result =
      await response.json()

    return result
  } catch (error) {
    console.log(
      'Get cart error:',
      error
    )

    return null
  }
}
