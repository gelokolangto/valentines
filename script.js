window.addEventListener('DOMContentLoaded', function() {
    document.getElementById('yes-btn').addEventListener('click', function() {
        document.getElementById('message').innerText = 'YAY ILOVEYOU';
    });

    document.getElementById('no-btn').addEventListener('click', function() {
        document.getElementById('message').innerText = 'AWWWWW';
    });
});
