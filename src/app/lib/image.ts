/** Charge une image dont on pourra lire les pixels (WebGL, getImageData). */
export async function loadPixels(url: string): Promise<ImageBitmap> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} : ${response.status}`);
  return createImageBitmap(await response.blob());
}
