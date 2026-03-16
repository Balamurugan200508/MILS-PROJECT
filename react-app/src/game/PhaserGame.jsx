import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import MainScene from './MainScene';

export default function PhaserGame() {
    const gameContainerRef = useRef(null);
    const gameInstanceRef = useRef(null);

    useEffect(() => {
        if (!gameContainerRef.current) return;

        // Ensure we only initialize the game once
        if (!gameInstanceRef.current) {
            const config = {
                type: Phaser.AUTO,
                parent: gameContainerRef.current,
                width: 800,       // We can make this dynamic or scale later
                height: 500,
                backgroundColor: '#cfb590', // Matches the floor color we used in React
                pixelArt: false, // Set to true if using pixel art assets later
                scene: [MainScene],
                scale: {
                    mode: Phaser.Scale.FIT,
                    autoCenter: Phaser.Scale.CENTER_BOTH,
                },
                // Physics will be added later if needed for collisions
            };

            gameInstanceRef.current = new Phaser.Game(config);
        }

        // Cleanup on unmount
        return () => {
            if (gameInstanceRef.current) {
                gameInstanceRef.current.destroy(true);
                gameInstanceRef.current = null;
            }
        };
    }, []);

    return (
        <div
            ref={gameContainerRef}
            className="w-full h-full flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50"
            style={{ minHeight: '400px' }}
        />
    );
}
