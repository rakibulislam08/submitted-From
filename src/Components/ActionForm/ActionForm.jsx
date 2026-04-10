import React from 'react';

const ActionForm = () => {
    const handleAction = (formData)=>{
        console.log(formData.get("name"));
        console.log(formData.get("email"));
        


    }
    return (
        <div>
                <form action={handleAction} >
                    <input type="text" name='name' placeholder='Your Name' />
                    <br />
                    <input type="text" name='email' placeholder='Email' />
                    <br />
                    <input type="Submit"  value="submit"/>
                </form>
        </div>
    );
};

export default ActionForm;