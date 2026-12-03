"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaYoutube, FaXTwitter, FaInstagram } from "react-icons/fa6";

const socials = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@StephenAdebanjo-q6t",
    Icon: FaYoutube,
  },
  {
    name: "X",
    href: "https://x.com/Midecodez",
    Icon: FaXTwitter,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/step_hendev",
    Icon: FaInstagram,
  },
];

const SocialProof = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="pt-28 pb-28 px-4 sm:px-6 lg:px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-sm text-gray-500">Social Proof</div>
        <div className="mt-1 text-lg font-semibold text-black/90 leading-snug">
          Social Proof
        </div>

        <div className="relative group mt-6 overflow-hidden border border-gray-200 hover:border-blue-300 transition-colors duration-300 rounded-2xl bg-gray-50/85 p-5 sm:p-6">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-5 font-mono -right-4 overflow-hidden text-8xl font-bold leading-none text-gray-300 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          >
            18
          </span>
          <div className="flex items-start gap-2">
            <span aria-hidden="true" className="text-black/90">
              •
            </span>
            <span className="font-medium text-black/90">Daily Tech Videos</span>
          </div>

          <div className="mt-3 text-2xl font-bold text-black/90">
            2025-2026
          </div>

          <p className="mt-2 text-gray-600 text-sm">
            Engaged In a 2 days daily tech Conent Creation for 2 months, and have been making Tech vidoes ever since, from Machine-Learning to Python ever since, on all Social Media platforms.
          </p>  
          <div className="mt-6 flex items-center gap-4">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="text-gray-700 hover:text-gray-600 transition-colors"
              >
                <Icon className="size-7 hover:scale-110 transition-transform duration-200 motion-reduce:hover:scale-100" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SocialProof;
