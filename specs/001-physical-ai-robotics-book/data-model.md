# Data Model: Physical AI & Humanoid Robotics Book

**Feature**: 001-physical-ai-robotics-book
**Date**: 2025-12-09
**Phase**: Phase 1 of Implementation Plan

## Entity Definitions

### Book Chapter
- **Name**: Unique chapter identifier (e.g., "ros2-basics", "gazebo-simulation")
- **Title**: Display title for the chapter
- **Module**: Associated module (ROS2, Simulation, Isaac, VLA, Capstone, Hardware)
- **Content**: Markdown content with embedded code examples and diagrams
- **Tutorials**: List of executable tutorial exercises
- **Visuals**: List of diagrams, images, and visual aids
- **Learning Objectives**: Specific skills/knowledge students should gain
- **Prerequisites**: Required knowledge from previous chapters
- **Assessment**: Questions or exercises to validate understanding

### Tutorial Exercise
- **Name**: Unique tutorial identifier
- **Description**: Brief overview of what the tutorial teaches
- **Steps**: Sequential instructions with expected outcomes
- **Code Examples**: Executable code snippets with explanations
- **Expected Results**: What students should see after each step
- **Troubleshooting**: Common issues and solutions
- **Duration**: Estimated time to complete
- **Difficulty**: Beginner/Intermediate/Advanced rating

### Code Example
- **Language**: Programming language (Python, C++, Bash, etc.)
- **Purpose**: What the code demonstrates or accomplishes
- **Dependencies**: Required packages, libraries, or frameworks
- **Environment**: Target platform (Ubuntu 22.04, Jetson Orin, etc.)
- **Source**: Raw code content
- **Explanation**: Step-by-step breakdown of the code
- **Output**: Expected results when executed
- **Variants**: Alternative implementations if applicable

### Visual Aid
- **Type**: Diagram, image, screenshot, or illustration
- **Title**: Descriptive title for the visual
- **Description**: Explanation of what the visual represents
- **Alt Text**: Alternative text for accessibility
- **File Path**: Location of the visual asset
- **Associated Content**: Which concepts/chapters the visual supports
- **Source**: Original creation tool or reference

### Capstone Project Component
- **Name**: Component identifier (e.g., "voice-processor", "navigation-planner")
- **Description**: What the component does
- **Interfaces**: Inputs and outputs of the component
- **Dependencies**: Other components or systems it relies on
- **Implementation**: How to build the component
- **Integration Points**: How it connects to other parts of the system

### Hardware Configuration
- **Type**: Workstation, Jetson kit, robot, sensor, etc.
- **Specifications**: Technical details and requirements
- **Setup Instructions**: Step-by-step configuration process
- **Compatibility**: Which platforms and versions are supported
- **Troubleshooting**: Common setup issues and solutions
- **Cost Estimate**: Approximate cost for educational institutions

## Relationship Diagram

```
Book Chapter (1) → (Many) Tutorial Exercise
Book Chapter (1) → (Many) Visual Aid
Tutorial Exercise (1) → (Many) Code Example
Capstone Project Component (1) → (Many) Tutorial Exercise
Hardware Configuration (1) → (Many) Setup Guide
```

## Validation Rules

### Chapter Requirements
- Each chapter must have 1-2 tutorials minimum
- Each major section must have 2+ visual aids
- Content must meet Flesch-Kincaid Grade 8-10 readability
- All code examples must be executable on target environments
- Chapter length should be appropriate for learning objectives

### Tutorial Requirements
- Each tutorial must have clear success criteria
- All steps must be reproducible on target platforms
- Tutorials must include error handling and troubleshooting
- Duration estimates must be realistic
- Dependencies must be clearly documented

### Code Example Requirements
- All examples must execute successfully on Ubuntu 22.04 or Jetson Orin
- Dependencies must be documented and resolvable
- Code must follow best practices for the target platform
- Output expectations must be clearly defined
- Error conditions must be handled appropriately

### Visual Aid Requirements
- All visuals must enhance understanding of concepts
- Alt text must be provided for accessibility
- File formats must be web-friendly
- Visuals must be properly attributed if not original
- Size and resolution must be appropriate for web display

## State Transitions

### Chapter State Model
```
DRAFT → REVIEW → APPROVED → PUBLISHED
   ↓         ↓           ↓         ↓
REVISION ←   |           |         |
   ↑         ↓           ↓         ↓
   └─────────REJECTED ←  └─────────|
```

### Tutorial State Model
```
CONCEPT → IMPLEMENTED → TESTED → VALIDATED
   ↓           ↓          ↓         ↓
REVISION ←    └──────────┘         ↑
   ↑                                ↑
   └────────────────────────────────┘
```

## API Contracts (for potential future extensions)

### Content Management Interface
```
GET /chapters - Retrieve list of book chapters
GET /chapters/{id} - Retrieve specific chapter content
GET /chapters/{id}/tutorials - Retrieve tutorials for a chapter
GET /tutorials/{id} - Retrieve specific tutorial
POST /tutorials/{id}/validate - Validate tutorial execution
```

### Validation Interface
```
POST /validate/build - Validate Docusaurus build
POST /validate/tutorial - Validate tutorial execution
POST /validate/links - Validate all internal links
POST /validate/readability - Check readability metrics
```

## Schema Examples

### Chapter Schema
```json
{
  "name": "ros2-basics",
  "title": "ROS 2 Fundamentals",
  "module": "ROS2",
  "content": "Markdown content...",
  "tutorials": ["node-creation", "topic-communication"],
  "visuals": ["ros2-architecture.png", "node-topic-diagram.svg"],
  "learningObjectives": ["Understand ROS 2 architecture", "Create basic nodes"],
  "prerequisites": [],
  "assessment": ["quiz-ros2", "exercise-publisher"]
}
```

### Tutorial Schema
```json
{
  "name": "node-creation",
  "description": "Learn to create a basic ROS 2 node",
  "steps": [
    {
      "title": "Create package",
      "instructions": "ros2 pkg create...",
      "expectedResult": "Package created successfully"
    }
  ],
  "codeExamples": ["publisher-node.py", "subscriber-node.py"],
  "duration": 45,
  "difficulty": "Beginner"
}
```