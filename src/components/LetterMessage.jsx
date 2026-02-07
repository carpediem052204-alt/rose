import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const LetterMessage = () => {
    // Customization details
    const letterContent = `My Love,
On this Rose Day, each petal symbolizes my admiration for you. Your presence colors my world with joy and warmth. Like a rose in full bloom, your beauty captivates my heart. The red roses reflect the passion that burns for you, while the white ones signify the purity of our love. In the garden of life, you're my most cherished blossom. Thank you for being my source of love and inspiration. Our journey together is as sweet as the fragrance of roses. Happy Rose Day, my love. Here's to many more petals of shared laughter and enduring love.`;

    const formattedContent = letterContent.split('\n').map((line, i) => (
        <React.Fragment key={i}>
            {line}
            <br />
        </React.Fragment>
    ));

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#0a0a0a] px-4 py-12 relative overflow-y-auto">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-rose-900/10 rounded-full blur-[100px]"
                        style={{
                            width: Math.random() * 400 + 200,
                            height: Math.random() * 400 + 200,
                            left: Math.random() * 100 + '%',
                            top: Math.random() * 100 + '%',
                        }}
                        animate={{
                            x: [0, 50, -50, 0],
                            y: [0, -50, 50, 0],
                        }}
                        transition={{
                            duration: 20 + Math.random() * 10,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="max-w-2xl w-full bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-2xl relative z-10 shadow-2xl"
            >
                <div className="absolute -top-6 -left-6 md:-top-10 md:-left-10 text-6xl md:text-8xl opacity-20 rotate-[-15deg]">
                    🌹
                </div>

                <h2 className="text-3xl md:text-5xl font-serif text-rose-200 mb-8 border-b border-white/10 pb-6">
                    For You, Shivuuu
                </h2>

                <div className="space-y-6 text-gray-200 font-light text-lg md:text-xl leading-relaxed font-sans opacity-90">
                    <p>{formattedContent}</p>
                </div>

                <div className="mt-12 pt-6 border-t border-white/10 flex flex-col items-end">
                    <p className="text-sm tracking-widest uppercase text-rose-300 mb-2">
                        Forever Yours,
                    </p>
                    <p className="text-2xl md:text-4xl font-serif text-white italic">
                        Mr.Engineer
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default LetterMessage;
