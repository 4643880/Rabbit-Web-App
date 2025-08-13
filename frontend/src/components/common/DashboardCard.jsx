import React from 'react';
import { Link } from 'react-router';

const DashboardCard = ({ title, subtitle, getLinkName, getSlug }) => {
  return (
    <div className='p-4 shadow-md rounded-lg'>
      <h2 className='text-xl font-semibold'>{title}</h2>
      <p className='text-2xl'>{subtitle}</p>
      {getLinkName && getSlug && (
        <Link to={getSlug} className='text-blue-500 hover:underline'>
          {getLinkName}
        </Link>
      )}
    </div>
  );
};

export default DashboardCard;
