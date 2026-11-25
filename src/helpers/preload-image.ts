export const preloadImage = (url: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve();
    image.onerror = () => reject(new Error("Không thể tải ảnh"));

    image.src = url;
  });
};
