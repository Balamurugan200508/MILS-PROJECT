import React from 'react';
import { Grid } from '@react-three/drei';

export default function Environment() {
    return (
        <group>
            {/* The Floor */}
            <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[30, 30]} />
                <meshStandardMaterial color="#0f172a" />
            </mesh>

            {/* Glowing Grid overlay on the floor */}
            <Grid 
                position={[0, 0.01, 0]}
                infiniteGrid 
                fadeDistance={100} 
                cellColor="#38bdf8" 
                sectionColor="#0284c7" 
                cellSize={1} 
                sectionSize={5} 
                cellThickness={0.5}
            />

            {/* Back Wall (Left) */}
            <mesh receiveShadow position={[-15, 5, 0]} rotation={[0, Math.PI / 2, 0]}>
                <planeGeometry args={[30, 10]} />
                <meshStandardMaterial color="#1e293b" />
            </mesh>
            
            {/* Wall Accent strip (Left) */}
            <mesh position={[-14.9, 5, 0]} rotation={[0, Math.PI / 2, 0]}>
                <planeGeometry args={[30, 0.2]} />
                <meshBasicMaterial color="#38bdf8" />
            </mesh>

            {/* Back Wall (Right) */}
            <mesh receiveShadow position={[0, 5, -15]}>
                <planeGeometry args={[30, 10]} />
                <meshStandardMaterial color="#1e293b" />
            </mesh>

            {/* Wall Accent strip (Right) */}
            <mesh position={[0, 5, -14.9]}>
                <planeGeometry args={[30, 0.2]} />
                <meshBasicMaterial color="#818cf8" />
            </mesh>
        </group>
    );
}
