import React, { useContext } from 'react';
import { AuthContext } from '../../../App';

const TempPage = () => {
    const {authData} = useContext(AuthContext);
    return (
        <div>
            this is temporary page.
            <h1>{authData.email}</h1>
            <h1>{authData.name}</h1>
            <h1>{authData.imgUrl}</h1>
            
            {/* Option A: Only render the image if imgUrl exists */}
            {authData.imgUrl && (
                <img src={authData.imgUrl} alt="User profile" referrerPolicy="no-referrer"/>
            )}

            {/* Option B: Use a generic placeholder image if imgUrl is empty */}
            {/* 
            <img 
                src={authData.imgUrl || 'https://via.placeholder.com/150'} 
                alt="User profile" 
            /> 
            */}
        </div>
    );
};

export default TempPage;