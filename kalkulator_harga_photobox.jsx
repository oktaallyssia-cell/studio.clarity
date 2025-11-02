import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { motion } from 'framer-motion'

export default function PriceCalculator() {
  const [sessionHours, setSessionHours] = useState(1)
  const [photos, setPhotos] = useState(5)
  const [albumOption, setAlbumOption] = useState(150)

  const sessionPrice = sessionHours * 200 // avg dari 150–250
  const editingPrice = photos * 50
  const total = sessionPrice + editingPrice + albumOption

  return (
    <motion.div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl border border-slate-200 bg-white">
        <CardContent className="space-y-6 p-6">
          <h1 className="text-2xl font-bold text-slate-800 text-center">💡 Clarity Studio Photobox</h1>
          <p className="text-center text-slate-500 text-sm">Hitung estimasi harga layanan dengan mudah</p>

          {/* Session Hours */}
          <div>
            <Label className="text-slate-700">Durasi Sesi (jam): {sessionHours}</Label>
            <Slider
              min={1}
              max={5}
              step={1}
              value={[sessionHours]}
              onValueChange={(v) => setSessionHours(v[0])}
              className="mt-2"
            />
          </div>

          {/* Photos */}
          <div>
            <Label className="text-slate-700">Jumlah Foto yang Diedit: {photos}</Label>
            <Slider
              min={1}
              max={20}
              step={1}
              value={[photos]}
              onValueChange={(v) => setPhotos(v[0])}
              className="mt-2"
            />
          </div>

          {/* Album */}
          <div>
            <Label className="text-slate-700">Tipe Album (USD {albumOption})</Label>
            <select
              value={albumOption}
              onChange={(e) => setAlbumOption(Number(e.target.value))}
              className="w-full mt-2 p-2 border rounded-lg text-slate-700 focus:ring-2 focus:ring-slate-400"
            >
              <option value={100}>Basic Album - $100</option>
              <option value={200}>Premium Album - $200</option>
              <option value={300}>Luxury Album - $300</option>
            </select>
          </div>

          {/* Total */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center bg-slate-800 text-white py-4 rounded-xl shadow-inner"
          >
            <p className="text-sm">Total Estimasi</p>
            <h2 className="text-3xl font-semibold">USD {total.toFixed(2)}</h2>
          </motion.div>

          <p className="text-xs text-center text-slate-400">*Harga dapat disesuaikan tergantung kebutuhan dan paket khusus.</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
