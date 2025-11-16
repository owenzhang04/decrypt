export class DecryptionPuzzle {
    static puzzles = [
        {
            type: 'Caesar Cipher',
            encrypted: 'WKLV LV D WHVW PHVVDJH',
            answer: 'this is a test message',
            decrypted: 'This is a test message',
            hint: 'Shift each letter forward by 3 positions',
            storyText: 'Welcome to the Message Decoder. You have been assigned to decode intercepted communications.',
            isHorror: false
        },
        {
            type: 'Reverse',
            encrypted: 'EGASSEM TXET EHT SI SIHT',
            answer: 'this is the text message',
            decrypted: 'This is the text message',
            hint: 'Read it backwards',
            storyText: 'The messages are becoming more frequent. Something is happening.',
            isHorror: false
        },
        {
            type: 'Atbash Cipher',
            encrypted: 'GSRH RH Z GVHG NVHHZTV',
            answer: 'this is a test message',
            decrypted: 'This is a test message',
            hint: 'A=Z, B=Y, C=X...',
            storyText: 'These aren\'t normal communications. The patterns are... wrong.',
            isHorror: false
        },
        {
            type: 'Morse Code',
            encrypted: '- .... . / ... .. --. -. .- .-.. / .. ... / .-- . .- -.-',
            answer: 'the signal is weak',
            decrypted: 'The signal is weak',
            hint: '.- = A, -... = B',
            storyText: 'The last message was sent from an unknown location. Coordinates don\'t match any known facility.',
            isHorror: false
        },
        {
            type: 'Substitution',
            encrypted: 'UIJT JT B UFTU NFTTBHF',
            answer: 'this is a test message',
            decrypted: 'This is a test message',
            hint: 'Each letter is shifted by 1',
            storyText: 'I\'ve been decoding these for hours. The timestamps... they\'re from the future.',
            isHorror: true
        },
        {
            type: 'Binary',
            encrypted: '01010100 01101000 01100101 01111001 00100000 01100001 01110010 01100101 00100000 01101000 01100101 01110010 01100101',
            answer: 'they are here',
            decrypted: 'They are here',
            hint: 'Convert binary to ASCII',
            storyText: 'THEY KNOW YOU ARE HERE. STOP DECODING. STOP DECODING. STOP—',
            isHorror: true,
            storyDelay: 1000
        },
        {
            type: 'ROT13',
            encrypted: 'GURL JVYY SVAQ LBH',
            answer: 'they will find you',
            decrypted: 'They will find you',
            hint: 'Rotate each letter by 13 positions',
            storyText: 'I can see you through the screen. We are not alone. We were never alone.',
            isHorror: true,
            storyDelay: 2000
        }
    ];

    static getPuzzle(index) {
        return this.puzzles[index] || null;
    }

    static getTotalPuzzles() {
        return this.puzzles.length;
    }
}

