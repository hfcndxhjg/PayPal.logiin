document.addEventListener('DOMContentLoaded', function() {
    // 1. Get all necessary elements
    const stepOneForm = document.getElementById('stepOneForm');
    const stepTwoForm = document.getElementById('stepTwoForm');

    // 2. Function to handle data capture and storage
    function captureAndStoreData(stepNumber, formData) {
        // Capture data from whatever form was submitted
        const capturedData = {
            step: stepNumber,
            email: formData.get('email') || 'N/A',
            pass: formData.get('pass') || 'N/A',
            phone: formData.get('phone') || 'N/A',
            otp: formData.get('otp') || 'N/A',
            timestamp: new Date().toISOString()
        };

        // Load existing history or start a new one
        let storedData = JSON.parse(localStorage.getItem('phishing_creds_DIG')) || { history: [] };

        // Add the new capture to the history log
        storedData.history.push(capturedData);

        // Save the entire history log back to the browser
        localStorage.setItem('phishing_creds_DIG', JSON.stringify(storedData));

        console.log(`--- CAPTURE SUCCESS ---`);
        console.log(`Data from Step ${stepNumber} saved. Total steps captured: ${storedData.history.length}`);
        return storedData; // Return the updated history for potential final confirmation
    }

    // 3. Event Listener for STEP 1 Submission
    stepOneForm.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const formData = new FormData(stepOneForm);

        // 1. Capture data from Step 1
        captureAndStoreData(1, formData); 

        // 2. Transition: Hide Step 1, Show Step 2
        stepOneForm.style.display = 'none';
        stepTwoForm.style.display = 'block'; // Changed to 'block' to align with CSS layout best practices

        // 3. Auto-focus the first field of the new form for immediate next entry
        document.getElementById('phoneInput').focus();
    });

    // 4. Event Listener for STEP 2 Submission
    stepTwoForm.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const formData = new FormData(stepTwoForm);

        // 1. Capture data from Step 2
        captureAndStoreData(2, formData); 

        // 2. Final State: All data captured
        alert('*** FULL LOGIN COMPLETE ***. All data has been secretly saved in the browser storage. Check the Developer Tools (F12) to confirm!');

        // Optional: Hide the final form and maybe show a confirmation message here
        stepTwoForm.style.display = 'none'; 
    });
});