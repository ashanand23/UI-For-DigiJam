// Camera and Webcam Handling

let cameraStream = null;
let cameraPermissionGranted = false;

// Request camera permission and initialize stream
async function requestCameraPermission() {
    try {
        console.log('Requesting camera permission...');

        const stream = await navigator.mediaDevices.getUserMedia(CONFIG.CAMERA_SETTINGS);

        cameraPermissionGranted = true;
        cameraStream = stream;

        console.log('Camera permission granted');

        // Attach stream to video element
        const videoElement = document.getElementById('camera-feed');
        videoElement.srcObject = stream;
        videoElement.play();

        // Switch from video background to camera feed
        if (window.appFunctions && window.appFunctions.switchToCamera) {
            // Set camera as active in app.js
            window.isCameraActive = true;
            window.appFunctions.switchToCamera();
        }

        return true;
    } catch (error) {
        console.error('Camera permission denied or error:', error);
        cameraPermissionGranted = false;
        return false;
    }
}

// Stop camera stream
function stopCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
        cameraPermissionGranted = false;

        // Switch back to video background
        if (window.appFunctions && window.appFunctions.switchToVideo) {
            window.isCameraActive = false;
            window.appFunctions.switchToVideo();
        }

        console.log('Camera stopped');
    }
}

// Check if camera is available
function isCameraAvailable() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
}

// Get camera stream (returns current stream or null)
function getCameraStream() {
    return cameraStream;
}

// Switch camera (front/back on mobile devices)
async function switchCamera() {
    if (!cameraPermissionGranted) {
        console.warn('Camera not initialized');
        return false;
    }

    try {
        // Stop current stream
        stopCamera();

        // Toggle facing mode
        const currentFacingMode = CONFIG.CAMERA_SETTINGS.video.facingMode;
        CONFIG.CAMERA_SETTINGS.video.facingMode =
            currentFacingMode === 'user' ? 'environment' : 'user';

        // Request new stream
        return await requestCameraPermission();
    } catch (error) {
        console.error('Error switching camera:', error);
        return false;
    }
}

// Export camera functions
window.cameraFunctions = {
    requestCameraPermission,
    stopCamera,
    isCameraAvailable,
    getCameraStream,
    switchCamera
};
