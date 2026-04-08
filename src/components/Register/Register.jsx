import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { useState } from 'react';
import { FaEye, FaRegEyeSlash } from "react-icons/fa";
import { Link } from "react-router";
import { auth } from "../../firbase/firbase.init";




const Register = () => {
    const [success,setSuccess] = useState('');
    const [error , setError] = useState('');
    const [showPassword , setShowPassword] = useState(false);


    const handleRegister = (event) => {
        event.preventDefault();

        const email = event.target.email.value;
        const password = event.target.password.value;
        const passwordPattern = /^.{6,}$/;
        const terms = event.target.terms.checked;
        console.log('register Link',email,password,terms);
        
        if(!passwordPattern.test(password)){
            console.log('password did not match');
            setError('Password must be 6 character or longer');
            return;
        }

        setError('');
        setSuccess('');

        if(!terms){
            setError("Please Accept Our Terms and Conditions");
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result.user);
                setSuccess("account Create successfully");
                event.target.reset(); 
                // send verification email
                sendEmailVerification(auth.currentUser)
                .then(()=>{
                    alert('Email Verification Check')
                })
            })
            .catch(error => {
                console.log(error);
                setError(error.message);
            });
    };

    const handleTogglePasswordShow = (event)=>{
        event.preventDefault();
        setShowPassword(!showPassword);
    }


    return (
        <div className="hero bg-base-200 min-h-screen">
            <div>
                <div className="text-center w-full max-w-sm mx-auto">
                    <h1 className="text-5xl font-bold">Regoster now!</h1>
                    <p className="py-6">
                        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                        quasi. In deleniti eaque aut repudiandae et a id nisi.
                    </p>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto">
                    <div className="card-body">
                        <form onSubmit={handleRegister}>
                            <label className="label mt-3 mb-2">Email</label>
                            <input type="email"  name="email" className="input" placeholder="Email" />
                            <label className="label mt-3 mb-2">Password</label>
                            <div className="relative z-1">
                                <input type={ showPassword ? 'text':'password'}name="password" className="input" placeholder="Password" />
                                <button onClick={handleTogglePasswordShow} className="btn btn-xs absolute top-2 right-5">
                                    {
                                        showPassword ? <FaRegEyeSlash />:<FaEye />
                                    }
                                    </button>
                            </div>
                            <div className="py-4">
                                <label className="label">
                                    <input type="checkbox" name="terms" defaultChecked className="checkbox" />
                                    Terms and Conditions
                                </label>
                            </div>
                            <div className="flex justify-between gap-4 flex-wrap text-center">
                                <p>
                                    <span className="mr-2">Already Have a Account</span>
                                    <Link className="link link-hover" to="/login">Login</Link>
                                </p>
                            </div>
                            <button className="btn btn-neutral mt-4 mx-auto block">Register Now</button>
                            <div className="pt-4 text-center">
                                {
                                error && <p className='text-red-500'>{error}</p>
                                }
                                { 
                                success && <p className="text-green-600">{success}</p>
                                }
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;