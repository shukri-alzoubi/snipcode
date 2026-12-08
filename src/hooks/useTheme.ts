import { useEffect, useState } from "react";

type Theme = 'light' | 'dark';

function useTheme() {

    const [theme, setTheme] = useState<Theme>(()=>{
        return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
    });
    
    function toggleTheme(){
        setTheme((prev) => prev === 'light' ? 'dark' : 'light');
    }

    useEffect(()=>{
        document.documentElement.classList.toggle('dark', theme === 'dark');

        localStorage.setItem('theme', theme);
    }, [theme])

    return {theme, setTheme, toggleTheme};
}

export default useTheme;