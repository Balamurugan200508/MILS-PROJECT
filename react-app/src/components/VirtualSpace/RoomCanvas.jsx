import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import AvatarDrone from './AvatarDrone';

export default function RoomCanvas({ message }) {
    const [bgTheme, setBgTheme] = useState('office');

    // Make sure we use the correct image extensions that exist in our public folder
    const bgImageSrc = bgTheme === 'office' ? '/office-bg.jpg' : '/house-bg.jpg';

    return (
        <div className="w-full h-full rounded-3xl overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-slate-800/50">
            {/* Background Image Layer */}
            <img 
                src={bgImageSrc} 
                alt={`${bgTheme} Background`}
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-80 transition-all duration-500 ease-in-out" 
            />

            {/* Background Switcher Buttons */}
            <div className="absolute top-4 right-4 z-50 flex gap-2">
                <button 
                    onClick={() => setBgTheme('office')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        bgTheme === 'office' 
                            ? 'bg-cyan-500 text-slate-900 shadow-[0_0_15px_rgba(6,182,212,0.5)]' 
                            : 'bg-slate-800/80 text-cyan-400 border border-slate-700 hover:bg-slate-700'
                    }`}
                >
                    Office
                </button>
                <button 
                    onClick={() => setBgTheme('house')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        bgTheme === 'house' 
                            ? 'bg-purple-500 text-slate-900 shadow-[0_0_15px_rgba(168,85,247,0.5)]' 
                            : 'bg-slate-800/80 text-purple-400 border border-slate-700 hover:bg-slate-700'
                    }`}
                >
                    House
                </button>
            </div>

            <Canvas className="z-10" shadows>
                {/* Isometric-style Camera Setup */}
                <PerspectiveCamera 
                    makeDefault 
                    position={[10, 10, 10]} 
                    fov={55}
                />
                
                {/* Controls (restricted to feel like a room) */}
                <OrbitControls 
                    enableDamping 
                    dampingFactor={0.05}
                    minDistance={10}
                    maxDistance={30}
                    maxPolarAngle={Math.PI / 2 - 0.05} // Don't go below floor
                    minPolarAngle={0.1} // Don't go straight top-down
                />

                {/* Lighting */}
                <ambientLight intensity={1.5} />
                <directionalLight 
                    position={[10, 20, 10]} 
                    intensity={2.5} 
                    castShadow 
                    shadow-mapSize={[2048, 2048]}
                    color="#ffffff" // Clean white main light
                />
                <pointLight position={[-10, 5, -10]} intensity={3} color="#818cf8" distance={50} /> {/* Purple neon accent */}
                <pointLight position={[10, 5, -10]} intensity={2} color="#38bdf8" distance={50} /> {/* Cyan neon fill */}

                {/* 3D Scene Contents */}
                <Suspense fallback={null}>
                    <group position={[0, -2, 0]}>
                        {/* Only the Avatar Drone remains, sitting directly on your background image */}
                        <AvatarDrone message={message} theme={bgTheme} />
                    </group>
                </Suspense>
            </Canvas>
        </div>
    );
}
