export class StoryManager {
    constructor(scene) {
        this.scene = scene;
        this.storyText = null;
        this.storyContainer = null;
    }

    showStory(text, delay = 0) {
        if (this.storyContainer) {
            this.storyContainer.destroy();
        }

        const { width, height } = this.scene.cameras.main;

        // Create story container at bottom
        this.storyContainer = this.scene.add.container(width / 2, height - 100);

        // Background
        const bg = this.scene.add.rectangle(0, 0, width - 40, 120, 0x0a0a0a)
            .setStrokeStyle(1, 0x333333);

        // Story text
        this.storyText = this.scene.add.text(0, 0, '', {
            fontSize: '14px',
            fontFamily: 'Courier New',
            color: '#cccccc',
            wordWrap: { width: width - 80 },
            align: 'center'
        }).setOrigin(0.5);

        this.storyContainer.add([bg, this.storyText]);

        // Typewriter effect
        this.scene.time.delayedCall(delay, () => {
            this.typewriterEffect(text, 30);
        });
    }

    typewriterEffect(text, speed = 50) {
        let index = 0;
        this.storyText.setText('');

        const timer = this.scene.time.addEvent({
            delay: speed,
            callback: () => {
                if (index < text.length) {
                    this.storyText.setText(text.substring(0, index + 1));
                    index++;
                } else {
                    timer.remove();
                }
            },
            loop: true
        });
    }

    hideStory() {
        if (this.storyContainer) {
            this.storyContainer.destroy();
            this.storyContainer = null;
        }
    }
}

