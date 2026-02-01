// Slide Navigation and Management

let currentSlideIndex = 0;
let slides = [];

// Initialize slides (placeholder - will be populated with actual slide data)
function initializeSlides() {
    // TODO: Load slides from backend or define them here
    slides = [
        {
            id: 1,
            title: 'Welcome',
            content: 'Welcome to the app',
            onEnter: () => console.log('Entered slide 1'),
            onExit: () => console.log('Exited slide 1')
        },
        // Add more slides as needed
    ];

    console.log('Slides initialized:', slides.length);

    if (slides.length > 0) {
        loadSlide(0);
    }
}

// Load a specific slide by index
function loadSlide(index) {
    if (index < 0 || index >= slides.length) {
        console.warn('Invalid slide index:', index);
        return;
    }

    // Call onExit for current slide
    if (slides[currentSlideIndex] && slides[currentSlideIndex].onExit) {
        slides[currentSlideIndex].onExit();
    }

    currentSlideIndex = index;
    const slide = slides[currentSlideIndex];

    // Update UI with slide content
    const slideContainer = document.getElementById('slide-container');
    slideContainer.innerHTML = `
        <h2>${slide.title}</h2>
        <p>${slide.content}</p>
    `;

    // Call onEnter for new slide
    if (slide.onEnter) {
        slide.onEnter();
    }

    console.log('Loaded slide:', currentSlideIndex, slide.title);
}

// Navigate to next slide
function nextSlide() {
    if (currentSlideIndex < slides.length - 1) {
        loadSlide(currentSlideIndex + 1);
        return true;
    }
    console.log('Already on last slide');
    return false;
}

// Navigate to previous slide
function previousSlide() {
    if (currentSlideIndex > 0) {
        loadSlide(currentSlideIndex - 1);
        return true;
    }
    console.log('Already on first slide');
    return false;
}

// Get current slide data
function getCurrentSlide() {
    return slides[currentSlideIndex] || null;
}

// Add a new slide dynamically
function addSlide(slideData) {
    slides.push(slideData);
    console.log('Slide added:', slideData.title);
}

// Handle slide-specific actions (to be implemented based on slide requirements)
function handleSlideAction(action, data) {
    console.log('Slide action:', action, data);

    // TODO: Implement slide-specific actions
    // Examples: start recording, stop recording, submit form, etc.

    switch (action) {
        case 'start_recording':
            window.appFunctions.startRecording();
            break;
        case 'stop_recording':
            window.appFunctions.stopRecording();
            break;
        default:
            console.warn('Unknown slide action:', action);
    }
}

// Export slide functions
window.slideFunctions = {
    initializeSlides,
    loadSlide,
    nextSlide,
    previousSlide,
    getCurrentSlide,
    addSlide,
    handleSlideAction
};

// Initialize slides when script loads
// Uncomment when ready to use
// initializeSlides();
