
function Errors(data , type) {
    const error = {}
    if(type === "Signup"){
        if(data.name === ""){
        error.name = "name is required"
    }else{
        delete error.name
    }

    if(data.confirmpass === ""){
        error.confirmpass = "cofirm password is required"
    }else if(data.password !== data.confirmpass){
        error.confirmpass = "cofirm password is invalid"
    }else{
        delete error.confirmpass
    }

    if(data.terms === false){
        error.terms = "first accept our terms"
    }else{
        delete error.terms
    }
}
    if(data.email === ""){
        error.email = "email is required"
    }else if(!/\S+@\S+\.\S+/.test(data.email)){
        error.email = "email is invalid"
    }else{
        delete error.email
    }
    
    if(data.password === ""){
        error.password = "password is required"
    }else if(data.password.length < 6){
        error.password = "password is short"
    }else{
        delete error.password
    }

    return error;
}

export default Errors
