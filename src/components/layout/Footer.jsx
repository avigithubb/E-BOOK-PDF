import React from 'react';
import { Link } from 'react-router-dom';
import { Footer as SharedFooter } from '../../_shared/AppLayout';

const Footer = () => {
  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
      <SharedFooter />
    </div>
  );
};

export default Footer;