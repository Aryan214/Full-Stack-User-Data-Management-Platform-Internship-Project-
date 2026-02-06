export const isAuthenticated = () =>{
    if (localStorage.getItem("auth") === 1)
    {
        return true;
    }
    else
    {
        return false;
    }
}