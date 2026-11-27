// Memuat bank soal dari file JSON (soal tidak boleh ditulis langsung di komponen).

import prasyaratJson from '../data/soal/prasyarat.json'
import type { BankPrasyarat } from '../types'

export const BANK_PRASYARAT = prasyaratJson as BankPrasyarat
