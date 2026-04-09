import { motion } from 'framer-motion';

/**
 * Neural Network animated SVG illustration. 
 * Used as visual hero element on pages.
 */
export function NeuralNetworkVisual({
    className = '',
    primaryColor = 'hsl(243, 75%, 59%)',
    secondaryColor = 'hsl(280, 70%, 55%)',
}: {
    className?: string;
    primaryColor?: string;
    secondaryColor?: string;
}) {
    // Generate node positions for a neural network
    const layers = [
        [{ x: 80, y: 60 }, { x: 80, y: 140 }, { x: 80, y: 220 }, { x: 80, y: 300 }],
        [{ x: 200, y: 100 }, { x: 200, y: 180 }, { x: 200, y: 260 }],
        [{ x: 320, y: 80 }, { x: 320, y: 160 }, { x: 320, y: 240 }, { x: 320, y: 320 }],
        [{ x: 440, y: 120 }, { x: 440, y: 200 }, { x: 440, y: 280 }],
        [{ x: 560, y: 160 }, { x: 560, y: 240 }],
    ];

    // Generate connections
    const connections: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 0; i < layers.length - 1; i++) {
        for (const from of layers[i]) {
            for (const to of layers[i + 1]) {
                connections.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y });
            }
        }
    }

    return (
        <div className={`relative ${className}`}>
            <svg viewBox="0 0 640 380" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.8" />
                        <stop offset="100%" stopColor={secondaryColor} stopOpacity="0.8" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Connections */}
                {connections.map((conn, i) => (
                    <motion.line
                        key={`conn-${i}`}
                        x1={conn.x1}
                        y1={conn.y1}
                        x2={conn.x2}
                        y2={conn.y2}
                        stroke="url(#neuralGrad)"
                        strokeWidth="1"
                        strokeOpacity="0.15"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: i * 0.02, duration: 1 }}
                    />
                ))}

                {/* Animated data pulses on some connections */}
                {connections.filter((_, i) => i % 5 === 0).map((conn, i) => (
                    <motion.circle
                        key={`pulse-${i}`}
                        r="3"
                        fill={primaryColor}
                        filter="url(#glow)"
                        initial={{ cx: conn.x1, cy: conn.y1, opacity: 0 }}
                        animate={{
                            cx: [conn.x1, conn.x2],
                            cy: [conn.y1, conn.y2],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: 2,
                            delay: i * 0.4,
                            repeat: Infinity,
                            repeatDelay: 3,
                        }}
                    />
                ))}

                {/* Nodes */}
                {layers.flat().map((node, i) => (
                    <motion.g key={`node-${i}`}>
                        {/* Node glow */}
                        <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r="12"
                            fill={primaryColor}
                            opacity="0.1"
                            animate={{ r: [12, 16, 12], opacity: [0.1, 0.2, 0.1] }}
                            transition={{ duration: 3, delay: i * 0.15, repeat: Infinity }}
                        />
                        {/* Node */}
                        <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r="6"
                            fill="url(#neuralGrad)"
                            filter="url(#glow)"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.5 + i * 0.05, duration: 0.5, type: 'spring' }}
                        />
                    </motion.g>
                ))}
            </svg>
        </div>
    );
}

/**
 * Animated floating particles background.
 */
export function FloatingParticles({
    count = 20,
    className = '',
    color = 'hsl(243, 75%, 59%)',
}: {
    count?: number;
    className?: string;
    color?: string;
}) {
    const particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 10,
    }));

    return (
        <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
            {particles.map((p, _i) => (
                <motion.div
                    key={_i}
                    className="absolute rounded-full"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                        background: color,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        x: [0, 15, 0],
                        opacity: [0.1, 0.4, 0.1],
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            ))}
        </div>
    );
}

/**
 * Animated Africa continent SVG outline.
 */
