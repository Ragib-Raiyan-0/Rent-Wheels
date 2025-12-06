import React from 'react';
import { BounceLoader } from 'react-spinners';

const Spinner = () => (
    <div className="flex justify-center items-center h-screen">
        <BounceLoader color="#3B82F6" size={60} />
    </div>
);

export default Spinner;