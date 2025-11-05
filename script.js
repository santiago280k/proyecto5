const stats = {
    strength: document.getElementById('strength'),
    agility: document.getElementById('agility'),
    intelligence: document.getElementById('intelligence')
};

document.querySelectorAll('.plus').forEach(btn => {
    btn.addEventListener('click', () => {
        const stat = btn.dataset.stat;
        stats[stat].textContent = parseInt(stats[stat].textContent) + 1;
    });
});

document.querySelectorAll('.minus').forEach(btn => {
    btn.addEventListener('click', () => {
        const stat = btn.dataset.stat;
        const current = parseInt(stats[stat].textContent);
        if (current > 0) stats[stat].textContent = current - 1;
    });
});