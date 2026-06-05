import React from 'react';
import headerNerurology from '../../assets/Images/headerNeurology.svg';
import brain from '../../assets/Icons/brain.svg';
import DepartmentPage from '../DepartmentPage/DepartmentPage';

const PARAGRAPHS = [
  'The Neurology Department in the hospital is responsible for diagnosing and',
  'treating disorders of the nervous system, including the brain, spinal cord, and',
  'peripheral nerves. This department plays a critical role in managing urgent',
  'and complex cases such as stroke, epilepsy, multiple sclerosis, nerve injuries,',
  'and neuromuscular diseases.',
];

export default function Neurology() {
  return (
    <DepartmentPage
      title="Neurology"
      description="Brain and nervous-system care."
      heroImage={headerNerurology}
      icon={brain}
      specialization="Neurologist"
      paragraphs={PARAGRAPHS}
    />
  );
}
