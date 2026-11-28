import { useCallback, useEffect, useRef, useState } from 'react';
import { getTelegramWebApp, haptic } from './telegram.js';

const STALL_TIMEOUT_MS = 10000;

/**
 * Persistent in-Mini-App HTML5 <audio> player shared across tabs.
 * - Starts playback synchronously inside click handlers so iOS WKWebView allows audio.play().
 * - Tracks play attempts by sequence so stale errors/timeouts never clobber a new track, and
 *   deduplicates combined play()-rejection + <audio> error events into one clean toast.
 * - Detects updated signed streamUrl tokens or prior MediaError so retrying after refresh works.
 */
export function useMusicPlayer(tracks = [], { onToast, onFallbackDm } = {}) {
  const audioRef = useRef(null);
  const tracksRef = useRef(tracks);
  tracksRef.current = tracks;
  const currentIdRef = useRef('');
  const attemptSeqRef = useRef(0);
  const errorReportedSeqRef = useRef(0);
  const hasPlayedThisAttemptRef = useRef(false);
  const stallTimerRef = useRef(null);
  const onToastRef = useRef(onToast);
  onToastRef.current = onToast;
  const onFallbackDmRef = useRef(onFallbackDm);
  onFallbackDmRef.current = onFallbackDm;

  const [currentTrackId, setCurrentTrackId] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | playing | paused | error
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  const clearStallTimer = useCallback(() => {
    if (stallTimerRef.current) {
      clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  }, []);

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    if (typeof Audio === 'undefined') return null;
    const audio = new Audio();
    audio.preload = 'none';
    audio.playsInline = true;
    audio.setAttribute('playsinline', '');
    audio.setAttribute('webkit-playsinline', '');
    audioRef.current = audio;
    return audio;
  }, []);

  const reportAttemptError = useCallback(
    (attemptSeq, message) => {
      if (attemptSeq !== attemptSeqRef.current) return;
      if (errorReportedSeqRef.current === attemptSeq) return;
      errorReportedSeqRef.current = attemptSeq;
      clearStallTimer();
      setStatus('error');
      setErrorMessage(message);
      onToastRef.current?.(message);
    },
    [clearStallTimer]
  );

  // Synchronously starts or resumes playback inside a user gesture
  const startTrackSync = useCallback(
    (track) => {
      if (!track?.id) return;
      const attemptSeq = ++attemptSeqRef.current;
      hasPlayedThisAttemptRef.current = false;

      if (!track.streamUrl) {
        const msg = '当前曲目暂不支持站内试听，点「私聊听」即可收听原音质';
        setCurrentTrackId(track.id);
        currentIdRef.current = track.id;
        reportAttemptError(attemptSeq, msg);
        return;
      }

      const audio = ensureAudio();
      if (!audio) return;

      clearStallTimer();
      setErrorMessage('');

      const prevTrackId = audio.getAttribute('data-track-id') || '';
      const prevStreamUrl = audio.getAttribute('data-stream-url') || '';
      const canResumeExisting =
        currentIdRef.current === track.id &&
        prevTrackId === track.id &&
        prevStreamUrl === track.streamUrl &&
        !audio.error &&
        audio.readyState > 0;

      currentIdRef.current = track.id;
      setCurrentTrackId(track.id);

      if (!canResumeExisting) {
        setCurrentTime(0);
        setDuration(Number(track.duration) || 0);
        audio.setAttribute('data-track-id', track.id);
        audio.setAttribute('data-stream-url', track.streamUrl);
        audio.src = track.streamUrl;
        try {
          audio.load();
        } catch {
          // Ignore load errors in synthetic environments
        }
      }

      setStatus('loading');
      stallTimerRef.current = setTimeout(() => {
        if (attemptSeq !== attemptSeqRef.current) return;
        const el = audioRef.current;
        // readyState < 3 (HAVE_FUTURE_DATA) and playing never fired -> truly stalled
        if (!hasPlayedThisAttemptRef.current && (!el || el.readyState < 3)) {
          try {
            el?.pause?.();
          } catch {
            // Ignore pause errors
          }
          reportAttemptError(attemptSeq, '音频缓冲超时（可能大于 20MB），点「私聊听」收听原音质');
        }
      }, STALL_TIMEOUT_MS);

      try {
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err) => {
            if (attemptSeq !== attemptSeqRef.current) return;
            if (err?.name === 'AbortError') return;
            const isUnsupported = err?.name === 'NotSupportedError';
            reportAttemptError(
              attemptSeq,
              isUnsupported
                ? '此音频格式或大小暂不支持站内试听，点「私聊听」收听原音质'
                : '站内试听加载失败，点「私聊听」可收听原音质'
            );
          });
        }
      } catch {
        reportAttemptError(attemptSeq, '站内试听失败，点「私聊听」可收听原音质');
      }
    },
    [clearStallTimer, ensureAudio, reportAttemptError]
  );

  const pause = useCallback(() => {
    clearStallTimer();
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setStatus((cur) => (cur === 'playing' || cur === 'loading' ? 'paused' : cur));
  }, [clearStallTimer]);

  const toggleTrack = useCallback(
    (track) => {
      const target =
        track || tracksRef.current.find((t) => t.id === currentIdRef.current) || tracksRef.current[0];
      if (!target) return;
      haptic('light');
      if (currentIdRef.current === target.id && (status === 'playing' || status === 'loading')) {
        pause();
        return;
      }
      startTrackSync(target);
    },
    [pause, startTrackSync, status]
  );

  const selectTrack = useCallback(
    (track) => {
      if (!track?.id) return;
      haptic('light');
      if (currentIdRef.current === track.id) {
        if (status === 'playing' || status === 'loading') pause();
        else startTrackSync(track);
        return;
      }
      startTrackSync(track);
    },
    [pause, startTrackSync, status]
  );

  const stepTrack = useCallback(
    (delta) => {
      const list = tracksRef.current;
      if (!Array.isArray(list) || list.length === 0) return;
      haptic('light');
      const idx = list.findIndex((t) => t.id === currentIdRef.current);
      const nextIdx = idx < 0 ? 0 : (idx + delta + list.length) % list.length;
      startTrackSync(list[nextIdx]);
    },
    [startTrackSync]
  );

  const seekToRatio = useCallback(
    (ratio) => {
      const audio = audioRef.current;
      if (!audio) return;
      const total = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : duration;
      if (!total || total <= 0) return;
      const clamped = Math.max(0, Math.min(1, Number(ratio) || 0));
      const nextSec = clamped * total;
      try {
        audio.currentTime = nextSec;
        setCurrentTime(nextSec);
      } catch {
        // Ignore seek before metadata ready
      }
    },
    [duration]
  );

  // Keep current track valid if playlist changes or empties
  useEffect(() => {
    if (!tracks.length) {
      attemptSeqRef.current += 1;
      clearStallTimer();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current.removeAttribute('data-track-id');
        audioRef.current.removeAttribute('data-stream-url');
        try {
          audioRef.current.load();
        } catch {
          // Ignore abort-load errors
        }
      }
      currentIdRef.current = '';
      setCurrentTrackId('');
      setStatus('idle');
      setCurrentTime(0);
      setDuration(0);
      setErrorMessage('');
      return;
    }
    if (!currentIdRef.current || !tracks.some((t) => t.id === currentIdRef.current)) {
      const wasPlaying = audioRef.current && !audioRef.current.paused;
      if (wasPlaying) {
        audioRef.current.pause();
        setStatus('idle');
      }
      currentIdRef.current = tracks[0].id;
      setCurrentTrackId(tracks[0].id);
      setCurrentTime(0);
      setDuration(Number(tracks[0].duration) || 0);
    }
  }, [tracks, clearStallTimer]);

  // Attach native <audio> events & Telegram visibility lifecycle once
  useEffect(() => {
    const audio = ensureAudio();
    if (!audio) return undefined;

    const onPlaying = () => {
      hasPlayedThisAttemptRef.current = true;
      clearStallTimer();
      setErrorMessage('');
      setStatus('playing');
    };
    const onPause = () => {
      clearStallTimer();
      setStatus((cur) => (cur === 'error' || cur === 'idle' ? cur : 'paused'));
    };
    const onWaiting = () => {
      setStatus((cur) => (cur === 'playing' ? 'loading' : cur));
    };
    const onTimeUpdate = () => {
      setCurrentTime(Number.isFinite(audio.currentTime) ? audio.currentTime : 0);
    };
    const onLoadedMeta = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    const onEnded = () => {
      clearStallTimer();
      const list = tracksRef.current;
      if (list.length > 1) {
        const idx = list.findIndex((t) => t.id === currentIdRef.current);
        const nextIdx = idx >= 0 ? (idx + 1) % list.length : 0;
        const nextTrack = list[nextIdx];
        if (nextTrack?.streamUrl) {
          startTrackSync(nextTrack);
          return;
        }
      }
      setStatus('paused');
      setCurrentTime(0);
    };
    const onError = () => {
      if (!audio.getAttribute('src')) return;
      reportAttemptError(
        attemptSeqRef.current,
        '站内无法解码或曲目超过 20MB，点「私聊听」可收听原音质'
      );
    };

    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMeta);
    audio.addEventListener('durationchange', onLoadedMeta);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    const onBackground = () => {
      if (
        typeof document !== 'undefined' &&
        document.visibilityState === 'hidden' &&
        audioRef.current &&
        !audioRef.current.paused
      ) {
        audioRef.current.pause();
      }
    };
    const onTgDeactivated = () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
    };
    const tg = getTelegramWebApp();
    if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onBackground);
    tg?.onEvent?.('deactivated', onTgDeactivated);

    return () => {
      clearStallTimer();
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMeta);
      audio.removeEventListener('durationchange', onLoadedMeta);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onBackground);
      tg?.offEvent?.('deactivated', onTgDeactivated);
    };
  }, [clearStallTimer, ensureAudio, reportAttemptError, startTrackSync]);

  // Clean up audio on unmount
  useEffect(
    () => () => {
      clearStallTimer();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        try {
          audioRef.current.load();
        } catch {
          // Ignore
        }
      }
    },
    [clearStallTimer]
  );

  const currentTrack =
    tracks.find((t) => t.id === currentTrackId) || (tracks.length > 0 ? tracks[0] : null);

  return {
    tracks,
    currentTrack,
    currentTrackId: currentTrack?.id || '',
    status,
    isPlaying: status === 'playing',
    isLoading: status === 'loading',
    currentTime,
    duration: duration || Number(currentTrack?.duration) || 0,
    errorMessage,
    toggleTrack,
    selectTrack,
    pause,
    nextTrack: () => stepTrack(1),
    prevTrack: () => stepTrack(-1),
    seekToRatio,
    triggerFallbackDm: (track) => onFallbackDmRef.current?.(track || currentTrack),
  };
}
