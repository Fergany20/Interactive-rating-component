let resultcard = null;
const thanKUCard = document.getElementById('thankUCard')
const rating = document.getElementById('ratingResult')
const submitBtn = document.getElementById('submit');
const ratingCard = document.getElementById('ratingCard')


for (let i = 1; i <= 5; i++) {
    const btn = document.getElementById(`btn-${i}`);
    btn.addEventListener('click', () => {
        clearActiveStates();
        resultcard = btn.textContent
        btn.classList.add('active');
    })
    btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            const btnArrowRight = document.getElementById(`btn-${i + 1}`);
            btnArrowRight.focus()
        }
        if (e.key === 'ArrowLeft') {
            const btnArrowLeft = document.getElementById(`btn-${i - 1}`);
            btnArrowLeft.focus()
        }
    })
}


submitBtn.addEventListener('click', () => {
    if (resultcard == null) {
        alert('Please select a rating')
    }
    rating.textContent = ` You selected ${resultcard} out of 5`
    thankUCard.style.display = 'block'
    ratingCard.style.display = 'none'

})

function clearActiveStates() {
    for (let i = 1; i <= 5; i++) {
        const btn = document.getElementById(`btn-${i}`);
        if (btn) {
            btn.classList.remove('active')
        };
    }
}

