import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Book sidebar with structured navigation
  bookSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      items: [
        'intro/index',
        'intro/physical-ai-fundamentals',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'ROS 2 Fundamentals',
      items: [
        'ros2/index',
        'ros2/setup',
        'ros2/nodes-and-packages',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Simulation Environments',
      items: [
        'simulation/index',
        'simulation/gazebo-setup',
        'simulation/unity-integration',
        'simulation/isaac-setup',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Isaac Platform',
      items: [
        'isaac/index',
        'isaac/perception-workflows',
        'isaac/synthetic-data',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'VLA Systems',
      items: [
        'vla/index',
        'vla/voice-command-integration',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Capstone Project',
      items: [
        'capstone/index',
        'capstone/architecture',
        'capstone/complete-workflow',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Hardware Setup',
      items: [
        'hardware/index',
        'hardware/workstation-setup',
        'hardware/jetson-kits',
      ],
      collapsed: false,
    },
  ],
};

export default sidebars;
