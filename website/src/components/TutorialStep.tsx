import React from 'react';
import clsx from 'clsx';
import styles from './TutorialStep.module.css';

interface TutorialStepProps {
  children?: React.ReactNode;
  className?: string;
}

const TutorialStep: React.FC<TutorialStepProps> = ({ children, className }) => {
  return (
    <div className={clsx('tutorial-step', styles.tutorialStep, className)}>
      {children}
    </div>
  );
};

export default TutorialStep;