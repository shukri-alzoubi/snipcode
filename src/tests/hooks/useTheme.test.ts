import { afterEach, describe, expect, it } from "vitest";
import useTheme from "../../hooks/useTheme";
import { renderHook } from "@testing-library/react";
import { act } from "react";

describe('useTheme', ()=>{

    // --- REMOVE THEME CLASS FROM HTML TAG ---
    afterEach(()=>{
        document.documentElement.classList.remove('dark');
    })

    // --- CHECK DEFAULT THEME ---
    it('uses light theme by default', ()=>{
        const {result} = renderHook(() => useTheme());
        expect(result.current.theme).toBe('light');
    })

    // --- CHECK CURRENT THEME ---
    it('resores the stored theme', ()=>{
        localStorage.setItem('theme', JSON.stringify('dark'));
        const {result} = renderHook(() => useTheme());
        expect(result.current.theme).toBe('dark');
        expect(document.documentElement.classList.contains('dark')).toBe(true);
    })
    
    // --- CHECK THEME TOGGLE (LIGHT -> DARK) ---
    it('toggles from light to dark', ()=>{
        const {result} = renderHook(() => useTheme());
        act(()=>{ result.current.toggleTheme()});
        expect(result.current.theme).toBe('dark');
        expect(document.documentElement.classList.contains('dark')).toBe(true);
    })
    
    // --- CHECK THEME TOGGLE (DARK -> LIGHT) ---
    it('toggles from dark to light', ()=>{
        localStorage.setItem('theme', JSON.stringify('dark'));
        const {result} = renderHook(() => useTheme());
        act(()=>{ result.current.toggleTheme()});
        expect(result.current.theme).toBe('light');
        expect(document.documentElement.classList.contains('dark')).toBe(false);
    })
    
    // --- CHECK THEME PERSISTENT ---
    it('persists the selected theme', ()=>{
        const {result} = renderHook(() => useTheme());
        act(()=>{ result.current.toggleTheme()});
        expect(localStorage.getItem('theme')).toBe(JSON.stringify('dark'));
    })
    

})