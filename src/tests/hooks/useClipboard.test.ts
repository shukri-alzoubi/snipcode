import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import useClipboard from "../../hooks/useClipboard";
import { act } from "react";

describe('useClipboard', () => {

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.useRealTimers();
    })

    // --- CHECK DEFAULT STATUS ---
    it('has an idle status by default', () => {
        const { result } = renderHook(() => useClipboard());
        expect(result.current.status).toBe('idle');
    })

    // --- CHECK COPY TEXT ---
    it('copies text successfully', async () => {
        const writeText = vi.fn().mockResolvedValue(undefined);
        vi.stubGlobal('navigator', { clipboard: { writeText } });
        const { result } = renderHook(() => useClipboard());

        // Check status and clipboard
        await act(async () => {await result.current.copy('const name = "SnipCode"');});
        expect(writeText).toHaveBeenCalledWith('const name = "SnipCode"')
        expect(result.current.status).toBe('copied');
    })

    // --- CHECK COPY ERROR ---
    it('handles clipboard failure', async () => {
        const writeText = vi.fn().mockRejectedValue(new Error('Clipboard access denied'));
        vi.stubGlobal('navigator', { clipboard: { writeText } });
        const { result } = renderHook(() => useClipboard());

        // Check Error
        await act(async () => {await result.current.copy('test code');});
        expect(result.current.status).toBe('error');
    })

    // --- CHECK STATUS RESET ---
    it('resets status after two seconds', async () => {
        vi.useFakeTimers();

        const writeText = vi.fn().mockResolvedValue(undefined);
        vi.stubGlobal('navigator', { clipboard: { writeText } });
        const { result } = renderHook(() => useClipboard());

        // Check status change
        await act(async () => { await result.current.copy('test code'); });
        expect(result.current.status).toBe('copied');

        // Before 2 seconds
        act(() => { vi.advanceTimersByTime(1999) });
        expect(result.current.status).toBe('copied');

        // After 2 seconds
        act(() => { vi.advanceTimersByTime(1) });
        expect(result.current.status).toBe('idle')
    })

    // --- CHECK MULTIPLE COPYING ---
    it('restarts the timer when copying again', async () => {
        vi.useFakeTimers();

        const writeText = vi.fn().mockResolvedValue(undefined);
        vi.stubGlobal('navigator', { clipboard: { writeText } });
        const { result } = renderHook(() => useClipboard());

        // Copy 1st time
        await act(async () => { await result.current.copy('first code');});
        act(() => { vi.advanceTimersByTime(1000);});
        
        // Copy 2nd time
        await act(async () => {await result.current.copy('second code');});
        act(() => {vi.advanceTimersByTime(1000);});
        expect(result.current.status).toBe('copied');

        // Check status
        act(()=>{vi.advanceTimersByTime(1000);});
        expect(result.current.status).toBe('idle');
        expect(writeText).toHaveBeenCalledTimes(2);
    })
    
})