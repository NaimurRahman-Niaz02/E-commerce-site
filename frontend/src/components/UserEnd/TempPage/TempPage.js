import React, { useContext } from 'react';
import { AuthContext } from '../../../App';

const TempPage = () => {
    useContext(AuthContext);

    return (
        <div>
            <h1>this is temporary page.</h1>
        </div>
    );
};

export default TempPage;