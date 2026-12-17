// Lifts a dress photo off its background (BiRefNet lite, MIT licence), for the FALONE opening.
// Usage: node scripts/falone-cutout.mjs <photo.jpg> <out.png>
import { AutoModel, RawImage, Tensor } from '@huggingface/transformers';
import sharp from 'sharp';

const [src, out] = process.argv.slice(2);
if (!src || !out) throw new Error('usage: falone-cutout.mjs <photo.jpg> <out.png>');
const N = 1024;
const model = await AutoModel.from_pretrained('onnx-community/BiRefNet_lite-ONNX', { dtype: 'fp32' });
const base = sharp(src).rotate();
const { data } = await base.clone().resize(N, N, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const mean = [0.485, 0.456, 0.406]; const std = [0.229, 0.224, 0.225];
const px = new Float32Array(3 * N * N);
for (let i = 0; i < N * N; i++) for (let c = 0; c < 3; c++) px[c * N * N + i] = (data[i * 3 + c] / 255 - mean[c]) / std[c];
const { output_image } = await model({ input_image: new Tensor('float32', px, [1, 3, N, N]) });
const mask = await RawImage.fromTensor(output_image[0].sigmoid().mul(255).to('uint8'));
const photo = await base.clone().resize({ width: 1800 }).removeAlpha().toBuffer({ resolveWithObject: true });
const { width, height } = photo.info;
const alpha = await sharp(Buffer.from(mask.data), { raw: { width: N, height: N, channels: 1 } })
  .resize(width, height, { fit: 'fill', kernel: 'cubic' }).linear(1.25, -40).toColourspace('b-w').raw().toBuffer();
await sharp(photo.data).joinChannel(alpha, { raw: { width, height, channels: 1 } }).png().toFile(out);
console.log(out, width, height);
