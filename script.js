
document.querySelectorAll('.answers').forEach(group => {
    const buttons = group.querySelectorAll('button');
    const feedback = group.nextElementSibling;
    const correctAnswer = group.dataset.answer;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            buttons.forEach(item => {
                item.classList.remove('correct', 'wrong');
                item.disabled = false;
            });

            const isCorrect = button.textContent.trim() === correctAnswer;

            if (isCorrect) {
                button.classList.add('correct');
                feedback.textContent = 'Benar! Jawaban kamu tepat.';
            } else {
                button.classList.add('wrong');
                feedback.textContent = 'Belum tepat. Coba pelajari kembali materinya!';
            }

            buttons.forEach(item => item.disabled = true);
        });
    });
});
