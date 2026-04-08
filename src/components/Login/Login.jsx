import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { sendPasswordResetEmail } from "firebase/auth/web-extension";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { auth } from "../../firbase/firbase.init";

const Login = () => {
    const [success,setSuccess] = useState('');
    const [error , setError] = useState('');
    const emailRef = useRef(null);
    const handleLogin= e =>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log('login Link',email,password);
        setError('');
        const auth = getAuth();
        signInWithEmailAndPassword(auth,email,password)
        .then(result =>{
            console.log(result.user);
            if(!result.user.emailVerified){
                alert("Please Verify Your Email Address");
                return;
            }
            setSuccess('login Successfully');
        })
        .catch(error => {
            console.log(error.message); 
            setError(error.message)
        })
    }

    const handleForgetPassword =()=>{
        const email = emailRef.current.value;
        console.log(email);
        sendPasswordResetEmail(auth,email);
    }


    return (
        <div className="hero bg-base-200 min-h-screen">
            <div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleLogin}>
                            <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" name="email" className="input" placeholder="Email" ref={emailRef} />
                            <label className="label">Password</label>
                            <input type="password" name="password" className="input" placeholder="Password" />
                            <button className="btn btn-neutral mt-4">Login</button>
                            <div className="flex justify-between gap-4 flex-wrap py-5">
                                <button className="cursor" type="button" onClick={handleForgetPassword}><a className="link link-hover">Forgot password?</a></button>
                                <button>
                                    <span className="mr-2">You have No Account</span>
                                    <Link className="link link-hover cursor" to="/register">Register</Link>
                                </button>
                            </div>
                            <div className="pt-4 text-center">
                                {
                                error && <p className='text-red-500'>{error}</p>
                                }
                                { 
                                success && <p className="text-green-600">{success}</p>
                                }
                            </div>
                            </fieldset>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;