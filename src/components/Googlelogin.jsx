import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import axios from 'axios';

function GoogleeLogin({ setUser }) {
    const handleSuccess = async (credentialResponse) => {
        const decoded = jwtDecode(credentialResponse.credential);
        const newUser = { name: decoded.name, email: decoded.email }; // ✅ Create user object

        try {
            const res = await axios.post("http://localhost:5000/auth/google", newUser);

            if (res.data.user) {
                localStorage.setItem("user", JSON.stringify(res.data.user)); // ✅ Store in localStorage
                setUser(res.data.user); // ✅ Update Navbar immediately
            } else {
                localStorage.setItem("user", JSON.stringify(newUser)); // ✅ Store user if not found in DB
                setUser(newUser);
            }
        } catch (error) {
            console.error("Google login error:", error);
        }
    };

    return <GoogleLogin onSuccess={handleSuccess} onError={() => console.log('Login Failed')} />;
}


export default GoogleeLogin;
