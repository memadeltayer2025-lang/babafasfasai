document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const messagesDiv = document.getElementById('messages');
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');

    const BOT_AVATAR = 'https://via.placeholder.com/40';
    const USER_AVATAR = 'https://via.placeholder.com/40';

    function addMessage(sender, text, avatar) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');

        const avatarImg = document.createElement('img');
        avatarImg.src = avatar;
        avatarImg.alt = sender === 'user' ? 'صورة المستخدم' : 'صورة خبير النحو';
        avatarImg.classList.add('avatar');

        const textParagraph = document.createElement('p');
        textParagraph.textContent = text;

        if (sender === 'user') {
            messageElement.appendChild(textParagraph);
            messageElement.appendChild(avatarImg);
        } else {
            messageElement.appendChild(avatarImg);
            messageElement.appendChild(textParagraph);
        }

        messagesDiv.appendChild(messageElement);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userText = userInput.value.trim();

        if (userText) {
            addMessage('user', userText, USER_AVATAR);
            userInput.value = '';
            const botResponse = getGrammarResponse(userText);
            addMessage('bot', botResponse, BOT_AVATAR);
        }
    });

    quickActionBtns.forEach(button => {
        button.addEventListener('click', () => {
            const actionText = button.dataset.action;
            addMessage('user', actionText, USER_AVATAR);
            const botResponse = getGrammarResponse(actionText);
            addMessage('bot', botResponse, BOT_AVATAR);
        });
    });

    // دالة جديدة توفر ردودًا ثابتة متخصصة في النحو
    function getGrammarResponse(prompt) {
        if (prompt.includes("الفاعل")) {
            return "الفاعل هو من قام بالفعل. يكون دائماً مرفوعًا، سواء بالضمة أو بالألف أو بالواو. مثال: 'كتبَ التلميذُ الدرسَ'، فـ 'التلميذُ' هو الفاعل.";
        } else if (prompt.includes("المبتدأ والخبر")) {
            return "المبتدأ هو الاسم الذي تبدأ به الجملة الاسمية، ويكون مرفوعًا. أما الخبر فهو الجزء الذي يكمل معنى الجملة مع المبتدأ، ويكون مرفوعًا أيضًا. مثال: 'السماءُ صافيةٌ'، 'السماءُ' مبتدأ، و 'صافيةٌ' خبر.";
        } else if (prompt.includes("كان وأخواتها")) {
            return "كان وأخواتها تدخل على الجملة الاسمية، فترفع المبتدأ ويسمى اسمها، وتنصب الخبر ويسمى خبرها. مثال: 'كان الجوُّ جميلاً'، 'الجوُّ' اسم كان مرفوع، و 'جميلاً' خبر كان منصوب.";
        } else if (prompt.includes("المفعول به")) {
            return "المفعول به هو الاسم الذي وقع عليه فعل الفاعل، ويكون دائماً منصوبًا. مثال: 'قرأَ الطالبُ كتابًا'، فـ 'كتابًا' هو المفعول به.";
        } else if (prompt.includes("إعراب")) {
            return "أعطني الجملة التي تود إعرابها وسأساعدك في إعرابها بالتفصيل.";
        } else if (prompt.includes("مرحبا") || prompt.includes("سلام") || prompt.includes("أهلاً")) {
            return "أهلاً بك يا بني. كيف يمكنني أن أساعدك في قواعد النحو؟";
        } else {
            return "أنا متخصص في النحو فقط، هل لديك سؤال في النحو؟";
        }
    }
});
