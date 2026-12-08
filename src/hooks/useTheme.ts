import { useEffect } from "react";
import useLocalStorage from "./useLocalStorage";

type Theme = 'light' | 'dark';

function useTheme() {

    const [theme, setTheme] = useLocalStorage<Theme>('theme', 'light')

    function toggleTheme() {
        setTheme((prev) => prev === 'light' ? 'dark' : 'light');
    }

    useEffect(() => {
        document.documentElement.classList.toggle(
            'dark',
            theme === 'dark'
        )
    }, [theme])

    return { theme, setTheme, toggleTheme };
}

export default useTheme;