import React from 'react';

const SimpleForm = () => {

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(e.target.name.value);
        console.log(e.target.email.value);
        
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name'  placeholder='Your Name' />
                <br />
                <input type="text" name='email' placeholder='Your Email' />
                <br />
                <input type="Submit" value="submit"/>
            </form>
        </div>
    );
};

export default SimpleForm;