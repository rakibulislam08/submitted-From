import React, {useState } from 'react';

const ControlField = () => {

    const [password , setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('submitted');
   
    }
    const handleOnChange = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);
        if(password.length < 8){
           setError('Password must be at least 8 characters')
        }else{
            setError('')
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="email" name="email" placeholder='Your Email' required />
                <br />
                <input type="password" name='password' placeholder='password' onChange={handleOnChange} defaultValue={password} required />
                <br />
                <input type="Submit" value="submit" />
            </form>
            <p style={{color : "red"}}><small>{error}</small></p>
        </div>
    );
};

export default ControlField;