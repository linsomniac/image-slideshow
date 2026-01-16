# Image Slideshow - Single File Application

## Requirements

Create an HTML+JavaScript simple image slideshow in a single file deliverable with the following features:

- Configured by specifying a URL for loading the list of image files (possibly relative)
- Configurable sleep time between switching images
- Load the list of images to display, randomly shuffle them, then flip through the images
- Images displayed as large as will fit on the screen
- Next image should pre-load when the one before it loads for fast switching
- When switching images, quickly and smoothly slide them from right to left
- Single tap: pause/resume the slideshow
- Double-tap: pop up an information card with the filename (dismiss with another tap)
- Swipe right-to-left: stop slideshow and move to next image
- Swipe left-to-right: move to previous image

## Implementation Phases

### Phase 1: Core HTML Structure and Basic Slideshow
- [X] Create basic HTML structure with full-screen container
- [X] Add CSS for full-screen image display with proper scaling
- [X] Implement configuration via URL parameters (imageListUrl, sleepTime)
- [X] Fetch and parse image list from URL
- [X] Implement Fisher-Yates shuffle for randomizing images
- [X] Basic slideshow loop with timer

### Phase 2: Image Preloading and Slide Animation
- [X] Implement image preloading for next image
- [X] Add CSS transitions for smooth right-to-left slide animation
- [X] Handle image load events properly
- [X] Ensure smooth transitions between images

### Phase 3: Touch Interactions
- [X] Single tap to pause/resume slideshow
- [X] Double-tap to show/hide info card with filename
- [X] Swipe right-to-left to advance to next image
- [X] Swipe left-to-right to go to previous image
- [X] Visual feedback for pause state

### Phase 4: Testing and Polish
- [X] Create test image list and test server setup
- [X] Test all touch interactions
- [X] Test edge cases (empty list, single image, network errors)
- [X] Add error handling and user feedback
