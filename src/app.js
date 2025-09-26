
import { fal } from "@fal-ai/client";

export async function callKnotext(prompt, file, number = 1) {
  try {
    fal.config({
      credentials:  process.env.React_native_key,
    });

    // Option 1: Auto upload by passing file directly (Fal handles it internally)
    // Option 2: Explicitly upload first, then send URL (clearer for debugging)
    // const uploadResult = await fal.storage.upload(file);
    // const uploadedUrl = uploadResult.url;
    // console.log("Uploaded file URL:", uploadedUrl);

    // Build payload exactly as schema specifies
    const payload = {
      input: {
        prompt: prompt || "Enhance this image", // required field
        image_url: "https://www.researchgate.net/profile/Neil-Fitzgerald-4/publication/222089521/figure/fig1/AS:305334972370957@1449808938570/Photograph-of-the-crime-scene.png",               
        num_images: number,                    // defaults to 1 if not given
        guidance_scale: 3.5,                   // default, but we can specify
        output_format: "jpeg",                 // or "png"
        enhance_prompt: true                   // optional, improves quality
      }
    };

    console.log("Sending payload:", payload);

    // Call the model
    const result = await fal.subscribe("fal-ai/flux-pro/kontext", payload);

    console.log("Result from fal:", result.data);
    console.log("Result from images:", result.data.images[0]);
    console.log("Result from images:", result.data.images[0].url);
    return result;

  } catch (err) {
    console.error("callKnotext error:", err?.response || err);
    return null;
  }
}
