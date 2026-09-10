import { useState,useEffect } from "react";

function GitHub(){
    const[name , setName] = useState('')
    const[user , setUser] = useState(null)
    async function getData(){
        try{
            const response = await fetch(`https://api.github.com/users/${name}`)
        if(!response.ok){
            throw new Error("Request Failed")
        }

        const data = await response.json()

        console.log(data)
        setUser(data)
        }catch(error){
            console.log(error)
        }
    }
    
    // when ever the input was written
    function handleChange(event){
        setName(event.target.value)
    }

    // when ever the button was clicked
    function handleSubmit(event){
        event.preventDefault()
        if(name.trim() == ""){
            console.log("username cannot be empty")
        }
        //call the api when the submit button was clicked
        getData()

        
        
    }
    

    return(
        <>
        <h1>Enter the username :</h1>
        <input type="text" value ={name} placeholder="Enter the username" onChange={handleChange} />
        <button onClick={handleSubmit}>Submit</button>
        <div>
            <h1>{name}</h1>
            <h3>Followers : {user?.followers}</h3>
            <h3>Followers : {user?.following}</h3>
            <img src={user?.avatar_url} alt="profile pic" />
        </div>
        </>
    )
}
export default GitHub