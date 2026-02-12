function showLove() {
    document.getElementById('loveText').classList.remove('hidden');
}

function moveButton() {
    const noButton = document.getElementById('noButton');
    
    // This makes the button jump to a random position
    const x = Math.random() * (window.innerWidth - noButton.offsetWidth);
    const y = Math.random() * (window.innerHeight - noButton.offsetHeight);
    
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
}