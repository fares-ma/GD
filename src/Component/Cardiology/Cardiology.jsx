import React from 'react';
import headercardiology from '../../assets/Images/headercardology.svg';
import cardheart from '../../assets/Icons/cardheart.svg';
import DepartmentPage from '../DepartmentPage/DepartmentPage';

const PARAGRAPHS = [
  'The Cardiology Department is specialized in diagnosing, treating, and',
  'preventing diseases of the heart and blood vessels. It plays a vital role in',
  'managing cardiovascular conditions such as heart attacks, heart failure,',
  'arrhythmias, hypertension, and congenital heart defects.',
];

export default function Cardiology() {
  return (
    <DepartmentPage
      title="Cardiology"
      description="Heart and cardiovascular care."
      heroImage={headercardiology}
      icon={cardheart}
      specialization="Cardiologist"
      paragraphs={PARAGRAPHS}
    />
  );
}