export function AfricaOutline({
    className = '',
}: {
    className?: string;
}) {
    return (
        <div className={`relative ${className}`}>
            <svg
                viewBox="0 0 400 500"
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <linearGradient id="africaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="hsl(35, 90%, 55%)" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="hsl(25, 85%, 50%)" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="hsl(15, 80%, 50%)" stopOpacity="0.8" />
                    </linearGradient>
                    <filter id="africaGlow">
                        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Simplified Africa outline path */}
                <motion.path
                    d="M200,20 C220,25 250,30 260,50 C270,70 265,90 270,110 C280,120 300,115 310,130 C320,145 315,165 310,180 C305,195 310,210 315,230 C320,250 310,270 300,290 C290,310 280,330 270,350 C260,370 240,390 220,400 C200,410 180,405 170,390 C160,380 150,360 140,340 C130,320 125,300 120,280 C110,260 100,240 110,220 C115,200 125,185 130,170 C135,155 130,140 135,125 C140,110 150,100 155,85 C160,70 165,55 175,40 C185,28 195,22 200,20 Z"
                    stroke="url(#africaGrad)"
                    strokeWidth="2"
                    fill="none"
                    filter="url(#africaGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 3, ease: 'easeInOut' }}
                />

                {/* Glow fill */}
                <motion.path
                    d="M200,20 C220,25 250,30 260,50 C270,70 265,90 270,110 C280,120 300,115 310,130 C320,145 315,165 310,180 C305,195 310,210 315,230 C320,250 310,270 300,290 C290,310 280,330 270,350 C260,370 240,390 220,400 C200,410 180,405 170,390 C160,380 150,360 140,340 C130,320 125,300 120,280 C110,260 100,240 110,220 C115,200 125,185 130,170 C135,155 130,140 135,125 C140,110 150,100 155,85 C160,70 165,55 175,40 C185,28 195,22 200,20 Z"
                    fill="url(#africaGrad)"
                    opacity="0.05"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.03, 0.08, 0.03] }}
                    transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Connection dots on the continent */}
                {[
                    { cx: 200, cy: 100, label: 'Afrique du Nord' },
                    { cx: 250, cy: 180, label: 'Afrique de l\'Est' },
                    { cx: 160, cy: 200, label: 'Afrique de l\'Ouest' },
                    { cx: 220, cy: 300, label: 'Afrique Australe' },
                    { cx: 200, cy: 240, label: 'Afrique Centrale' },
                ].map((dot, i) => (
                    <motion.g key={i}>
                        <motion.circle
                            cx={dot.cx}
                            cy={dot.cy}
                            r="8"
                            fill="hsl(35, 90%, 55%)"
                            opacity="0.15"
                            animate={{ r: [8, 14, 8], opacity: [0.1, 0.25, 0.1] }}
                            transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                        />
                        <motion.circle
                            cx={dot.cx}
                            cy={dot.cy}
                            r="4"
                            fill="hsl(35, 90%, 55%)"
                            filter="url(#africaGlow)"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 3 + i * 0.3, type: 'spring' }}
                        />
                    </motion.g>
                ))}

                {/* Connection lines between dots */}
                {[
                    { x1: 200, y1: 100, x2: 160, y2: 200 },
                    { x1: 200, y1: 100, x2: 250, y2: 180 },
                    { x1: 160, y1: 200, x2: 200, y2: 240 },
                    { x1: 250, y1: 180, x2: 200, y2: 240 },
                    { x1: 200, y1: 240, x2: 220, y2: 300 },
                ].map((line, i) => (
                    <motion.line
                        key={`aline-${i}`}
                        x1={line.x1}
                        y1={line.y1}
                        x2={line.x2}
                        y2={line.y2}
                        stroke="hsl(35, 90%, 55%)"
                        strokeWidth="1"
                        strokeOpacity="0.3"
                        strokeDasharray="4 4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 3.5 + i * 0.2, duration: 1 }}
                    />
                ))}
            </svg>
        </div>
    );
}

/**
 * Animated brain circuit visual (more compact than NeuralNetwork).
 */
export function BrainCircuit({ className = '' }: { className?: string }) {
    return (
        <div className={`relative ${className}`}>
            <motion.div
                className="w-full aspect-square rounded-full relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
            >
                {/* Core glow */}
                <motion.div
                    className="absolute inset-[15%] rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-600/20 backdrop-blur-sm"
                    animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Inner ring */}
                <motion.div
                    className="absolute inset-[25%] rounded-full border-2 border-primary/20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />

                {/* Middle ring */}
                <motion.div
                    className="absolute inset-[10%] rounded-full border border-primary/10"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                />

                {/* Outer ring */}
                <motion.div
                    className="absolute inset-0 rounded-full border border-primary/5"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                />

                {/* Orbiting dots */}
                {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-primary shadow-lg shadow-primary/50"
                        style={{
                            top: '50%',
                            left: '50%',
                            transformOrigin: '0 0',
                        }}
                        animate={{
                            rotate: [angle, angle + 360],
                            x: [Math.cos((angle * Math.PI) / 180) * 80, Math.cos(((angle + 360) * Math.PI) / 180) * 80],
                            y: [Math.sin((angle * Math.PI) / 180) * 80, Math.sin(((angle + 360) * Math.PI) / 180) * 80],
                        }}
                        transition={{
                            duration: 15 + i * 2,
                            repeat: Infinity,
                            ease: 'linear',
                        }}
                    />
                ))}

                {/* Center icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary/30"
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 6, repeat: Infinity }}
                    >
                        <span className="text-white text-xl">🧠</span>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
