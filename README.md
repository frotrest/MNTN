# Project Overview

**MNTN** is a high-end landing page for an exciting hiking guide. It’s designed for outdoor enthusiasts who want to transition from beginner hikers to experts. The project was built as a professional pet project to demonstrate advanced Tailwind CSS layouts, complex positioning, and modern React patterns.

## Purpose

Guidance for Adventurers: Provides a structured 3-step guide to help people plan their hikes according to their experience level.

Showcase Frontend Mastery: Serves as a portfolio piece that demonstrates the ability to implement pixel-perfect designs from Figma, including large-scale typography and overlapping elements.

## Features

Core Functionality:

Immersive Z-Pattern Layout: Content sections alternate positions (text/image) for a dynamic reading experience, optimized via React's conditional rendering.

Vertical Pagination & Social Sidebar: A fixed navigation system that tracks the user’s progress and provides quick access to social media.

Interactive UI: Hover-triggered animations (sliding arrows, opacity shifts) that enhance user engagement.

Animations on Scroll: \* Elements annotated with data-animate are triggered using the IntersectionObserver API, creating a smooth entrance for content as the user scrolls down the mountain.

## Technical Implementation

useAnimateOnScroll: A custom React hook that manages the IntersectionObserver logic, keeping the codebase clean and reusable.

Tailwind Arbitrary Values: Heavy use of Tailwind’s JIT engine (e.g., text-[240px], before:content-['']) to achieve the exact spacing and large background numbers seen in the original design.

**Component-Based Architecture: The project is broken down into modular components (Header, Step, Footer, Container) for high maintainability and scalability.**
