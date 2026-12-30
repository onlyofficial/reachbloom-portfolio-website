import { Poppins } from 'next/font/google'

/** Pair with the `proof-clean` class, which reads `--font-proof`. */
export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-proof',
})
