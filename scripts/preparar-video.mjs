// Gera versão leve (1080p), capa e prévia de um vídeo novo para o site.
// Precisa do FFmpeg instalado (https://ffmpeg.org/download.html).
// Uso:  npm run video -- caminho/do/video.mov nome-curto [segundo-da-capa]
// Ex.:  npm run video -- ~/Downloads/IMG_4000.MOV loja-centro 8
import { execFileSync } from 'node:child_process'

const [input, name, at = '5'] = process.argv.slice(2)
if (!input || !name) {
  console.log('Uso: npm run video -- caminho/do/video.mov nome-curto [segundo-da-capa]')
  process.exit(1)
}
const out = (f) => `public/media/${f}`
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' })

console.log('1/3 Versão para web (até 1080p, H.264)...')
ff(['-i', input, '-vf', "scale='if(gt(iw,ih),min(1920,iw),-2)':'if(gt(iw,ih),-2,min(1920,ih))'",
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-maxrate', '4500k', '-bufsize', '9000k',
  '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out(`${name}.mp4`)])

console.log('2/3 Capa...')
ff(['-ss', at, '-i', input, '-frames:v', '1', '-vf', "scale='min(1280,iw)':-2", '-q:v', '3', out(`${name}-capa.jpg`)])

console.log('3/3 Prévia de 5 segundos sem som...')
ff(['-ss', at, '-t', '5', '-i', input, '-an', '-vf', "scale='if(gt(iw,ih),640,360)':-2,fps=30",
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out(`${name}-previa.mp4`)])

console.log(`
Pronto! Agora cole este bloco em src/config/projects.js:

  {
    id: '${name}',
    title: 'Título do trabalho',
    client: '',
    category: 'comercial',
    year: ${new Date().getFullYear()},
    description: 'Uma frase sobre o vídeo.',
    role: 'Captação e edição',
    video: 'media/${name}.mp4',
    instagram: '',
    cover: 'media/${name}-capa.jpg',
    preview: 'media/${name}-previa.mp4',
  },
`)
