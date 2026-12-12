import { useEffect, useRef, useState } from "react";
type ClipboardStatus = 'idle' | 'copied' | 'error';

function useClipboard() {
    const [status, setStatus] = useState<ClipboardStatus>('idle');

    const timeoutRef = useRef<number | null>(null);

    useEffect(()=>{
        return () => {
            if(timeoutRef.current !== null){
                window.clearTimeout(timeoutRef.current);
            }
        }
    }, [])

    async function copy(text: string){
        if(timeoutRef.current !== null){
            window.clearTimeout(timeoutRef.current);
        }

        try {
            await navigator.clipboard.writeText(text);

            setStatus('copied');
        } catch (error) {
            console.log(error)
            setStatus('error');
        }

        timeoutRef.current = window.setTimeout(()=>{
            setStatus('idle');
            timeoutRef.current = null;
        }, 2000)
    }

    return {status, copy}
}

export default useClipboard;