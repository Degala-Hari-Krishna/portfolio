
// src/services/storageService.js
export async function uploadFile(file, folder = "uploads") {
  const url = `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUDNAME}/image/upload`;
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET);  // your unsigned preset
  formData.append("folder", `portfolio/${folder}`);       // folder like certificates, projects etc.

  const response = await fetch(url, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload failed with status ${response.status}`);
  }

  const data = await response.json();
  return data.secure_url; // Return the accessible URL of the uploaded image
}
