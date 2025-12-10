---
sidebar_position: 2
title: ROS 2 Setup Guide
---

# ROS 2 Setup Guide

## Overview

This guide will walk you through installing and configuring ROS 2 Humble Hawksbill on Ubuntu 22.04, the recommended distribution for this book.

## Prerequisites

- Ubuntu 22.04 LTS installed
- Internet connection
- Administrative (sudo) access

## Installation Steps

:::info Step 1: Set Locale
**Goal**: Ensure locale is properly configured for ROS 2

**Instructions**:
1. Open a terminal
2. Run: `sudo locale-gen en_US.UTF-8`

**Expected Result**: Locale generation completes without errors

**Troubleshooting**: If you get permission errors, ensure you're using sudo properly
:::

:::info Step 2: Add ROS 2 Repository
**Goal**: Add the official ROS 2 package repository

**Instructions**:
1. Run: `sudo apt update && sudo apt install -y curl gnupg lsb-release`
2. Add the ROS 2 GPG key: `sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg`
3. Add the repository: `echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(source /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null`

**Expected Result**: Repository configuration files are created successfully

**Troubleshooting**: If you get GPG errors, try downloading the key again
:::

:::info Step 3: Install ROS 2
**Goal**: Install the ROS 2 desktop package

**Instructions**:
1. Update package list: `sudo apt update`
2. Install ROS 2 Humble: `sudo apt install -y ros-humble-desktop`
3. Install additional tools: `sudo apt install -y python3-colcon-common-extensions python3-rosdep python3-vcstool`

**Expected Result**: All packages install successfully

**Troubleshooting**: If packages fail to install, check your internet connection and repository configuration
:::

:::info Step 4: Initialize rosdep
**Goal**: Set up rosdep for managing system dependencies

**Instructions**:
1. Initialize rosdep: `sudo rosdep init`
2. Update rosdep: `rosdep update`

**Expected Result**: rosdep initializes and updates successfully

**Troubleshooting**: If initialization fails, you may need to manually create the rosdep directory
:::

:::info Step 5: Source ROS 2 Environment
**Goal**: Configure your shell to use ROS 2

**Instructions**:
1. Add to your bashrc: `echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc`
2. Source the environment: `source ~/.bashrc`

**Expected Result**: ROS 2 commands become available in your terminal

**Troubleshooting**: If commands aren't found, manually source the setup.bash file
:::

## Verification

Run the following command to verify your installation:
```bash
ros2 --version
```

You should see the version of ROS 2 installed.

## Next Steps

Continue to [Nodes and Packages](./nodes-and-packages) to learn about creating your first ROS 2 packages.