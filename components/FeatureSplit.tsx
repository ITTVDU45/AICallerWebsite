"use client";
import * as React from 'react';
import { motion } from 'framer-motion';
import { riseIn } from '@/lib/animations';
import { Card } from '@/lib/ui';

interface FeatureSplitProps {
  title: string;
  body: string;
  imageSide?: 'left' | 'right';
}

export default function FeatureSplit({ title, body, imageSide = 'right' }: FeatureSplitProps) {
  const gradientClass = imageSide === 'right'
    ? 'bg-gradient-to-r from-brand-500/15 via-transparent to-transparent'
    : 'bg-gradient-to-l from-brand-500/15 via-transparent to-transparent';
  const image = (
    <motion.div variants={riseIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
      <Card className="h-64 md:h-80 p-6">
        <div className={`h-full w-full rounded-xl ${gradientClass}`} />
      </Card>
    </motion.div>
  );

  const text = (
    <motion.div variants={riseIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
      <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
      <p className="mt-3 text-white/70 leading-relaxed md:text-lg md:leading-8">{body}</p>
    </motion.div>
  );

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-2">
        {imageSide === 'left' ? (
          <>
            {image}
            {text}
          </>
        ) : (
          <>
            {text}
            {image}
          </>
        )}
      </div>
    </div>
  );
}


