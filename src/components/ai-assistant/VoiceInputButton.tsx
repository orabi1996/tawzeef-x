import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Mic, Square, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface VoiceInputButtonProps {
  onTranscript: (text: string) => void;
  language?: "ara" | "eng";
  disabled?: boolean;
  autoStop?: boolean;
  onRecordingStart?: () => void;
  autoStartRequest?: number;
  cancelRequest?: number;
  onSessionPaused?: () => void;
}

const SILENCE_MS = 1500;
const MAX_RECORDING_MS = 45000;
const NO_SPEECH_MS = 10000;
const RMS_THRESHOLD = 0.018;

export default function VoiceInputButton({
  onTranscript, language = "ara", disabled, autoStop = false, onRecordingStart,
  autoStartRequest = 0, cancelRequest = 0, onSessionPaused,
}: VoiceInputButtonProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const alive = useRef(true);
  const busy = useRef(false);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const context = useRef<AudioContext | null>(null);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);
  const limit = useRef<ReturnType<typeof setTimeout> | null>(null);
  const discard = useRef(false);
  const generation = useRef(0);
  const consumedStart = useRef(0);
  const consumedCancel = useRef(cancelRequest);
  const latest = useRef({ onTranscript, language, onRecordingStart, onSessionPaused });
  latest.current = { onTranscript, language, onRecordingStart, onSessionPaused };

  const release = () => {
    if (interval.current !== null) clearInterval(interval.current);
    if (limit.current !== null) clearTimeout(limit.current);
    interval.current = null;
    limit.current = null;
    stream.current?.getTracks().forEach(t => t.stop());
    stream.current = null;
    if (context.current) void context.current.close().catch(() => {});
    context.current = null;
  };

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      generation.current += 1;
      discard.current = true;
      const current = recorder.current;
      if (current && current.state !== "inactive") {
        current.onstop = null;
        current.stop();
      }
      recorder.current = null;
      release();
    };
  }, []);

  const stopRecording = (skip = false) => {
    if (!recorder.current || recorder.current.state === "inactive") return;
    discard.current = skip;
    recorder.current.stop();
    release();
    if (alive.current) setIsRecording(false);
  };

  const transcribe = async (blob: Blob, recordingLanguage: "ara" | "eng", ticket: number) => {
    if (!alive.current) return;
    setIsTranscribing(true);
    try {
      const formData = new FormData();
      const extension = blob.type.includes("mp4") ? "mp4" : blob.type.includes("ogg") ? "ogg" : "webm";
      formData.append("audio", blob, `recording.${extension}`);
      formData.append("language", recordingLanguage);
      const { data, error } = await supabase.functions.invoke("elevenlabs-transcribe", { body: formData });
      if (error) throw error;
      if (!alive.current || generation.current !== ticket) return;
      const text = typeof data?.text === "string" ? data.text.trim() : "";
      if (text) {
        latest.current.onTranscript(text);
        toast({ title: "تم تحويل الصوت إلى نص", description: "راجع النص ثم اضغط إرسال." });
      } else {
        latest.current.onSessionPaused?.();
        toast({ title: "لم يتم اكتشاف كلام", variant: "destructive" });
      }
    } catch (e) {
      if (alive.current && generation.current === ticket) {
        latest.current.onSessionPaused?.();
        toast({ title: "فشل تحويل الصوت", description: e instanceof Error ? e.message : "حاول مرة أخرى", variant: "destructive" });
      }
    } finally {
      if (generation.current === ticket) {
        busy.current = false;
        if (alive.current) setIsTranscribing(false);
      }
    }
  };

  const startRecording = async () => {
    if (busy.current || disabled) return;
    busy.current = true;
    const ticket = ++generation.current;
    discard.current = false;
    setIsStarting(true);
    const recordingLanguage = latest.current.language;
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        throw new Error("المتصفح لا يدعم تسجيل الصوت.");
      }
      latest.current.onRecordingStart?.();
      const media = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (!alive.current || generation.current !== ticket) { media.getTracks().forEach(t => t.stop()); return; }
      stream.current = media;
      const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"]
        .find(type => MediaRecorder.isTypeSupported(type));
      const current = new MediaRecorder(media, mime ? { mimeType: mime } : undefined);
      recorder.current = current;
      const chunks: Blob[] = [];
      current.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      current.onstop = () => {
        if (generation.current !== ticket) return;
        release();
        recorder.current = null;
        if (!alive.current) { busy.current = false; return; }
        setIsRecording(false);
        if (discard.current || !chunks.length) { busy.current = false; return; }
        void transcribe(new Blob(chunks, { type: current.mimeType || chunks[0].type || "audio/webm" }), recordingLanguage, ticket);
      };
      current.onerror = () => {
        if (generation.current !== ticket) return;
        discard.current = true;
        current.onstop = null;
        if (current.state !== "inactive") current.stop();
        release();
        recorder.current = null;
        busy.current = false;
        if (alive.current) {
          setIsRecording(false);
          latest.current.onSessionPaused?.();
          toast({ title: "تعذر تسجيل الصوت", variant: "destructive" });
        }
      };
      current.start(250);
      setIsRecording(true);

      // Local amplitude detection only. Manual stop remains available in noisy rooms.
      if (autoStop) {
        limit.current = setTimeout(() => stopRecording(), MAX_RECORDING_MS);
        try {
          const audio = new AudioContext();
          context.current = audio;
          void audio.resume().catch(() => {});
          const analyser = audio.createAnalyser();
          analyser.fftSize = 1024;
          audio.createMediaStreamSource(media).connect(analyser);
          const samples = new Float32Array(analyser.fftSize);
          const started = performance.now();
          let lastSpeech = started;
          let voicedFrames = 0;
          let heardSpeech = false;
          interval.current = setInterval(() => {
            if (current.state !== "recording" || audio.state !== "running") return;
            analyser.getFloatTimeDomainData(samples);
            let power = 0;
            for (const sample of samples) power += sample * sample;
            const now = performance.now();
            if (Math.sqrt(power / samples.length) >= RMS_THRESHOLD) {
              voicedFrames += 1;
              if (voicedFrames >= 2) heardSpeech = true;
              lastSpeech = now;
            } else {
              voicedFrames = 0;
              if (heardSpeech && now - lastSpeech >= SILENCE_MS) stopRecording();
              else if (!heardSpeech && now - started >= NO_SPEECH_MS) {
                stopRecording(true);
                latest.current.onSessionPaused?.();
                toast({ title: "لم يتم اكتشاف كلام", description: "اضغط الميكروفون للمحاولة مرة أخرى." });
              }
            }
          }, 100);
        } catch {
          if (context.current) void context.current.close().catch(() => {});
          context.current = null;
          toast({ title: "الإيقاف التلقائي غير متاح", description: "يمكنك إيقاف التسجيل يدويًا." });
        }
      }
    } catch (e) {
      if (generation.current !== ticket) return;
      release();
      recorder.current = null;
      busy.current = false;
      if (alive.current) {
        setIsRecording(false);
        latest.current.onSessionPaused?.();
        toast({ title: "تعذر الوصول للميكروفون", description: e instanceof Error ? e.message : "تحقق من إذن الميكروفون.", variant: "destructive" });
      }
    } finally {
      if (alive.current && generation.current === ticket) setIsStarting(false);
    }
  };

  // Cancel invalidates pending permission requests and late transcription results.
  useEffect(() => {
    if (consumedCancel.current === cancelRequest) return;
    consumedCancel.current = cancelRequest;
    consumedStart.current = autoStartRequest;
    generation.current += 1;
    discard.current = true;
    const current = recorder.current;
    if (current && current.state !== "inactive") {
      current.onstop = null;
      current.stop();
    }
    recorder.current = null;
    release();
    busy.current = false;
    setIsRecording(false);
    setIsStarting(false);
    setIsTranscribing(false);
  }, [cancelRequest, autoStartRequest]);

  useEffect(() => {
    if (autoStartRequest <= consumedStart.current || disabled || busy.current) return;
    consumedStart.current = autoStartRequest;
    void startRecording();
  }, [autoStartRequest, disabled, isStarting, isRecording, isTranscribing]);

  const label = isRecording ? "إيقاف التسجيل" : autoStop ? "تحدث — يتوقف التسجيل بعد السكوت" : "تسجيل صوتي";
  return (
    <Button type="button" variant="ghost" size="icon"
      disabled={isStarting || isTranscribing || (!!disabled && !isRecording)}
      onClick={() => isRecording ? stopRecording() : void startRecording()}
      title={label} aria-label={label} aria-pressed={isRecording}
      className={cn("shrink-0 w-10 h-10 rounded-xl transition-all",
        isRecording && "bg-destructive/10 text-destructive hover:bg-destructive/20 animate-pulse")}>
      {isStarting || isTranscribing ? <Loader2 className="w-4 h-4 animate-spin" /> :
        isRecording ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4 text-muted-foreground" />}
    </Button>
  );
}
