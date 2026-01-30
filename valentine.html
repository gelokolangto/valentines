<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Be My Valentine?</title>
    <style>
        body {
            background-color: #ffe4e1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            margin: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            overflow: hidden;
        }

        .card {
            background: white;
            padding: 40px;
            border-radius: 25px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
            text-align: center;
            z-index: 10;
            max-width: 90%;
            min-width: 300px;
        }

        h1 { color: #ff4d6d; margin-bottom: 10px; }
        p { color: #555; font-size: 1.2rem; }

        .btn-container {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            margin-top: 20px;
            position: relative; /* allow absolute placement for evasive button */
            height: 80px;
        }

        .float-btn {
            background-color: #ff4d6d;
            color: white;
            border: none;
            padding: 15px 30px;
            font-size: 1.1rem;
            border-radius: 50px;
            cursor: pointer;
            box-shadow: 0 5px 15px rgba(255, 77, 109, 0.4);
            transition: transform 0.2s ease-out;
            animation: floating 3s ease-in-out infinite;
        }

        #yesBtn, #noBtn {
            position: absolute; /* absolute inside .btn-container */
            transition: left 0.18s ease, top 0.18s ease, transform 0.12s ease;
            z-index: 2;
        }

        #noBtn { background-color: #ff8fa3; }

        .gif-img {
            width: 100%;
            max-width: 250px;
            border-radius: 15px;
            margin-bottom: 20px;
        }

        @keyframes floating {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
        }

        .heart {
            position: absolute;
            color: #ffb3c1;
            font-size: 20px;
            animation: fall linear infinite;
            top: -10%;
            z-index: 1;
        }

        @keyframes fall { to { transform: translateY(110vh); } }
    </style>
</head>
<body>

    <div class="card" id="mainCard">
        <h1>Happy Valentine's Day! ❤️</h1>
        <p>Will you be my Valentine?</p>
        
        <div class="btn-container">
            <button id="yesBtn" class="float-btn" onclick="showSuccess()">YES</button>
            <button id="noBtn" class="float-btn" onclick="growButton()">NO</button>
        </div>
    </div>

    <script>
        let currentScale = 1;

        // Function for the "No" button tantrum
        function growButton() {
            const noBtn = document.getElementById('noBtn');
            currentScale += 0.5; 
            noBtn.style.transform = `scale(${currentScale})`;
            
            if (currentScale > 2) noBtn.innerHTML = "ARE YOU SURE?";
            if (currentScale > 4) noBtn.innerHTML = "STOP IT!";
            if (currentScale > 6) noBtn.innerHTML = "OH MY GOSH";
        }

        // Function for the "Yes" success state
        function showSuccess() {
            const card = document.getElementById('mainCard');
            card.innerHTML = `
                <h1>I love you! ❤️</h1>
                <img class="gif-img" src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMjd1eW93dzdtcnVuOGl6YmNycm5sd2lrZHM0dG4xbGVwZXgzdXlteSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/MDJ9IbxxvDUQM/giphy.gif" alt="Cute Cat">
                <p>Yay! Best day ever!</p>
            `;
        }

        // Falling hearts logic
        function createHeart() {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 3 + 2 + 's';
            heart.style.opacity = Math.random();
            document.body.appendChild(heart);
            setTimeout(() => { heart.remove(); }, 5000);
        }
        setInterval(createHeart, 300);

        // Evasive NO button + cycling text
        (function() {
            const noBtn = document.getElementById('noBtn');
            const container = document.querySelector('.btn-container');
            const phrases = ['why', 'please', 'no', 'uhhhh', 'come on', 'think again'];
            let idx = 0;
            const threshold = 120; // px to start dodging

            function init() {
                // ensure absolute positioning baseline
                container.style.position = 'relative';
                const rect = container.getBoundingClientRect();
                const btnRect = noBtn.getBoundingClientRect();
                const btnWidth = btnRect.width || 120;
                // place YES and NO apart: 25% and 75% of container width
                const yesLeft = Math.max(0, Math.floor(rect.width * 0.25 - btnWidth / 2));
                const noLeft = Math.max(0, Math.floor(rect.width * 0.75 - btnWidth / 2));
                const top = '10px';
                const yesBtn = document.getElementById('yesBtn');
                if (yesBtn) {
                    yesBtn.style.position = 'absolute';
                    yesBtn.style.left = yesLeft + 'px';
                    yesBtn.style.top = top;
                }
                noBtn.style.left = noLeft + 'px';
                noBtn.style.top = top;
            }

            function cycleText() {
                noBtn.textContent = phrases[idx % phrases.length];
                idx++;
            }

            function moveAway(clientX, clientY) {
                const rect = noBtn.getBoundingClientRect();
                const containerRect = container.getBoundingClientRect();
                const dx = clientX - (rect.left + rect.width/2);
                const dy = clientY - (rect.top + rect.height/2);
                const dist = Math.hypot(dx, dy);
                if (dist < threshold) {
                    const maxLeft = Math.max(0, containerRect.width - rect.width);
                    const maxTop = Math.max(0, containerRect.height - rect.height);
                    // choose a new position farther from cursor
                    let newLeft = Math.floor(Math.random() * maxLeft);
                    let newTop = Math.floor(Math.random() * maxTop);
                    // biased to move away from cursor direction
                    if (dx > 0) newLeft = Math.floor(Math.random() * (Math.max(0, rect.left - containerRect.left)));
                    if (dx < 0) newLeft = Math.floor(Math.random() * (maxLeft - rect.width)) + Math.floor(rect.width/2);
                    noBtn.style.left = newLeft + 'px';
                    noBtn.style.top = newTop + 'px';
                }
            }

            // Move on hover, cycle text each time
            noBtn.addEventListener('mouseenter', function(e) {
                cycleText();
                moveAway(e.clientX, e.clientY);
            });

            // Also avoid when mouse moves near the button
            document.addEventListener('mousemove', function(e) {
                moveAway(e.clientX, e.clientY);
            });

            // Prevent clicks: when clicked, move and change text
            noBtn.addEventListener('click', function(e) {
                e.preventDefault();
                cycleText();
                // jitter to avoid immediate re-click
                noBtn.style.transform = 'scale(1.05)';
                setTimeout(() => { noBtn.style.transform = ''; }, 150);
                moveAway(e.clientX, e.clientY);
            });

            window.addEventListener('load', init);
            window.addEventListener('resize', init);
        })();
    </script>

</body>
</html>