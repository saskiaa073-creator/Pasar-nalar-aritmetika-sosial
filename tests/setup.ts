import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Setelah setiap tes: bersihkan tampilan dan isi localStorage.
afterEach(() => {
  cleanup()
  window.localStorage.clear()
})
