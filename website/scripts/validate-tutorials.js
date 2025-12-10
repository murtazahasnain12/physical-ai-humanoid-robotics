#!/usr/bin/env node

/**
 * Tutorial validation framework for Physical AI & Humanoid Robotics book
 * Validates that tutorials follow the correct format and have required elements
 */

const fs = require('fs');
const path = require('path');

// Configuration
const DOCS_DIR = './docs';

/**
 * Validates tutorial format and structure
 */
function validateTutorials() {
  console.log('🧪 Validating tutorials...');

  const files = getAllMarkdownFiles(DOCS_DIR);
  let tutorialCount = 0;
  let validTutorials = 0;

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');

    // Look for tutorial steps defined with <TutorialStep> tags
    if (content.includes('<TutorialStep>')) {
      tutorialCount++;
      const isValid = validateTutorialFile(file, content);
      if (isValid) {
        validTutorials++;
      }
    }
  }

  if (tutorialCount > 0) {
    console.log(`✅ Validated ${validTutorials}/${tutorialCount} tutorial files`);
    return validTutorials === tutorialCount;
  } else {
    console.log('ℹ️ No tutorials found to validate');
    return true; // Consider no tutorials as valid
  }
}

/**
 * Validates a single tutorial file
 */
function validateTutorialFile(filePath, content) {
  let isValid = true;
  const errors = [];

  // Check for required tutorial structure
  if (!content.includes('<TutorialStep>')) {
    errors.push('Missing <TutorialStep> tag');
  }

  // Check for required elements within tutorial steps
  const stepMatches = content.match(/<TutorialStep>([\s\S]*?)<\/TutorialStep>/g);
  if (stepMatches) {
    for (const step of stepMatches) {
      if (!step.includes('**Goal**:')) {
        errors.push('Tutorial step missing "Goal" section');
      }
      if (!step.includes('**Instructions**:')) {
        errors.push('Tutorial step missing "Instructions" section');
      }
      if (!step.includes('**Expected Result**:')) {
        errors.push('Tutorial step missing "Expected Result" section');
      }
    }
  }

  // Check for step-by-step format
  if (!content.includes('#### Step')) {
    errors.push('Tutorials should follow step-by-step format with "#### Step" headers');
  }

  if (errors.length > 0) {
    console.error(`❌ Tutorial validation failed for ${filePath}:`);
    errors.forEach(error => console.error(`  - ${error}`));
    isValid = false;
  }

  return isValid;
}

/**
 * Gets all markdown files in a directory recursively
 */
function getAllMarkdownFiles(dir) {
  const files = [];

  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      files.push(...getAllMarkdownFiles(fullPath));
    } else if (item.endsWith('.md') || item.endsWith('.mdx')) {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Main validation function
 */
function main() {
  console.log('🚀 Starting tutorial validation...\n');

  const results = {
    tutorials: validateTutorials(),
  };

  console.log('\n📊 Tutorial Validation Summary:');
  console.log(`  Tutorials: ${results.tutorials ? '✅ PASS' : '❌ FAIL'}`);

  if (results.tutorials) {
    console.log('\n🎉 All tutorials validated successfully!');
    process.exit(0);
  } else {
    console.log('\n💥 Some tutorial validations failed!');
    process.exit(1);
  }
}

// Run validation if this script is executed directly
if (require.main === module) {
  main();
}

module.exports = {
  validateTutorials,
  validateTutorialFile,
  getAllMarkdownFiles
};