"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "./ui/button";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="py-28 mt-10 px-4 sm:px-6 lg:px-4">
      <div className="max-w-2xl mx-auto grid items-center justify-start text-wrap mx-auto prose">
        <div className="text-sm text-gray-500">About</div>
        <div className="mt-1 text-lg font-semibold text-black/90 leading-snug">
           About
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={
            isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
          }
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-[15px] sm:text-[16px] text-gray-500 py-5"
        >
      
          <p>
            I&apos;m Stephen, an AI and machine learning engineer. I
            build systems that take raw data, documents, and messy
            user questions and turn them into answers people can rely
            on.
          </p>
          <p className="mt-2">
            A lot of my earlier work was in retrieval, mostly for
            document understanding and search: RAG pipelines,
            embeddings, and prompting strategies. The lesson that
            stuck is that a good answer depends as much on what you
            feed the model as on the model itself.
          </p>
          <p className="mt-2">
            These days I focus on the modeling side: building machine
            learning models, tuning their parameters, and evaluating
            them properly, checking each one against a standard
            baseline before calling it done. Then I put it into a
            full-stack application, because a model only earns its
            keep once someone can actually use it. That arc, from
            training run to shipped product, is the part of the job I
            enjoy most.
          </p>
          <p className="mt-2">
            Much of that foundation came from practicing under{" "}
            <Link
              href="https://www.linkedin.com/company/externhq/posts/?feedView=all"
              className="hover:text-green-900"
            >
              <strong>Extern,</strong>
            </Link>

            <Link
              href="https://www.coursera.org/"
              className="hover:text-blue-900 ml-2"
            >
              <strong>Coursera</strong>
            </Link>
            , where I worked on RAG and AI architecture problems in a
            real project setting and learned what company-grade
            delivery takes: clear scope, honest review, documentation,
            and shipping on a deadline.
          </p>
          <p className="mt-2">
            Outside of project work, I build in public. Sharing
            progress with 230+ followers on X and learning from
            mentors like{" "}
            <Link href="https://x.com/AndrewYNg">
              <strong className="hover:opacity-100 opacity-90 transition-opacity transition-colors">@AndrewYNg</strong>
            </Link>
            ,{" "}
            <Link href="https://x.com/karpathy">
              <strong className="hover:opacity-100 opacity-90 transition-opacity transition-colors">@karpathy</strong>
            </Link>
            ,{" "}
            <Link href="https://x.com/rasbt">
              <strong className="hover:opacity-100 opacity-90 transition-opacity transition-colors">@rasbt</strong>
            </Link>
            , and{" "}
            <Link href="https://x.com/fchollet">
              <strong className="hover:opacity-100 opacity-90 transition-opacity transition-colors">@fchollet</strong>
            </Link>{" "}
            has shaped how I approach building AI products: move fast,
            but keep the fundamentals solid.
          </p>
          <p className="mt-2">
            Away from code, I play keyboard and drums.
          </p>
        </motion.div>
      </div>

      <div className="flex items-end justify-center mt-12 px-4 sm:px-6">
        <Link
          href="https://www.linkedin.com/in/stephenadebanjo/?isSelfProfile=true"
          target="_blank"
          className="w-[40%] sm:w-[28%] max-w-[280px] origin-bottom -rotate-[10deg]"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={
              isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
            }
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: "easeOut",
            }}
            className="flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              <Image
                src="/img/view_picture.jpg"
                width={460}
                height={720}
                alt="Stephen outdoors"
                sizes="(max-width: 768px) 28vw, 280px"
                quality={95}
                className="w-full h-auto rounded-sm"
              />
            </motion.div>
          </motion.div>
        </Link>

        <Link
          href="https://www.linkedin.com/in/stephenadebanjo/?isSelfProfile=true"
          target="_blank"
          className="w-[40%] sm:w-[28%]  max-w-[280px] -ml-[6%] origin-bottom rotate-[10deg]"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={
              isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
            }
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: "easeOut",
            }}
            className="flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              <Image
                src="/img/garden_image.jpg"
                width={460}
                height={720}
                alt="Stephen in a garden"
                sizes="(max-width: 768px) 28vw, 280px"
                quality={95}
                className="w-full h-auto rounded-md"
              />
              
            </motion.div>
          </motion.div>
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={
          isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
        }
        transition={{
          duration: 0.6,
          delay: 0.5,
          ease: "easeOut",
        }}
        className="flex justify-center mt-10"
      >
        <Button className="!bg-black/90 text-white !cursor-pointer !py-5 !px-10 hover:!bg-black/82">
          <a href="#contact" aria-label="Contact for collaboration" className="text-base">
            Let&apos;s collaborate!
          </a>
        </Button>
      </motion.div>
    </div>
  );
};

export default About;
