const sharp = require("sharp");
const path = require("path");

const input = path.join(__dirname, "photo", "jason-lucia-hero.png");
const output = path.join(__dirname, "photo", "jason-lucia-hero.webp");

async function resizeImage() {
    try {
        await sharp(input)
            .resize(1920, 810, {
                fit: "inside",
                withoutEnlargement: true
            })
            .webp({
                quality: 80
            })
            .toFile(output);

        console.log("Hero WebP image created successfully!");
        console.log("Original image is safe.");

    } catch (error) {
        console.error("Error:", error.message);
    }
}

resizeImage();