import { DecryptionPuzzle } from '../puzzles/DecryptionPuzzle.js';
import { StoryManager } from '../managers/StoryManager.js';

export class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        this.currentPuzzleIndex = 0;
        this.storyManager = null;
    }

    create() {
        const { width, height } = this.cameras.main;

        // Initialize story manager
        this.storyManager = new StoryManager(this);

        // Create UI background
        this.add.rectangle(0, 0, width, height, 0x000000).setOrigin(0, 0);

        // Create puzzle area
        this.puzzleArea = this.add.container(width / 2, height / 2);

        // Create UI elements
        this.createUI();

        // Load first puzzle
        this.loadPuzzle(0);

        // Subtle screen flicker effect
        this.time.addEvent({
            delay: Phaser.Math.Between(3000, 8000),
            callback: () => {
                this.cameras.main.flash(50, 0, 0, 0);
            },
            loop: true
        });
    }

    createUI() {
        const { width, height } = this.cameras.main;

        // Header
        this.add.rectangle(width / 2, 30, width, 60, 0x1a1a1a).setOrigin(0.5, 0);
        this.add.text(width / 2, 30, 'MESSAGE DECODER', {
            fontSize: '24px',
            fontFamily: 'Courier New',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5, 0);

        // Status bar
        this.statusText = this.add.text(width / 2, 60, 'Status: Ready', {
            fontSize: '14px',
            fontFamily: 'Courier New',
            color: '#888888'
        }).setOrigin(0.5, 0);

        // Progress indicator
        this.progressText = this.add.text(width - 20, height - 20, 'Message 1/5', {
            fontSize: '14px',
            fontFamily: 'Courier New',
            color: '#666666'
        }).setOrigin(1, 1);
    }

    loadPuzzle(index) {
        // Clear previous puzzle
        this.puzzleArea.removeAll(true);
        this.currentInput = '';

        const puzzle = DecryptionPuzzle.getPuzzle(index);
        if (!puzzle) {
            this.showEnding();
            return;
        }

        this.currentPuzzle = puzzle;
        this.currentPuzzleIndex = index;

        // Update progress
        this.progressText.setText(`Message ${index + 1}/${DecryptionPuzzle.getTotalPuzzles()}`);

        // Display encrypted message
        const encryptedText = this.add.text(0, -200, puzzle.encrypted, {
            fontSize: '18px',
            fontFamily: 'Courier New',
            color: '#ffffff',
            wordWrap: { width: 800 },
            align: 'center'
        }).setOrigin(0.5);

        this.puzzleArea.add(encryptedText);

        // Show puzzle type
        const typeText = this.add.text(0, -120, `Type: ${puzzle.type}`, {
            fontSize: '16px',
            fontFamily: 'Courier New',
            color: '#888888'
        }).setOrigin(0.5);

        this.puzzleArea.add(typeText);

        // Create input field
        this.createInputField();

        // Show hint if available
        if (puzzle.hint) {
            const hintText = this.add.text(0, 150, `Hint: ${puzzle.hint}`, {
                fontSize: '14px',
                fontFamily: 'Courier New',
                color: '#666666',
                fontStyle: 'italic'
            }).setOrigin(0.5);

            this.puzzleArea.add(hintText);
        }

        // Show story text
        if (puzzle.storyText) {
            this.storyManager.showStory(puzzle.storyText, puzzle.storyDelay || 0);
        }
    }

    createInputField() {
        const inputBg = this.add.rectangle(0, 50, 600, 40, 0x1a1a1a)
            .setStrokeStyle(2, 0xffffff)
            .setInteractive();

        this.inputText = this.add.text(0, 50, '', {
            fontSize: '18px',
            fontFamily: 'Courier New',
            color: '#ffffff'
        }).setOrigin(0.5);

        this.puzzleArea.add([inputBg, this.inputText]);

        // Handle keyboard input
        this.input.keyboard.on('keydown', (event) => {
            if (event.key === 'Enter') {
                this.checkAnswer();
            } else if (event.key === 'Backspace') {
                this.currentInput = this.currentInput.slice(0, -1);
                this.updateInputDisplay();
            } else if (event.key.length === 1) {
                this.currentInput = (this.currentInput || '') + event.key;
                this.updateInputDisplay();
            }
        });

        this.currentInput = '';
        this.updateInputDisplay();
    }

    updateInputDisplay() {
        this.inputText.setText(this.currentInput || '_');
    }

    checkAnswer() {
        const answer = this.currentInput.trim().toLowerCase();
        const correctAnswer = this.currentPuzzle.answer.toLowerCase();

        if (answer === correctAnswer) {
            this.statusText.setText('Status: Correct');
            this.statusText.setColor('#00ff00');

            // Show decrypted message
            this.showDecryptedMessage();

            // Wait then load next puzzle
            this.time.delayedCall(2000, () => {
                this.loadPuzzle(this.currentPuzzleIndex + 1);
                this.statusText.setText('Status: Ready');
                this.statusText.setColor('#888888');
            });
        } else {
            this.statusText.setText('Status: Incorrect - Try again');
            this.statusText.setColor('#ff0000');

            // Flash red
            this.cameras.main.flash(200, 255, 0, 0);

            // Reset after delay
            this.time.delayedCall(1000, () => {
                this.statusText.setText('Status: Ready');
                this.statusText.setColor('#888888');
            });
        }
    }

    showDecryptedMessage() {
        const decryptedText = this.add.text(0, 250, this.currentPuzzle.decrypted, {
            fontSize: '16px',
            fontFamily: 'Courier New',
            color: '#ffffff',
            wordWrap: { width: 700 },
            align: 'center'
        }).setOrigin(0.5);

        this.puzzleArea.add(decryptedText);

        // If this is a horror message, make it red
        if (this.currentPuzzle.isHorror) {
            decryptedText.setColor('#ff0000');
            this.cameras.main.shake(500, 0.01);
        }
    }

    showEnding() {
        this.puzzleArea.removeAll(true);

        const endingText = this.add.text(0, 0, 'ALL MESSAGES DECODED\n\nSYSTEM SHUTDOWN INITIATED...', {
            fontSize: '32px',
            fontFamily: 'Courier New',
            color: '#ff0000',
            align: 'center',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        this.puzzleArea.add(endingText);

        // Final horror reveal
        this.time.delayedCall(3000, () => {
            endingText.setText('THEY ARE WATCHING\n\nYOU ARE NOT ALONE');
            this.cameras.main.shake(1000, 0.02);
        });
    }
}

