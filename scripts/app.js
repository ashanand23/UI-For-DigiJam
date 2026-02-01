let player;

/* YouTube API callback */
function onYouTubeIframeAPIReady() {
    player = new YT.Player('video-background', {
        videoId: CONFIG.YOUTUBE_VIDEO_ID,
        playerVars: {
            autoplay: 1,
            mute: 1,
            loop: 1,
            playlist: CONFIG.YOUTUBE_VIDEO_ID,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            playsinline: 1
        },
        events: {
            onReady: (event) => {
                event.target.playVideo();
            }
        }
    });
}

/* Webcam takeover — NOT CALLED AUTOMATICALLY */
async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia(CONFIG.CAMERA_SETTINGS);

        const camera = document.getElementById('camera-feed');
        camera.srcObject = stream;
        camera.style.display = 'block';

        document.getElementById('video-background').style.display = 'none';

    } catch (err) {
        console.warn('Camera access denied:', err);
    }
}

/*
IMPORTANT:
- startCamera() is intentionally NOT triggered
- No click handlers
- No user input affects the background
*/