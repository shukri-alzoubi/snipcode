import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import useLocalStorage from "../../hooks/useLocalStorage";
import { act } from "react";

describe('useLocaltorage', () => {

    // --- CHECK INITIAL VALUE ---
    it('returns the initial value when storage is empty', () => {
        const { result } = renderHook(() => useLocalStorage('theme', 'light'));
        expect(result.current[0]).toBe('light');
    });


    // --- CHECK STORED VALUE ---
    it('returns an existing stored value', () => {
        localStorage.setItem('theme', JSON.stringify('dark'));
        const { result } = renderHook(() => useLocalStorage('theme', 'light'));
        expect(result.current[0]).toBe('dark')
    });


    // --- CHECK STORAGE PERSISTENT ---
    it('updates state and presists new value', () => {
        const { result } = renderHook(() => useLocalStorage('theme', 'light'));
        act(() => { result.current[1]('dark') });
        expect(result.current[0]).toBe('dark');
        expect(localStorage.getItem('theme')).toBe(JSON.stringify('dark'))
    })

    
    // --- CHECK INVALID DATA ---
    it('returns the initial value when stored JSON is invalid', () => {
        localStorage.setItem('theme', 'invalid-json');
        const { result } = renderHook(() => useLocalStorage('theme', 'light'));
        expect(result.current[0]).toBe('light')
    })
})