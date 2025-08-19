import React , {useState , useEffect}from 'react'
import styles from './signup.module.css'
import Errors from './Errors'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { notify } from "./toast"
import { Link } from 'react-router-dom';

function Signup() {
    
    const [data , setData] = useState({
        name: "",
        email: "",
        password: "",
        confirmpass: "",
        terms: false
    })

    const [errors , setErrors] = useState({})
    
    const [touched , setTouched] = useState({
        name: false,
        email: false,
        password: false,
        confirmpass: false,
        terms: false
    })

    useEffect(() => {
        setErrors(Errors(data , "Signup"))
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
                        name: true,
                        email: true,
                        password: true,
                        confirmpass: true,
                        terms: true
                    })
                }
    }
    const focusHandler = event => {
        setTouched({...touched , [event.target.name]: true})
    }
    return (
        <form className={styles.container} onSubmit={alert}>
            <h1>signup</h1>
            
            <label>name</label>    
            <input type="text" name="name" value={data.name} onChange={changeHandler} onFocus={focusHandler}></input>
            <div className={styles.spans}>
                {errors.name && touched.name && <span>{errors.name}</span>}
            </div>
        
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
            
                <label>confirm password</label>    
                <input type="password" name="confirmpass" value={data.confirmpass} onChange={changeHandler} onFocus={focusHandler}></input>
                <div className={styles.spans}>
                    {errors.confirmpass && touched.confirmpass && <span>{errors.confirmpass}</span>}
                </div>
            
            <div className={styles.containercheck}>
                <label>i accept all terms & conditions</label>    
                <input type="checkbox" name="terms" value={data.checkbox} onChange={changeHandler} onFocus={focusHandler}></input>
            </div>
                <div className={styles.spans}>
                    {touched.terms && errors.terms && <span>{errors.terms}</span>}
                </div>   
            <button>sign up</button>  
            <div className={styles.login}>
                <span>if you don't have a account: <Link to="/Login">Log in</Link></span>
            </div>
            <ToastContainer />
        </form>
    )
}

export default Signup;