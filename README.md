# Image Optimizer

A simple Node.js image optimization tool that converts JPEG images to WebP format using **Sharp** while resizing them for optimal web performance.

## Prerequisites

* Node.js 18 or later
* npm

## Install Dependencies

```bash
npm install sharp
```

## Project Structure

```text
.
├── input/                 # Place your .jpg/.jpeg images here
├── output/                # Optimized images will be generated here
├── optimize-images.js
└── package.json
```

## Usage

1. Copy your `.jpg` or `.jpeg` images into the `input/` directory.

2. Run the optimizer:

```bash
node optimize-images.js
```

3. The optimized `.webp` images will be generated in the `output/` directory.
