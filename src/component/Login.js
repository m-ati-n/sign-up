import React , {useState , useEffect}from 'react'
import styles from './signup.module.css'
import Errors from './Errors'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { notify } from "./toast"
import { Link } from 'react-router-dom';

function Login() {
    
    const [data , setData] = useState({
        email: "",
        password: "",
    })

    const [errors , setErrors] = useState({})
    
    const [touched , setTouched] = useState({
        email: false,
        password: false,
    })

    useEffect(() => {
        setErrors(Errors(data , "Login"))
    },[data])
    
    const changeHandler = event => {
        if(event.target.name === "terms"){
            setData({...data , [event.target.name]: event.target.checked})
        } else{
            setData({...data , [event.target.name]: event.target.value})
        }
        console.log(data)
    }
    const alert = event =>{
        event.preventDefault();
        if (!Object.keys(errors).length) {
                    notify("You signed up successfully", "success")
                } else {
                    notify("Invalid data!", "error")
                    setTouched({
                        email: true,
                        password: true
                    })
                }
    }
    const focusHandler = event => {
        setTouched({...touched , [event.target.name]: true})
    }
    return (
        <form className={styles.container} onSubmit={alert}>
            <h1>Login</h1>
            
                <label>email</label>    
                <input type="text" name="email" value={data.eamail} onChange={changeHandler} onFocus={focusHandler}></input>
                <div className={styles.spans}>
                    {errors.email && touched.email && <span>{errors.email}</span>}
                </div>
            
            
                <label>password</label>    
                <input type="password" name="password" value={data.password} onChange={changeHandler} onFocus={focusHandler}></input>
                <div className={styles.spans}>
                    {errors.password && touched.password && <span>{errors.password}</span>}
                </div>

            <button>Log in</button>  
            <div className={styles.login}>
                <span>if you have a account: <Link to="/Signup">Sign up</Link></span>
            </div>
            <ToastContainer />
        </form>
    )
}

export default Login;