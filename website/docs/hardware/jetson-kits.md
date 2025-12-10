---
sidebar_position: 3
title: Jetson Kits Setup
---

# Jetson Kits Setup

## Overview

This chapter covers setting up NVIDIA Jetson development kits for edge AI and robotics applications. You'll learn to configure Jetson Orin and other Jetson platforms for running AI models and controlling robots in real-world environments, enabling the transition from simulation to physical deployment.

## Learning Objectives

After completing this chapter, you will be able to:
- Flash and configure Jetson development kits
- Install ROS 2 and robotics libraries on Jetson platforms
- Optimize Jetson systems for real-time robotics applications
- Set up communication between Jetson and robot hardware
- Deploy AI models for edge inference on Jetson platforms

## Prerequisites

Before starting this chapter, you should have:
- NVIDIA Jetson Orin AGX, Orin NX, or similar development kit
- MicroSD card (if applicable) or Jetson carrier board
- Basic understanding of embedded Linux systems
- Completed ROS 2 fundamentals section

## Jetson Platform Options

NVIDIA Jetson platforms suitable for robotics include:

1. **Jetson Orin AGX**: High-performance option for complex AI models
2. **Jetson Orin NX**: Balanced performance and power consumption
3. **Jetson Orin Nano**: Cost-effective option for simpler applications
4. **Jetson Xavier NX**: Previous generation option still suitable for many tasks

## Basic Setup

:::info Step 1: Flash Jetson OS
**Goal**: Install Jetson OS with AI and robotics support

**Instructions**:
1. Download Jetson SDK Manager from NVIDIA Developer website
2. Connect Jetson board to host PC via USB
3. Use SDK Manager to flash appropriate Jetson OS image
4. Complete initial setup and network configuration

**Expected Result**: Jetson board boots with configured OS and network access

**Troubleshooting**: Ensure proper USB connection and power supply for flashing
:::

## Next Steps

Explore sim-to-real deployment strategies that leverage both workstation and Jetson platforms.