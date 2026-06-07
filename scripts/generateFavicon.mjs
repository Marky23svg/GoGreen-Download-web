import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const input = path.resolve(__dirname, '../src/assets/logoGogreen.jpeg')
const output = path.resolve(__dirname, '../public/favicon.png')
const size = 256
const radius = 60

const mask = Buffer.from(
  `<svg width="${size}" height="${size}"><rect x="0" y="0" width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="white"/></svg>`
)

sharp(input)
  .resize(size, size)
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toFile(output)
  .then(() => console.log('favicon.png created successfully'))
  .catch(console.error)
