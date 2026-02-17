import React, { useState } from 'react';

const Registration = () => {

    const btnSubmitClick = () => {
        alert("Submit button is clicked")
    }

    const btnResetClick = () => {
        alert("Reset button is clicked")
    }

    const validateUsername = (value) => {
        if (value.length <= 8) {
            setStatus(false)
        }
        else {
            setStatus(true)
        }
    }

    const validatePasswords = (pass, confirm) => {
        if (pass && confirm && pass === confirm) {
            setStatus(true)
        }
        else {
            setStatus(false)
        }
    }

    const [status, setStatus] = useState(false)
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    return (
        <div>
            <table border="2">
                <tbody>
                    <tr>
                        <td>
                            <h5>Registration</h5>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type='text' width="15px" placeholder='Enter the username'
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setUsername(value);
                                    validateUsername(value);
                                }}
                            ></input>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type='password' width="15px" placeholder='Enter your password'
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setPassword(value);
                                    validatePasswords(value, confirmPassword);
                                }}
                            ></input>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type='password' width="15px" placeholder='confirm your password'
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setConfirmPassword(value);
                                    validatePasswords(password, value);
                                }}
                            ></input>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type='email' width="15px" placeholder='Enter the email id'></input>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <h4>{username} ::: {status}</h4>
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <button disabled={!status} onClick={btnSubmitClick}>Register</button> &nbsp;
                            <button onClick={btnResetClick}>cancel</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default Registration