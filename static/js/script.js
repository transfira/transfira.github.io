document.addEventListener('DOMContentLoaded', function () {
    // One copy button per BibTeX block; each copies the <code> in its own container.
    document.querySelectorAll('.bibtex-container').forEach(function (container) {
        const copyBtn = container.querySelector('.copy-code-btn');
        const bibtexContent = container.querySelector('code');
        if (!copyBtn || !bibtexContent) return;

        let copyTimeout;

        function showNotification() {
            copyBtn.classList.add('copied');
            copyBtn.innerHTML = '<i class="fas fa-check"></i>';

            if (copyTimeout) clearTimeout(copyTimeout);

            copyTimeout = setTimeout(function () {
                copyBtn.classList.remove('copied');
                copyBtn.innerHTML = '<i class="fa fa-copy"></i>';
            }, 2000);
        }

        function fallbackCopy(text) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.focus();
            textarea.select();
            try {
                document.execCommand('copy');
                showNotification();
            } catch (err) {
                console.error('Fallback copy failed: ', err);
            }
            document.body.removeChild(textarea);
        }

        copyBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const text = bibtexContent.textContent;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(showNotification).catch(function () {
                    fallbackCopy(text);
                });
            } else {
                fallbackCopy(text);
            }
        });
    });
});
