import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, useTexture } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import { FBXLoader } from 'three-stdlib';
import SpeechBubble from './SpeechBubble';
import { useAvatarVoice } from '../../hooks/useAvatarVoice';

function AnimatedOfficeAvatar({ isSpeaking }) {
    // Reverting to FBX as the GLB was not a valid model file
    const fbx = useLoader(FBXLoader, '/office-avatar.fbx');
    
    // Simple bobbing animation
    const groupRef = useRef();
    
    useFrame((state) => {
        if (groupRef.current) {
            // Emphasize movement when speaking
            const speed = isSpeaking ? 12 : 2;
            const amplitude = isSpeaking ? 0.4 : 0.1;
            
            // Add a slight rotation when speaking to simulate conversation gestures
            if (isSpeaking) {
                groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 5) * 0.1;
                groupRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 15) * 0.02);
            } else {
                // Return to neutral
                groupRef.current.rotation.y = 0;
                groupRef.current.scale.setScalar(1);
            }

            groupRef.current.position.y = Math.sin(state.clock.elapsedTime * speed) * amplitude - 2;
        }
    });

    return (
        <group ref={groupRef}>
            <primitive object={fbx} scale={0.02} position={[0, 0, 0]} />
        </group>
    );
}

export default function AvatarDrone({ message = "Systems Online. Hello Bala.", status = "normal", theme = "office" }) {
    const groupRef = useRef();
    
    // Connect Speech API and get animation state
    const { isSpeaking } = useAvatarVoice(message);

    // House avatar is still 2D for now
    const houseTexture = useTexture('/house-avatar.jpeg');

    // Hover animation for 2D avatar
    useFrame((state) => {
        if (groupRef.current && theme === 'house') {
            const speed = isSpeaking ? 12 : 2;
            const amplitude = isSpeaking ? 0.4 : 0.2;
            
            if (isSpeaking) {
                // Pulse the 2D plane size slightly
                groupRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 12) * 0.03);
            } else {
                groupRef.current.scale.setScalar(1);
            }
            
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime * speed) * amplitude + 3.5;
        }
    });

    const getStatusColor = () => {
        switch (status) {
            case 'warning': return '#f59e0b'; // Amber
            case 'critical': return '#ef4444'; // Red
            default: return '#06b6d4'; // Cyan
        }
    };

    const eyeColor = getStatusColor();

    return (
        <group ref={groupRef} position={theme === 'house' ? [2, 3.5, 2] : [0, -2.5, 2]}>
            
            {theme === 'office' ? (
                // 3D FBX Character for Office
                <AnimatedOfficeAvatar isSpeaking={isSpeaking} />
            ) : (
                // 2D Billboard Character for House
                <Billboard follow lockX={false} lockY={false} lockZ={false}>
                    <mesh position={[0, -1, 0]}>
                        <planeGeometry args={[4, 4]} />
                        <meshBasicMaterial map={houseTexture} transparent={true} />
                    </mesh>
                </Billboard>
            )}

            {/* Glowing Light Emitted by Avatar depending on status */}
            <pointLight position={[0, 0, 1]} intensity={0.5} color={eyeColor} distance={5} />

            {/* Dialogue Bubble */}
            {message && (
                <SpeechBubble message={message} theme={theme} />
            )}
        </group>
    );
}
