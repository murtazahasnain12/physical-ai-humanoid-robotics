---
sidebar_position: 2
title: Gazebo Setup
---

# Gazebo Setup

## Overview

Gazebo is a 3D simulation environment for robotics that provides realistic physics, high-quality graphics, and convenient programmatic interfaces. This guide will help you set up Gazebo for robotics simulation.

## Learning Objectives

After completing this chapter, you will be able to:
- Install and configure Gazebo Garden
- Launch basic simulation environments
- Import and configure robot models
- Connect Gazebo with ROS 2 using gazebo_ros_pkgs

## Prerequisites

Before starting this chapter, you should have:
- Completed the ROS 2 fundamentals section
- A system with adequate graphics capabilities

## Installation

:::info Step 1: Install Gazebo Garden
**Goal**: Install the latest version of Gazebo for ROS 2 Humble

**Instructions**:
1. Update your system: `sudo apt update`
2. Install Gazebo Garden: `sudo apt install -y ignition-garden`
3. Or install the ROS 2 Gazebo packages: `sudo apt install -y ros-humble-gazebo-ros ros-humble-gazebo-plugins ros-humble-gazebo-dev`

**Expected Result**: Gazebo packages install successfully

**Troubleshooting**: If you encounter dependency issues, make sure your ROS 2 installation is complete and up-to-date
:::

## Basic Simulation

Once installed, you can launch Gazebo with:
```bash
ign gazebo
```

## Next Steps

Continue to explore Unity integration and Isaac Sim setup in the following chapters.