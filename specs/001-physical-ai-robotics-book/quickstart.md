# Quickstart Guide: Physical AI & Humanoid Robotics Book

**Feature**: 001-physical-ai-robotics-book
**Date**: 2025-12-09
**Phase**: Phase 1 of Implementation Plan

## Overview

This quickstart guide provides the essential steps to set up the Physical AI & Humanoid Robotics learning environment. Follow these steps to prepare your system for working through the book's tutorials and examples.

## Prerequisites

- Ubuntu 22.04 LTS (recommended) or Jetson Orin development kit
- Minimum 16GB RAM, 8+ CPU cores recommended
- NVIDIA GPU with CUDA support (for Isaac Sim and advanced features)
- Internet connection for package downloads
- At least 100GB free disk space

## Setup Steps

### 1. System Preparation

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install essential development tools
sudo apt install -y build-essential cmake git python3-pip python3-dev
sudo apt install -y curl wget vim htop glances
```

### 2. ROS 2 Humble Installation

```bash
# Set locale
sudo locale-gen en_US.UTF-8
export LANG=en_US.UTF-8

# Add ROS 2 repository
sudo apt update && sudo apt install -y curl gnupg lsb-release
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(source /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# Install ROS 2 Humble Desktop
sudo apt update
sudo apt install -y ros-humble-desktop
sudo apt install -y python3-colcon-common-extensions python3-rosdep python3-vcstool

# Initialize rosdep
sudo rosdep init
rosdep update

# Source ROS 2 environment
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
source ~/.bashrc
```

### 3. Gazebo Installation

```bash
# Install Gazebo Garden (recommended for ROS 2 Humble)
sudo apt install -y ignition-garden

# Or install Gazebo Classic (if needed for specific examples)
sudo apt install -y gazebo
```

### 4. Development Environment Setup

```bash
# Install Node.js and npm for Docusaurus
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Python virtual environment
pip3 install virtualenv

# Create project workspace
mkdir -p ~/ros2_workspace/src
cd ~/ros2_workspace

# Source ROS 2 in new terminal sessions
echo "source ~/ros2_workspace/install/setup.bash" >> ~/.bashrc
```

### 5. Book Code Examples Setup

```bash
# Clone the book repository
cd ~/ros2_workspace/src
git clone https://github.com/your-org/physical-ai-book-examples.git

# Build the workspace
cd ~/ros2_workspace
colcon build --packages-select book_examples

# Source the workspace
source install/setup.bash
```

## First Tutorial: Hello ROS 2

Let's run your first ROS 2 example to verify the installation:

```bash
# Terminal 1: Start ROS 2 daemon
source /opt/ros/humble/setup.bash
ros2 daemon start

# Terminal 2: Run a simple publisher
source ~/ros2_workspace/install/setup.bash
ros2 run demo_nodes_cpp talker

# Terminal 3: Run a simple subscriber
source ~/ros2_workspace/install/setup.bash
ros2 run demo_nodes_cpp listener
```

You should see messages being published and received between the nodes.

## Verification Steps

Run the following commands to verify your setup:

```bash
# Check ROS 2 installation
ros2 --version

# Check available packages
ros2 pkg list | grep demo

# Verify Python tools
python3 -c "import rclpy; print('rclpy OK')"

# Check Gazebo (if installed)
ign gazebo --version
```

## Troubleshooting

### Common Issues

1. **ROS 2 commands not found**:
   ```bash
   source /opt/ros/humble/setup.bash
   echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
   ```

2. **Python packages not found**:
   ```bash
   export PYTHONPATH="${PYTHONPATH}:/opt/ros/humble/lib/python3.10/site-packages"
   ```

3. **Gazebo fails to start**:
   ```bash
   # Check graphics drivers
   nvidia-smi  # For NVIDIA GPUs
   glxinfo | grep "OpenGL renderer"  # For graphics acceleration
   ```

## Next Steps

1. Follow the book chapters in order for a comprehensive learning experience
2. Complete each tutorial before moving to the next
3. Refer to the detailed setup chapters for specific hardware configurations
4. Join the book's community forum for additional support

## Hardware Recommendations

### For Full Experience
- **Workstation**: RTX 4080+ GPU, 32GB+ RAM, i7/AMD Ryzen 7+
- **Robot**: Unitree G1 Humanoid Robot (or simulation)
- **Sensors**: Intel RealSense depth camera, LIDAR (optional)

### For Simulation Only
- **Minimum**: 8GB RAM, quad-core CPU, integrated graphics
- **Recommended**: 16GB RAM, hexa-core CPU, discrete GPU

## Getting Help

- Check the book's FAQ section
- Visit the community forum
- Report issues in the book's GitHub repository
- Contact your institution's technical support for hardware issues

## Repository Structure

The book's code examples are organized as follows:

```
~/ros2_workspace/src/book_examples/
├── ros2_basics/           # ROS 2 fundamentals
├── simulation_examples/   # Gazebo/Unity examples
├── isaac_examples/       # Isaac Sim examples
├── vla_examples/         # Voice-language-action examples
├── capstone_project/     # Complete capstone implementation
└── utils/               # Helper scripts and tools
```

## Updating Your Environment

To keep your environment up-to-date with the book's examples:

```bash
# Update ROS 2 packages
sudo apt update && sudo apt upgrade

# Update book examples
cd ~/ros2_workspace/src/physical-ai-book-examples
git pull origin main

# Rebuild workspace
cd ~/ros2_workspace
colcon build
source install/setup.bash
```

Your environment is now ready to follow along with the Physical AI & Humanoid Robotics book!