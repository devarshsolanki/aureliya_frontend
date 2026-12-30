import { api } from "./api";
export async function uploadImage(f: File) {
  if (f.size > 4500000) throw Error("Choose an image under 4.5 MB");
  const file = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(Error("Could not read this image"));
    reader.readAsDataURL(f);
  });
  return (await api("admin/upload", { file })).url;
}
