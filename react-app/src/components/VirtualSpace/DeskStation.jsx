import React, { useState } from 'react';
import { useCursor, RoundedBox } from '@react-three/drei';

export default function DeskStation() {
    const [hovered, setHovered] = useState(false);
    useCursor(hovered, 'pointer', 'auto');

    return (
        <group position={[0, 0, 0]}>
            {/* The Main Desk Surface */}
            <mesh 
                position={[0, 2, 0]} 
                castShadow 
                receiveShadow
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
                onClick={() => console.log("Desk Clicked!")}
            >
                <boxGeometry args={[8, 0.2, 4]} />
                <meshStandardMaterial color={hovered ? "#334155" : "#1e293b"} />
            </mesh>

            {/* Desk Legs */}
            <mesh position={[-3.5, 1, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.2, 2, 3.8]} />
                <meshStandardMaterial color="#0f172a" />
            </mesh>
            <mesh position={[3.5, 1, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.2, 2, 3.8]} />
                <meshStandardMaterial color="#0f172a" />
            </mesh>

            {/* Monitor */}
            <group position={[0, 2.1, -1]}>
                {/* Stand */}
                <mesh position={[0, 0.4, 0]} castShadow>
                    <boxGeometry args={[0.2, 0.8, 0.2]} />
                    <meshStandardMaterial color="#0f172a" />
                </mesh>
                <mesh position={[0, 0.1, 0.2]} castShadow>
                     <boxGeometry args={[1, 0.1, 0.8]} />
                     <meshStandardMaterial color="#0f172a" />
                </mesh>
                
                {/* Screen frame */}
                <RoundedBox args={[4, 2.5, 0.1]} radius={0.05} smoothness={4} position={[0, 1.2, 0.2]} castShadow>
                    <meshStandardMaterial color="#020617" />
                </RoundedBox>

                {/* Glowing Screen Surface */}
                <mesh position={[0, 1.2, 0.26]}>
                    <planeGeometry args={[3.8, 2.3]} />
                    <meshBasicMaterial color={hovered ? "#e0f2fe" : "#bae6fd"} />
                </mesh>
                <pointLight position={[0, 1.2, 0.5]} intensity={0.5} color="#bae6fd" distance={5} />
            </group>

        </group>
    );
}
