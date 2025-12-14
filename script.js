document.addEventListener('DOMContentLoaded', () => {
    const homeScreen = document.getElementById('home-screen');
    const cameraScreen = document.getElementById('camera-screen');
    const startCameraBtn = document.getElementById('start-camera-btn');
    const stopCameraBtn = document.getElementById('stop-camera-btn');
    const navItems = document.querySelectorAll('.nav-item');
    const screens = document.querySelectorAll('.screen');

    let isCameraActive = false; // Tracks the state of the conceptual AI/Camera loop

    // --- Screen Navigation Logic ---
    function setActiveScreen(targetScreenId) {
        // 1. Deactivate all screens
        screens.forEach(screen => screen.classList.remove('active'));
        // 2. Activate the target screen
        const targetScreen = document.getElementById(targetScreenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }

        // 3. Update navigation active state
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-screen') === targetScreenId) {
                item.classList.add('active');
            }
        });
    }

    // Nav Click Handler
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetScreenId = item.getAttribute('data-screen');
            if (targetScreenId) {
                setActiveScreen(targetScreenId);
            }
        });
    });

    // "Start Camera Workout" Button Handler
    startCameraBtn.addEventListener('click', () => {
        setActiveScreen('camera-screen');
        startAICameraLogic();
    });

    // "STOP" Button Handler
    stopCameraBtn.addEventListener('click', () => {
        // Simulate going back to the home screen after stopping the workout
        stopAICameraLogic();
        setActiveScreen('home-screen');
    });


    // --- AI / Camera Placeholder Logic ---

    // Conceptual function to start the real-time ML/Camera feed
    function startAICameraLogic() {
        if (isCameraActive) return;
        isCameraActive = true;
        console.log("AI Camera Logic Starting: Connecting to MediaPipe/MoveNet...");

        // **In a real application, this is where you would:**
        // 1. Initialize the Camera (getUserMedia API)
        // 2. Load the Pose Estimation Model (e.g., await movenet.load())
        // 3. Set up the requestAnimationFrame/WebWorker loop for:
        //    a. Reading video frame
        //    b. Running pose estimation (const poses = await detector.estimatePoses(video))
        //    c. Drawing skeleton on canvas
        //    d. Running calculateRepAndForm(poses)

        simulateWorkoutStats();
    }

    // Conceptual function to stop the real-time ML/Camera feed
    function stopAICameraLogic() {
        if (!isCameraActive) return;
        isCameraActive = false;
        console.log("AI Camera Logic Stopped. Saving workout data...");
        clearInterval(statInterval); // Stop stat updates
        
        // **In a real application, this is where you would:**
        // 1. Stop the video stream (stream.getTracks().forEach(track => track.stop()))
        // 2. Display the Form & Performance Analysis Screen (Section 5)
        // 3. Send final workout data to Backend (Firebase/Supabase)
    }

    // --- Rep Counting / Analysis Placeholder ---

    let repCount = 0;
    let setTime = 0;
    let formScore = 100;
    let statInterval;

    function simulateWorkoutStats() {
        const repsEl = document.getElementById('stat-reps');
        const setsEl = document.getElementById('stat-sets');
        const tempoEl = document.getElementById('stat-tempo');
        const formScoreEl = document.getElementById('stat-form-score');

        // Simple simulation to show the UI updates
        statInterval = setInterval(() => {
            if (!isCameraActive) return;

            // Simulate Rep Counting (every 2 seconds)
            if (setTime % 2 === 0) {
                repCount++;
                repsEl.textContent = repCount;
            }
            
            // Simulate Sets (every 10 reps)
            setsEl.textContent = Math.floor(repCount / 10);

            // Simulate Tempo (random change)
            tempoEl.textContent = (2 + Math.random() * 1).toFixed(1) + " sec/rep";

            // Simulate Form Score drop
            if (repCount > 5 && formScore > 70) {
                formScore = Math.max(70, formScore - Math.floor(Math.random() * 5));
                formScoreEl.textContent = formScore + "%";
                formScoreEl.style.color = formScore < 80 ? '#FFD700' : 'limegreen'; // Yellow/Red for bad form
            }

            setTime++;

        }, 1000); // Update every second
    }

    // Ensure the home screen is active on load
    setActiveScreen('home-screen');
});

// --- AI LOGIC INTEGRATION POINTS (Conceptual Functions) ---

/*
function calculateRepAndForm(poses) {
    if (!poses || poses.length === 0) return;

    // 1. Extract Key Joint Coordinates (Section 3)
    const keypoints = poses[0].keypoints;
    const elbow = keypoints.find(p => p.name === 'left_elbow');
    const shoulder = keypoints.find(p => p.name === 'left_shoulder');
    const wrist = keypoints.find(p => p.name === 'left_wrist');

    // 2. Calculate Angle (Crucial Step)
    const elbowAngle = calculateAngle(shoulder, elbow, wrist); 
    
    // 3. Rep Counting Logic (Section 3 Example)
    if (exercise === 'Push-ups') {
        if (elbowAngle < 90 && !isDown) { // Down position detected
            isDown = true;
        }
        if (elbowAngle > 160 && isDown) { // Up position detected, rep complete
            isDown = false;
            repCount++;
            updateStats('reps', repCount);
        }
    }
    
    // 4. Form Analysis (Section 4 Example)
    if (exercise === 'Push-ups') {
        const backAngle = calculateAngle(hip, shoulder, knee); // Check for back sag
        if (backAngle < 160) {
            formScore -= 5;
            provideAIFeedback("Back is bending! Keep a straight line from head to heels.");
        }
    }
}

// Pseudocode for angle calculation (requires advanced math)
function calculateAngle(A, B, C) {
    // This function calculates the angle in degrees between the line segments AB and BC
    // It uses the Law of Cosines or vector math (dot product).
    // ... complex math implementation here ...
    return angle;
}

function provideAIFeedback(message) {
    // Logic to display real-time feedback or log it for post-workout analysis.
    console.log("AI Coach: " + message);
}
*/