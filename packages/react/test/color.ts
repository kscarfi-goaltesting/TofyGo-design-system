/** Token'daki ya da marka dosyasındaki renk, tarayıcının yazdığı biçimde. */
export function rgbOf(color: string): string {
  const { style } = new Option();
  style.color = color;
  return style.color;
}
