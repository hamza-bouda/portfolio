/** Charge une image du mouvement de caméra (public/maquette/{jour,nuit}/m000.webp…). */
export async function loadFrame(folder: string, index: number) {
  const image = new Image();
  image.fetchPriority = 'low';
  image.src = `${folder}m${String(index).padStart(3, '0')}.webp`;
  await image.decode();
  return image;
}
