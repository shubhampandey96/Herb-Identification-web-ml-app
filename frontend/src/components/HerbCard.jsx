import React from 'react';

const HerbCard = ({ herb }) => {
  return React.createElement(
    'div',
    { className: 'border p-4 rounded shadow bg-gray-800 text-white' },
    React.createElement('h3', { className: 'font-bold text-lg mb-2' }, herb.scientificName),
    React.createElement('p', null, React.createElement('strong', null, 'Local Names: '), herb.localNames.join(', ')),
    React.createElement('p', null, React.createElement('strong', null, 'Benefits: '), herb.benefits.join(', ')),
    React.createElement('p', null, React.createElement('strong', null, 'Usage: '), herb.usage),
    React.createElement('p', null, React.createElement('strong', null, 'Precautions: '), herb.precautions)
  );
};

export default HerbCard;
