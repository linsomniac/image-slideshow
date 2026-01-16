# Image Slideshow

A single-file HTML+JavaScript image slideshow application with touch support, smooth animations, and configurable settings.

## Features

- **Full-screen display** - Images scale to fit the screen while maintaining aspect ratio
- **Random shuffle** - Images are randomly shuffled on each load
- **Smooth transitions** - Right-to-left slide animations between images
- **Image preloading** - Next image loads in background for instant transitions
- **Touch controls**:
  - Single tap: Pause/resume slideshow
  - Double tap: Show image info card
  - Swipe left: Next image
  - Swipe right: Previous image
- **Keyboard controls** (for desktop):
  - Space: Pause/resume
  - Arrow keys: Navigate
  - `i`: Toggle info card
- **Error handling** - Failed images are skipped automatically

## Usage

### Basic Setup

1. Create an `images.txt` file with one image URL per line:
   ```
   # Comments are supported
   photo1.jpg
   photo2.jpg
   /path/to/photo3.png
   ```

2. Serve the files with any HTTP server:
   ```bash
   python -m http.server 8000
   # or
   npx serve
   ```

3. Open `slideshow.html` in a browser.

### Configuration

Configuration can be set in two ways:

#### 1. Edit defaults in the file

At the very top of `slideshow.html` (in the `<head>` section), edit the `CONFIG` object:

```javascript
const CONFIG = {
    // Path to the image list file (one image URL per line)
    imageListUrl: 'images.txt',

    // Time between slides in milliseconds (will be clamped to 500-60000)
    sleepTime: 5000,

    // Prefix to prepend to each image path (e.g., '.', '/images', 'https://example.com/photos')
    // Leave empty to use image paths as-is from the list
    imagePrefix: '',
};
```

#### 2. Override via URL parameters

URL parameters override the file defaults:

| Parameter | Default | Description |
|-----------|---------|-------------|
| `imageListUrl` | `images.txt` | Path to the image list file |
| `sleepTime` | `5000` | Milliseconds between slides (500-60000) |
| `imagePrefix` | (empty) | Prefix to prepend to each image path |

Examples:
```
slideshow.html?sleepTime=3000
slideshow.html?imageListUrl=vacation.txt&sleepTime=10000
slideshow.html?imagePrefix=/photos
```

### Image List Format

- One image URL per line (relative or absolute paths)
- Lines starting with `#` are treated as comments
- Empty lines are ignored
- Whitespace is trimmed

## Files

| File | Description |
|------|-------------|
| `slideshow.html` | Main application (single-file deliverable) |
| `images.txt` | Sample image list using picsum.photos |
| `test_runner.js` | Node.js unit tests |
| `test_slideshow.html` | Browser-based test suite |

## Testing

Run unit tests:
```bash
node test_runner.js
```

Or open `test_slideshow.html` in a browser for interactive testing.

## Security

- Cross-origin image list URLs are blocked by default (same-origin only)
- Sleep time is clamped to 500ms-60000ms to prevent resource issues
