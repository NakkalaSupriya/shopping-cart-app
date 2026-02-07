import axios from "axios";
export default function Login(){
  const login = async () => {
    try{
      const res = await axios.post("http://localhost:5000/users/login",
        {username:u.value,password:p.value});
      localStorage.token = res.data.token;
      alert("Login success");
    }catch(e){
      alert(e.response?.status===403
        ?"You are already logged in on another device"
        :"Invalid username/password");
    }
  };
  return (<>
    <input id="u" placeholder="username"/>
    <input id="p" placeholder="password"/>
    <button onClick={login}>Login</button>
  </>);
}