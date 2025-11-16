export class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const { width, height } = this.cameras.main;

        // Title
        this.add.text(width / 2, height / 2 - 150, 'DECRYPT', {
            fontSize: '64px',
            fontFamily: 'Courier New',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Subtitle
        this.add.text(width / 2, height / 2 - 80, 'Message Decoder v2.1', {
            fontSize: '20px',
            fontFamily: 'Courier New',
            color: '#888888'
        }).setOrigin(0.5);

        // Start button
        const startButton = this.add.rectangle(width / 2, height / 2 + 50, 200, 50, 0xffffff)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                this.scene.start('GameScene');
            })
            .on('pointerover', () => {
                startButton.setFillStyle(0xcccccc);
            })
            .on('pointerout', () => {
                startButton.setFillStyle(0xffffff);
            });

        this.add.text(width / 2, height / 2 + 50, 'START', {
            fontSize: '24px',
            fontFamily: 'Courier New',
            color: '#000000',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Instructions
        this.add.text(width / 2, height / 2 + 150, 'Decode encrypted messages to progress', {
            fontSize: '16px',
            fontFamily: 'Courier New',
            color: '#666666'
        }).setOrigin(0.5);

        // Flickering effect
        this.time.addEvent({
            delay: 2000,
            callback: () => {
                this.cameras.main.flash(100, 0, 0, 0);
            },
            loop: true
        });
    }
}

