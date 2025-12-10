---
sidebar_position: 3
title: Nodes and Packages
---

# Nodes and Packages

## Overview

This chapter covers the fundamental building blocks of ROS 2: nodes, packages, and their communication patterns. You'll learn how to create, build, and run ROS 2 packages containing nodes that communicate through topics, services, and actions.

## Learning Objectives

After completing this chapter, you will be able to:
- Create ROS 2 packages with proper structure
- Implement nodes in Python and C++
- Establish communication between nodes using topics
- Create and use services for request-response communication
- Implement actions for long-running tasks with feedback

## Prerequisites

Before starting this chapter, you should have:
- Completed the ROS 2 Setup Guide
- Basic knowledge of Python or C++

## Creating Your First Package

:::info Step 1: Create a Package
**Goal**: Create a new ROS 2 package for your nodes

**Instructions**:
1. Create a workspace directory: `mkdir -p ~/ros2_workspace/src`
2. Navigate to the source directory: `cd ~/ros2_workspace/src`
3. Create a new package: `ros2 pkg create --build-type ament_python my_robot_package`

**Expected Result**: A new package directory with proper ROS 2 structure

**Troubleshooting**: If you get permission errors, ensure you're in the right directory and have proper permissions
:::

## Nodes and Communication

ROS 2 nodes communicate through several mechanisms:
- **Topics**: Publish/subscribe pattern for continuous data streams
- **Services**: Request/response pattern for single requests
- **Actions**: Goal/feedback/result pattern for long-running tasks

## Next Steps

In the next sections, we'll explore each communication pattern with practical examples and tutorials.