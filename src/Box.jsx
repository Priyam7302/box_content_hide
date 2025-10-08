import React, { useState } from 'react'

function Box({ src, title, para }) {

    const [hide, set] = useState(false)

    function show() {
        if (hide === false) {
            set(true);
        }
        else {
            set(false);
        }
    }

    return (
      
        <div>
            <h1 onClick={show}>{title}</h1>
            
            
            {hide === false && (
                <>
                    <img src={src} alt="" />
                    <p>{para}</p>
                </>
            )}
            
        </div>
      
  
    )
}
export default Box

