import React from 'react';
import { Divider, Toolbar } from '@mui/material';
import ExpandableList from './ExpandableList';

const CategoryDrawer = ({ categories }) => {
  return (
    <div>
      <Toolbar />
      <Divider />
      {Object.entries(categories).map(([category, items]) => (
        <React.Fragment key={category}>
          <ExpandableList category={category} items={items} />
          <Divider />
        </React.Fragment>
      ))}
    </div>
  );
};

export default CategoryDrawer;