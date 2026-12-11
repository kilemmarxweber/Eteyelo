(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/online-live/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Types partagés client / serveur — cours en ligne (live). */ __turbopack_context__.s([
    "ONLINE_LIVE_GUEST_ROLE_LABEL",
    ()=>ONLINE_LIVE_GUEST_ROLE_LABEL,
    "ONLINE_LIVE_LATE_AFTER_MS",
    ()=>ONLINE_LIVE_LATE_AFTER_MS,
    "ONLINE_LIVE_MAX_ON_STAGE",
    ()=>ONLINE_LIVE_MAX_ON_STAGE,
    "ONLINE_LIVE_MESSAGE_MAX",
    ()=>ONLINE_LIVE_MESSAGE_MAX,
    "ONLINE_LIVE_ONLINE_MS",
    ()=>ONLINE_LIVE_ONLINE_MS,
    "ONLINE_LIVE_PING_MS",
    ()=>ONLINE_LIVE_PING_MS,
    "ONLINE_LIVE_POLL_MS",
    ()=>ONLINE_LIVE_POLL_MS,
    "ONLINE_LIVE_STUDENT_POLL_MS",
    ()=>ONLINE_LIVE_STUDENT_POLL_MS
]);
const ONLINE_LIVE_GUEST_ROLE_LABEL = {
    TEACHER: {
        one: "Enseignant",
        many: "Enseignants"
    },
    STAFF: {
        one: "Personnel",
        many: "Personnel"
    },
    STUDENT: {
        one: "Élève",
        many: "Élèves"
    }
};
const ONLINE_LIVE_ONLINE_MS = 45_000;
const ONLINE_LIVE_LATE_AFTER_MS = 10 * 60_000;
const ONLINE_LIVE_PING_MS = 20_000;
const ONLINE_LIVE_POLL_MS = 3_000;
const ONLINE_LIVE_STUDENT_POLL_MS = 5_000;
const ONLINE_LIVE_MESSAGE_MAX = 500;
const ONLINE_LIVE_MAX_ON_STAGE = 6;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/online-live/use-online-live-room.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useOnlineLiveRoom",
    ()=>useOnlineLiveRoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/livekit-client/dist/livekit-client.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const REACTION_TOPIC = "ol-react";
const SYNC_TOPIC = "ol-sync";
function participantRole(p) {
    try {
        var _role;
        return (_role = JSON.parse(p.metadata || "{}").role) !== null && _role !== void 0 ? _role : null;
    } catch (e) {
        return null;
    }
}
function useOnlineLiveRoom(opts) {
    var _navigator_mediaDevices;
    _s();
    const { liveId, enabled, autoPublish } = opts;
    const [tiles, setTiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [canPublish, setCanPublish] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [micOn, setMicOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [camOn, setCamOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [screenOn, setScreenOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [needsAudioUnlock, setNeedsAudioUnlock] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [quality, setQuality] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionQuality"].Unknown);
    const [retryKey, setRetryKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const roomRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const streamCache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const audioEls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const onReactionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(opts.onReaction);
    onReactionRef.current = opts.onReaction;
    const onSyncRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(opts.onSync);
    onSyncRef.current = opts.onSync;
    const streamFor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOnlineLiveRoom.useCallback[streamFor]": (track)=>{
            const media = track === null || track === void 0 ? void 0 : track.mediaStreamTrack;
            if (!media || media.readyState === "ended") return null;
            const key = media.id;
            let stream = streamCache.current.get(key);
            if (!stream) {
                stream = new MediaStream([
                    media
                ]);
                streamCache.current.set(key, stream);
            }
            return stream;
        }
    }["useOnlineLiveRoom.useCallback[streamFor]"], []);
    const snapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOnlineLiveRoom.useCallback[snapshot]": ()=>{
            var _lp_permissions;
            const room = roomRef.current;
            if (!room) return;
            const active = new Set(room.activeSpeakers.map({
                "useOnlineLiveRoom.useCallback[snapshot]": (p)=>p.identity
            }["useOnlineLiveRoom.useCallback[snapshot]"]));
            const all = [
                room.localParticipant,
                ...room.remoteParticipants.values()
            ];
            const next = [];
            for (const p of all){
                var _p_permissions;
                const cam = p.getTrackPublication(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Camera);
                const scr = p.getTrackPublication(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.ScreenShare);
                const mic = p.getTrackPublication(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Microphone);
                const camera = cam && !cam.isMuted ? streamFor(cam.track) : null;
                const screen = scr && !scr.isMuted ? streamFor(scr.track) : null;
                const isHost = participantRole(p) === "host";
                // Les élèves sans média ne prennent pas de tuile.
                if (!p.isLocal && !camera && !screen && !(mic && !mic.isMuted) && !isHost) {
                    continue;
                }
                if (p.isLocal && !camera && !screen && !isHost && !((_p_permissions = p.permissions) === null || _p_permissions === void 0 ? void 0 : _p_permissions.canPublish)) {
                    continue;
                }
                next.push({
                    identity: p.identity,
                    name: p.name || p.identity,
                    isLocal: p.isLocal,
                    isHost,
                    camera,
                    screen,
                    micOn: Boolean(mic && !mic.isMuted && mic.track),
                    speaking: active.has(p.identity)
                });
            }
            setTiles(next);
            const lp = room.localParticipant;
            setCanPublish(Boolean((_lp_permissions = lp.permissions) === null || _lp_permissions === void 0 ? void 0 : _lp_permissions.canPublish));
            setMicOn(lp.isMicrophoneEnabled);
            setCamOn(lp.isCameraEnabled);
            setScreenOn(lp.isScreenShareEnabled);
        }
    }["useOnlineLiveRoom.useCallback[snapshot]"], [
        streamFor
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useOnlineLiveRoom.useEffect": ()=>{
            if (!enabled || !liveId) {
                setState("idle");
                return;
            }
            let cancelled = false;
            const room = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Room"]({
                adaptiveStream: true,
                dynacast: true,
                videoCaptureDefaults: {
                    resolution: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VideoPresets"].h720.resolution
                },
                publishDefaults: {
                    simulcast: true,
                    videoCodec: "vp8"
                }
            });
            roomRef.current = room;
            setState("connecting");
            setError(null);
            const attachAudio = {
                "useOnlineLiveRoom.useEffect.attachAudio": (track)=>{
                    if (track.kind !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Kind.Audio) return;
                    var _track_sid;
                    const sid = (_track_sid = track.sid) !== null && _track_sid !== void 0 ? _track_sid : track.mediaStreamTrack.id;
                    if (audioEls.current.has(sid)) return;
                    const el = track.attach();
                    el.style.display = "none";
                    document.body.appendChild(el);
                    audioEls.current.set(sid, [
                        el
                    ]);
                }
            }["useOnlineLiveRoom.useEffect.attachAudio"];
            const detachAudio = {
                "useOnlineLiveRoom.useEffect.detachAudio": (track)=>{
                    var _audioEls_current_get;
                    var _track_sid;
                    const sid = (_track_sid = track.sid) !== null && _track_sid !== void 0 ? _track_sid : track.mediaStreamTrack.id;
                    for (const el of track.detach())el.remove();
                    (_audioEls_current_get = audioEls.current.get(sid)) === null || _audioEls_current_get === void 0 ? void 0 : _audioEls_current_get.forEach({
                        "useOnlineLiveRoom.useEffect.detachAudio": (el)=>el.remove()
                    }["useOnlineLiveRoom.useEffect.detachAudio"]);
                    audioEls.current.delete(sid);
                }
            }["useOnlineLiveRoom.useEffect.detachAudio"];
            room.on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].TrackSubscribed, {
                "useOnlineLiveRoom.useEffect": (track)=>{
                    attachAudio(track);
                    snapshot();
                }
            }["useOnlineLiveRoom.useEffect"]).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].TrackUnsubscribed, {
                "useOnlineLiveRoom.useEffect": (track)=>{
                    detachAudio(track);
                    snapshot();
                }
            }["useOnlineLiveRoom.useEffect"]).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].ParticipantConnected, snapshot).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].ParticipantDisconnected, snapshot).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].TrackMuted, snapshot).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].TrackUnmuted, snapshot).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].LocalTrackPublished, snapshot).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].LocalTrackUnpublished, snapshot).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].ActiveSpeakersChanged, snapshot).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].ParticipantMetadataChanged, snapshot).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].ParticipantPermissionsChanged, {
                "useOnlineLiveRoom.useEffect": (_prev, participant)=>{
                    var _participant_permissions, _onSyncRef_current;
                    if (participant.isLocal && !((_participant_permissions = participant.permissions) === null || _participant_permissions === void 0 ? void 0 : _participant_permissions.canPublish)) {
                        // Parole retirée : couper proprement.
                        void room.localParticipant.setMicrophoneEnabled(false);
                        void room.localParticipant.setCameraEnabled(false);
                        void room.localParticipant.setScreenShareEnabled(false);
                    }
                    snapshot();
                    (_onSyncRef_current = onSyncRef.current) === null || _onSyncRef_current === void 0 ? void 0 : _onSyncRef_current.call(onSyncRef);
                }
            }["useOnlineLiveRoom.useEffect"]).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].AudioPlaybackStatusChanged, {
                "useOnlineLiveRoom.useEffect": ()=>{
                    setNeedsAudioUnlock(!room.canPlaybackAudio);
                }
            }["useOnlineLiveRoom.useEffect"]).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].ConnectionQualityChanged, {
                "useOnlineLiveRoom.useEffect": (q, participant)=>{
                    if (participant.isLocal) setQuality(q);
                }
            }["useOnlineLiveRoom.useEffect"]).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].ConnectionStateChanged, {
                "useOnlineLiveRoom.useEffect": (s)=>{
                    if (s === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].Reconnecting) setState("reconnecting");
                    if (s === __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].Connected) setState("connected");
                }
            }["useOnlineLiveRoom.useEffect"]).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].Disconnected, {
                "useOnlineLiveRoom.useEffect": ()=>{
                    if (!cancelled) setState("failed");
                }
            }["useOnlineLiveRoom.useEffect"]).on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].DataReceived, {
                "useOnlineLiveRoom.useEffect": (payload, participant, _kind, topic)=>{
                    if (topic === REACTION_TOPIC) {
                        try {
                            var _onReactionRef_current;
                            const { emoji } = JSON.parse(new TextDecoder().decode(payload));
                            var _participant_identity;
                            if (emoji) (_onReactionRef_current = onReactionRef.current) === null || _onReactionRef_current === void 0 ? void 0 : _onReactionRef_current.call(onReactionRef, emoji, (_participant_identity = participant === null || participant === void 0 ? void 0 : participant.identity) !== null && _participant_identity !== void 0 ? _participant_identity : "");
                        } catch (e) {
                        /* ignore */ }
                    } else if (topic === SYNC_TOPIC) {
                        var _onSyncRef_current;
                        (_onSyncRef_current = onSyncRef.current) === null || _onSyncRef_current === void 0 ? void 0 : _onSyncRef_current.call(onSyncRef);
                    }
                }
            }["useOnlineLiveRoom.useEffect"]);
            void ({
                "useOnlineLiveRoom.useEffect": async ()=>{
                    try {
                        const res = await fetch("/api/online-live/".concat(liveId), {
                            method: "POST",
                            headers: {
                                "content-type": "application/json"
                            },
                            body: JSON.stringify({
                                action: "token"
                            })
                        });
                        const data = await res.json().catch({
                            "useOnlineLiveRoom.useEffect": ()=>({})
                        }["useOnlineLiveRoom.useEffect"]);
                        if (cancelled) return;
                        if (!res.ok || !data.token || !data.url) {
                            var _data_error;
                            setError((_data_error = data.error) !== null && _data_error !== void 0 ? _data_error : "Impossible de rejoindre la vidéo.");
                            setState("failed");
                            return;
                        }
                        await room.connect(data.url, data.token);
                        if (cancelled) {
                            await room.disconnect();
                            return;
                        }
                        setState("connected");
                        setNeedsAudioUnlock(!room.canPlaybackAudio);
                        for (const p of room.remoteParticipants.values()){
                            for (const pub of p.trackPublications.values()){
                                if (pub.track) attachAudio(pub.track);
                            }
                        }
                        if (autoPublish && data.role === "host") {
                            try {
                                await room.localParticipant.enableCameraAndMicrophone();
                            } catch (e) {
                                setError("Caméra ou micro indisponible : autorisez-les dans le navigateur.");
                            }
                        }
                        snapshot();
                    } catch (e) {
                        if (cancelled) return;
                        setError(e instanceof Error ? e.message : "Connexion à la vidéo impossible.");
                        setState("failed");
                    }
                }
            })["useOnlineLiveRoom.useEffect"]();
            return ({
                "useOnlineLiveRoom.useEffect": ()=>{
                    cancelled = true;
                    room.removeAllListeners();
                    for (const els of audioEls.current.values())els.forEach({
                        "useOnlineLiveRoom.useEffect": (el)=>el.remove()
                    }["useOnlineLiveRoom.useEffect"]);
                    audioEls.current.clear();
                    streamCache.current.clear();
                    void room.disconnect();
                    if (roomRef.current === room) roomRef.current = null;
                    setTiles([]);
                }
            })["useOnlineLiveRoom.useEffect"];
        }
    }["useOnlineLiveRoom.useEffect"], [
        enabled,
        liveId,
        autoPublish,
        retryKey,
        snapshot
    ]);
    const run = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOnlineLiveRoom.useCallback[run]": async (fn)=>{
            const room = roomRef.current;
            if (!room || room.state !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].Connected) return;
            try {
                await fn(room);
            } catch (e) {
                setError(e instanceof Error && e.name === "NotAllowedError" ? "Autorisez la caméra / le micro dans le navigateur." : e instanceof Error ? e.message : "Action impossible.");
            }
            snapshot();
        }
    }["useOnlineLiveRoom.useCallback[run]"], [
        snapshot
    ]);
    const publishData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useOnlineLiveRoom.useCallback[publishData]": (topic, data)=>{
            const room = roomRef.current;
            if (!room || room.state !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].Connected) return;
            void room.localParticipant.publishData(new TextEncoder().encode(JSON.stringify(data)), {
                reliable: topic === SYNC_TOPIC,
                topic
            }).catch({
                "useOnlineLiveRoom.useCallback[publishData]": ()=>{}
            }["useOnlineLiveRoom.useCallback[publishData]"]);
        }
    }["useOnlineLiveRoom.useCallback[publishData]"], []);
    return {
        tiles,
        state,
        error,
        quality,
        canPublish,
        micOn,
        camOn,
        screenOn,
        needsAudioUnlock,
        retry: ()=>setRetryKey((k)=>k + 1),
        unlockAudio: ()=>run(async (room)=>{
                await room.startAudio();
                setNeedsAudioUnlock(false);
            }),
        toggleMic: ()=>run((room)=>room.localParticipant.setMicrophoneEnabled(!room.localParticipant.isMicrophoneEnabled)),
        toggleCam: ()=>run((room)=>room.localParticipant.setCameraEnabled(!room.localParticipant.isCameraEnabled)),
        screenShareSupported: typeof navigator !== "undefined" && Boolean((_navigator_mediaDevices = navigator.mediaDevices) === null || _navigator_mediaDevices === void 0 ? void 0 : _navigator_mediaDevices.getDisplayMedia),
        /**
     * Partage d'écran (support de cours, vidéo, réponse d'élève).
     * `withAudio` : son de l'onglet partagé (hôte uniquement).
     */ toggleScreen: function() {
            let withAudio = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
            return run(async (room)=>{
                var _navigator_mediaDevices;
                if (!((_navigator_mediaDevices = navigator.mediaDevices) === null || _navigator_mediaDevices === void 0 ? void 0 : _navigator_mediaDevices.getDisplayMedia)) {
                    throw new Error("Partage d’écran non disponible sur ce navigateur : utilisez Chrome, Edge ou Firefox sur ordinateur.");
                }
                const next = !room.localParticipant.isScreenShareEnabled;
                await room.localParticipant.setScreenShareEnabled(next, {
                    audio: withAudio,
                    // 1080p / 15 i/s : texte net, débit raisonnable.
                    resolution: {
                        width: 1920,
                        height: 1080,
                        frameRate: 15
                    },
                    contentHint: "detail",
                    selfBrowserSurface: "exclude",
                    surfaceSwitching: "include"
                }, {
                    videoCodec: "vp9",
                    simulcast: false
                });
            });
        },
        /** Élève accepté sur scène : caméra + micro. */ goOnStage: ()=>run(async (room)=>{
                await room.localParticipant.enableCameraAndMicrophone();
            }),
        /** Coupe tout le média local (descente de scène). */ stopAllMedia: ()=>run(async (room)=>{
                await room.localParticipant.setScreenShareEnabled(false);
                await room.localParticipant.setCameraEnabled(false);
                await room.localParticipant.setMicrophoneEnabled(false);
            }),
        sendReaction: (emoji)=>publishData(REACTION_TOPIC, {
                emoji
            }),
        /** Demande aux autres de re-poller l'état (chat, appel, main levée…). */ broadcastSync: ()=>publishData(SYNC_TOPIC, {
                t: Date.now()
            })
    };
}
_s(useOnlineLiveRoom, "4FndE7AFF7dJeR4tEi+50Hn/+Dg=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/online-live/video-filters.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Filtres vidéo du live (repris du live ShipShop) : appliqués en CSS sur la
 * caméra de l'hôte, synchronisés vers tous les élèves via l'état du live.
 * Le partage d'écran n'est jamais filtré (lisibilité du support de cours).
 */ __turbopack_context__.s([
    "ONLINE_LIVE_VIDEO_FILTERS",
    ()=>ONLINE_LIVE_VIDEO_FILTERS,
    "findOnlineLiveVideoFilter",
    ()=>findOnlineLiveVideoFilter,
    "isOnlineLiveVideoFilterId",
    ()=>isOnlineLiveVideoFilterId
]);
const ONLINE_LIVE_VIDEO_FILTERS = [
    {
        id: "natural",
        label: "Aucun",
        hint: "Sans filtre",
        filter: "none",
        grade: null,
        swatch: "linear-gradient(135deg, #c4b5a5 0%, #8a7a6a 100%)",
        emoji: "🚫"
    },
    {
        id: "hd",
        label: "HD",
        hint: "Net · clair",
        filter: "brightness(1.08) contrast(1.14) saturate(1.08)",
        grade: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 40%)",
        swatch: "linear-gradient(135deg, #e8eef5 0%, #6a8ab0 100%)",
        emoji: "✨"
    },
    {
        id: "board",
        label: "Tableau",
        hint: "Tableau / cahier lisible",
        filter: "brightness(1.12) contrast(1.35) saturate(0.9)",
        grade: null,
        swatch: "linear-gradient(135deg, #ffffff 0%, #1f2937 100%)",
        emoji: "📝"
    },
    {
        id: "studio",
        label: "Studio",
        hint: "Teint chaud",
        filter: "brightness(1.06) contrast(1.08) saturate(1.12) sepia(0.12) hue-rotate(-6deg)",
        grade: "linear-gradient(180deg, rgba(255,210,185,0.16) 0%, transparent 42%, rgba(255,150,120,0.08) 100%)",
        swatch: "linear-gradient(135deg, #ffd4b8 0%, #c4785a 100%)",
        emoji: "🤍"
    },
    {
        id: "soft",
        label: "Doux",
        hint: "Peau douce",
        filter: "brightness(1.05) contrast(0.96) saturate(1.05) blur(0.15px)",
        grade: "linear-gradient(180deg, rgba(255,220,210,0.14) 0%, transparent 50%)",
        swatch: "linear-gradient(135deg, #ffe4dc 0%, #e0a090 100%)",
        emoji: "🌸"
    },
    {
        id: "lowlight",
        label: "Salle sombre",
        hint: "Éclaircit une pièce peu éclairée",
        filter: "brightness(1.3) contrast(1.05) saturate(1.1)",
        grade: null,
        swatch: "linear-gradient(135deg, #fde68a 0%, #78350f 100%)",
        emoji: "💡"
    },
    {
        id: "warm",
        label: "Chaud",
        hint: "Golden hour",
        filter: "brightness(1.04) contrast(1.06) saturate(1.2) sepia(0.18) hue-rotate(-12deg)",
        grade: "linear-gradient(180deg, rgba(255,190,120,0.18) 0%, transparent 45%)",
        swatch: "linear-gradient(135deg, #ffc078 0%, #c45c2a 100%)",
        emoji: "🌅"
    },
    {
        id: "cool",
        label: "Froid",
        hint: "Ciné bleu",
        filter: "brightness(1.02) contrast(1.1) saturate(0.95) hue-rotate(12deg)",
        grade: "linear-gradient(180deg, rgba(140,180,255,0.12) 0%, transparent 45%)",
        swatch: "linear-gradient(135deg, #a8c8f0 0%, #3a5a8a 100%)",
        emoji: "🧊"
    },
    {
        id: "cinema",
        label: "Ciné",
        hint: "Contraste film",
        filter: "brightness(0.98) contrast(1.22) saturate(0.92) sepia(0.08)",
        grade: "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, transparent 30%, rgba(40,20,10,0.2) 100%)",
        swatch: "linear-gradient(135deg, #2a2418 0%, #8a6a40 55%, #1a1210 100%)",
        emoji: "🎬"
    },
    {
        id: "vivid",
        label: "Vif",
        hint: "Couleurs pop",
        filter: "brightness(1.05) contrast(1.16) saturate(1.35)",
        grade: "linear-gradient(180deg, rgba(255,120,180,0.08) 0%, transparent 40%, rgba(80,200,255,0.08) 100%)",
        swatch: "linear-gradient(135deg, #ff6b9d 0%, #4ecdc4 50%, #ffe66d 100%)",
        emoji: "🌈"
    },
    {
        id: "mono",
        label: "N&B",
        hint: "Noir et blanc",
        filter: "grayscale(1) contrast(1.12)",
        grade: null,
        swatch: "linear-gradient(135deg, #f5f5f5 0%, #171717 100%)",
        emoji: "🖤"
    }
];
function findOnlineLiveVideoFilter(id) {
    var _ONLINE_LIVE_VIDEO_FILTERS_find;
    return (_ONLINE_LIVE_VIDEO_FILTERS_find = ONLINE_LIVE_VIDEO_FILTERS.find((f)=>f.id === id)) !== null && _ONLINE_LIVE_VIDEO_FILTERS_find !== void 0 ? _ONLINE_LIVE_VIDEO_FILTERS_find : ONLINE_LIVE_VIDEO_FILTERS[0];
}
function isOnlineLiveVideoFilterId(id) {
    return ONLINE_LIVE_VIDEO_FILTERS.some((f)=>f.id === id);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/online-live/guest-policy.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Règles des invités d'un live (pures, sans base ni serveur) :
 * - COURS : la classe suit ; on peut inviter d'autres enseignants ;
 * - RÉUNION : enseignants, personnel et élèves, avec ou sans classe.
 * Un invité suit, écrit et peut recevoir la parole ; il ne gère jamais le live
 * et ne figure pas dans le registre de présence des élèves.
 */ __turbopack_context__.s([
    "ONLINE_LIVE_MAX_GUESTS",
    ()=>ONLINE_LIVE_MAX_GUESTS,
    "audienceError",
    ()=>audienceError,
    "guestRolesForKind",
    ()=>guestRolesForKind,
    "guestsError",
    ()=>guestsError,
    "resolveLiveSeat",
    ()=>resolveLiveSeat,
    "shouldEmailGuest",
    ()=>shouldEmailGuest,
    "uniqueGuests",
    ()=>uniqueGuests
]);
const ONLINE_LIVE_MAX_GUESTS = 200;
const GUEST_ROLES_BY_KIND = {
    COURSE: [
        "TEACHER"
    ],
    MEETING: [
        "TEACHER",
        "STAFF",
        "STUDENT"
    ]
};
function guestRolesForKind(kind) {
    return GUEST_ROLES_BY_KIND[kind];
}
function uniqueGuests(guests) {
    const byUser = new Map();
    for (const guest of guests){
        if (guest.userId && !byUser.has(guest.userId)) byUser.set(guest.userId, guest);
    }
    return [
        ...byUser.values()
    ];
}
function audienceError(input) {
    if (input.kind === "COURSE" && input.classCount === 0) {
        return "Choisissez au moins une classe.";
    }
    if (input.classCount === 0 && input.guests.length === 0) {
        return "Choisissez au moins une classe ou une personne à inviter.";
    }
    return guestsError(input.kind, input.guests);
}
function guestsError(kind, guests) {
    if (guests.length > ONLINE_LIVE_MAX_GUESTS) {
        return "".concat(ONLINE_LIVE_MAX_GUESTS, " invités au maximum.");
    }
    const allowed = guestRolesForKind(kind);
    if (guests.some((g)=>!allowed.includes(g.role))) {
        return "Un cours n'accepte que des enseignants invités : créez une réunion pour le personnel ou des élèves.";
    }
    return null;
}
function resolveLiveSeat(input) {
    if (input.studentClassId != null && input.liveClassIds.includes(input.studentClassId)) {
        return "student";
    }
    return input.guestUserIds.includes(input.userId) ? "guest" : null;
}
function shouldEmailGuest(input) {
    return input.phase === "scheduled" || !input.alreadyNotified || !input.hasPhone;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InviteePicker",
    ()=>InviteePicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMail$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMail.mjs [app-client] (ecmascript) <export default as IconMail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMessageCircle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMessageCircle.mjs [app-client] (ecmascript) <export default as IconMessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSearch$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSearch$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconSearch.mjs [app-client] (ecmascript) <export default as IconSearch>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconX$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconX$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconX.mjs [app-client] (ecmascript) <export default as IconX>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/checkbox.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/guest-policy.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/types.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function InviteePicker(param) {
    let { kind, value, onChange, excludeUserIds } = param;
    _s();
    const roles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$guest$2d$policy$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["guestRolesForKind"])(kind);
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("TEACHER");
    const role = roles.includes(tab) ? tab : roles[0];
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InviteePicker.useEffect": ()=>{
            const controller = new AbortController();
            setError(null);
            const timer = window.setTimeout({
                "InviteePicker.useEffect.timer": async ()=>{
                    try {
                        const params = new URLSearchParams({
                            role
                        });
                        if (query.trim()) params.set("q", query.trim());
                        const res = await fetch("/api/online-live/invitees?".concat(params), {
                            signal: controller.signal
                        });
                        const data = await res.json().catch({
                            "InviteePicker.useEffect.timer": ()=>({})
                        }["InviteePicker.useEffect.timer"]);
                        if (!res.ok || !data.items) {
                            setResult(null);
                            var _data_error;
                            setError((_data_error = data.error) !== null && _data_error !== void 0 ? _data_error : "Liste indisponible.");
                            return;
                        }
                        setResult({
                            items: data.items,
                            hasMore: Boolean(data.hasMore)
                        });
                    } catch (e) {
                        if (!controller.signal.aborted) {
                            setResult(null);
                            setError("Liste indisponible : vérifiez la connexion.");
                        }
                    }
                }
            }["InviteePicker.useEffect.timer"], query ? 300 : 0);
            return ({
                "InviteePicker.useEffect": ()=>{
                    window.clearTimeout(timer);
                    controller.abort();
                }
            })["InviteePicker.useEffect"];
        }
    }["InviteePicker.useEffect"], [
        role,
        query
    ]);
    const selected = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "InviteePicker.useMemo[selected]": ()=>new Set(value.map({
                "InviteePicker.useMemo[selected]": (v)=>v.userId
            }["InviteePicker.useMemo[selected]"]))
    }["InviteePicker.useMemo[selected]"], [
        value
    ]);
    const excluded = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "InviteePicker.useMemo[excluded]": ()=>new Set(excludeUserIds)
    }["InviteePicker.useMemo[excluded]"], [
        excludeUserIds
    ]);
    var _result_items;
    const rows = ((_result_items = result === null || result === void 0 ? void 0 : result.items) !== null && _result_items !== void 0 ? _result_items : []).filter((item)=>!excluded.has(item.userId));
    const allSelected = rows.length > 0 && rows.every((r)=>selected.has(r.userId));
    const toggle = (item, checked)=>onChange(checked ? selected.has(item.userId) ? value : [
            ...value,
            item
        ] : value.filter((v)=>v.userId !== item.userId));
    const toggleAll = ()=>{
        const visible = new Set(rows.map((r)=>r.userId));
        onChange(allSelected ? value.filter((v)=>!visible.has(v.userId)) : [
            ...value,
            ...rows.filter((r)=>!selected.has(r.userId))
        ]);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-2",
        children: [
            roles.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "tablist",
                "aria-label": "Type d’invité",
                className: "grid grid-cols-3 gap-1 rounded-lg bg-muted p-1",
                children: roles.map((r)=>{
                    const count = value.filter((v)=>v.role === r).length;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": role === r,
                        onClick: ()=>{
                            setTab(r);
                            setResult(null);
                        },
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("min-h-9 truncate rounded-md px-2 text-sm font-medium transition", role === r ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"),
                        children: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ONLINE_LIVE_GUEST_ROLE_LABEL"][r].many,
                            count > 0 ? " (".concat(count, ")") : ""
                        ]
                    }, r, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                        lineNumber: 117,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                lineNumber: 109,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                value: query,
                maxLength: 80,
                onChange: (e)=>setQuery(e.target.value),
                startIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSearch$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSearch$3e$__["IconSearch"], {
                    className: "size-4"
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                    lineNumber: 145,
                    columnNumber: 20
                }, void 0),
                placeholder: "Rechercher par nom…",
                "aria-label": "Rechercher une personne à inviter",
                autoComplete: "off"
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-h-52 overflow-y-auto rounded-md border p-1",
                children: error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "p-3 text-sm text-destructive",
                    children: error
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                    lineNumber: 153,
                    columnNumber: 11
                }, this) : !result ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "p-3 text-sm text-muted-foreground",
                    children: "Chargement…"
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                    lineNumber: 155,
                    columnNumber: 11
                }, this) : rows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "p-3 text-sm text-muted-foreground",
                    children: query.trim() ? "Aucune personne trouvée avec ce nom." : "Personne à inviter ici."
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                    lineNumber: 157,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        role !== "STUDENT" && rows.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "flex cursor-pointer items-center gap-2 rounded border-b px-2 py-2 text-sm font-medium hover:bg-muted",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checkbox"], {
                                    checked: allSelected,
                                    onCheckedChange: toggleAll
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                    lineNumber: 166,
                                    columnNumber: 17
                                }, this),
                                "Tout sélectionner (",
                                rows.length,
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                            lineNumber: 165,
                            columnNumber: 15
                        }, this) : null,
                        rows.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-muted",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checkbox"], {
                                        checked: selected.has(item.userId),
                                        onCheckedChange: (checked)=>toggle(item, checked === true)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                        lineNumber: 175,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "min-w-0 flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block truncate",
                                                children: item.name
                                            }, void 0, false, {
                                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                                lineNumber: 180,
                                                columnNumber: 19
                                            }, this),
                                            item.detail ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block truncate text-xs text-muted-foreground",
                                                children: item.detail
                                            }, void 0, false, {
                                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                                lineNumber: 182,
                                                columnNumber: 21
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                        lineNumber: 179,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ContactHint, {
                                        item: item
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                        lineNumber: 187,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.userId, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                lineNumber: 171,
                                columnNumber: 15
                            }, this)),
                        result.hasMore ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "px-2 py-2 text-xs text-muted-foreground",
                            children: "Liste partielle : tapez un nom pour trouver les autres."
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                            lineNumber: 191,
                            columnNumber: 15
                        }, this) : null
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            value.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex max-h-24 flex-wrap gap-1 overflow-y-auto",
                children: value.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex max-w-full items-center gap-1 rounded-full bg-primary/10 py-0.5 pl-2.5 pr-1 text-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "truncate",
                                children: item.name
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                lineNumber: 206,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                variant: "ghost",
                                size: "icon",
                                className: "size-5 rounded-full",
                                "aria-label": "Retirer ".concat(item.name),
                                onClick: ()=>toggle(item, false),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconX$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconX$3e$__["IconX"], {
                                    className: "size-3"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                    lineNumber: 215,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                                lineNumber: 207,
                                columnNumber: 15
                            }, this)
                        ]
                    }, item.userId, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                        lineNumber: 202,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                lineNumber: 200,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
_s(InviteePicker, "bqpzBV2b3sC9hrcKPWqlnUsk9Mg=");
_c = InviteePicker;
/** Par quels canaux la personne peut recevoir son invitation. */ function ContactHint(param) {
    let { item } = param;
    if (!item.hasPhone && !item.hasEmail) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "shrink-0 text-xs text-warning-ink",
            children: "Aucun contact"
        }, void 0, false, {
            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
            lineNumber: 229,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "flex shrink-0 items-center gap-1 text-muted-foreground",
        children: [
            item.hasPhone ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMessageCircle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMessageCircle$3e$__["IconMessageCircle"], {
                className: "size-4",
                "aria-label": "Joignable par WhatsApp / Klambo"
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                lineNumber: 235,
                columnNumber: 9
            }, this) : null,
            item.hasEmail ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMail$3e$__["IconMail"], {
                className: "size-4",
                "aria-label": "Joignable par email"
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
                lineNumber: 241,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx",
        lineNumber: 233,
        columnNumber: 5
    }, this);
}
_c1 = ContactHint;
var _c, _c1;
__turbopack_context__.k.register(_c, "InviteePicker");
__turbopack_context__.k.register(_c1, "ContactHint");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-avatar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Avatar",
    ()=>Avatar,
    "nameColor",
    ()=>nameColor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
;
;
const NAME_COLORS = [
    "#5B8CFF",
    "#FF7AB6",
    "#FFB020",
    "#3DDC97",
    "#C084FC",
    "#38BDF8"
];
function nameColor(id) {
    let hash = 0;
    for (const char of id)hash = (hash + char.charCodeAt(0)) % NAME_COLORS.length;
    var _NAME_COLORS_hash;
    return (_NAME_COLORS_hash = NAME_COLORS[hash]) !== null && _NAME_COLORS_hash !== void 0 ? _NAME_COLORS_hash : NAME_COLORS[0];
}
function Avatar(param) {
    let { name, image, size = "size-9" } = param;
    return image ? // eslint-disable-next-line @next/next/no-img-element
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: image,
        alt: "",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(size, "shrink-0 rounded-full border border-white/15 object-cover")
    }, void 0, false, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-avatar.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(size, "grid shrink-0 place-items-center rounded-full border border-white/15 text-sm font-extrabold"),
        style: {
            background: nameColor(name)
        },
        children: (name || "?").slice(0, 1).toUpperCase()
    }, void 0, false, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-avatar.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_c = Avatar;
var _c;
__turbopack_context__.k.register(_c, "Avatar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GuestsPanel",
    ()=>GuestsPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconHandStop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconHandStop$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconHandStop.mjs [app-client] (ecmascript) <export default as IconHandStop>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMicrophone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMicrophone$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMicrophone.mjs [app-client] (ecmascript) <export default as IconMicrophone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUserMinus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUserMinus$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconUserMinus.mjs [app-client] (ecmascript) <export default as IconUserMinus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUserPlus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUserPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconUserPlus.mjs [app-client] (ecmascript) <export default as IconUserPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsersGroup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsersGroup$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconUsersGroup.mjs [app-client] (ecmascript) <export default as IconUsersGroup>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconX$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconX$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconX.mjs [app-client] (ecmascript) <export default as IconX>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/checkbox.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f$invitee$2d$picker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/invitee-picker.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$live$2d$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-avatar.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function GuestsPanel(param) {
    let { live, busy, onClose, onInvite, onRemove, onSpeak } = param;
    _s();
    var _live_guests;
    const guests = (_live_guests = live.guests) !== null && _live_guests !== void 0 ? _live_guests : [];
    const isLive = live.status === "LIVE";
    const open = isLive || live.status === "SCHEDULED";
    const [adding, setAdding] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(open && guests.length === 0);
    const [picked, setPicked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [notify, setNotify] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const invite = async ()=>{
        if (!await onInvite(picked, notify)) return;
        setPicked([]);
        setAdding(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute inset-0 z-[60] flex justify-end bg-black/55",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "live-guests-title",
            className: "flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#12121A] shadow-2xl",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 border-b border-white/10 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid size-10 place-items-center rounded-2xl bg-sky-500/15",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsersGroup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsersGroup$3e$__["IconUsersGroup"], {
                                className: "size-5 text-sky-300"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                lineNumber: 73,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                            lineNumber: 72,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0 flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    id: "live-guests-title",
                                    className: "text-sm font-extrabold",
                                    children: "Invités"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                    lineNumber: 76,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[11px] font-semibold text-white/55",
                                    children: [
                                        live.guestJoinedCount,
                                        "/",
                                        live.guestCount,
                                        " ont rejoint"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            className: "grid size-9 place-items-center rounded-full bg-white/10",
                            "aria-label": "Fermer",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconX$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconX$3e$__["IconX"], {
                                className: "size-4"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                            lineNumber: 83,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                    lineNumber: 71,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-h-0 flex-1 overflow-y-auto px-3 py-3",
                    children: [
                        open && adding ? // Jetons sombres : mêmes composants que le formulaire de création.
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "dark eteyelo-ui mb-3 space-y-3 rounded-2xl border border-white/10 bg-background p-3 text-foreground",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f$invitee$2d$picker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InviteePicker"], {
                                    kind: live.kind,
                                    value: picked,
                                    onChange: setPicked,
                                    excludeUserIds: [
                                        live.host.userId,
                                        ...guests.map((g)=>g.userId)
                                    ]
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                    lineNumber: 97,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "flex items-center gap-2 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checkbox"], {
                                            checked: notify,
                                            onCheckedChange: (v)=>setNotify(v === true)
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                            lineNumber: 107,
                                            columnNumber: 17
                                        }, this),
                                        "Envoyer l’invitation (messagerie et email)"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                    lineNumber: 106,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            type: "button",
                                            className: "flex-1",
                                            disabled: busy || picked.length === 0,
                                            onClick: ()=>void invite(),
                                            children: [
                                                "Inviter",
                                                picked.length > 0 ? " (".concat(picked.length, ")") : ""
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                            lineNumber: 114,
                                            columnNumber: 17
                                        }, this),
                                        guests.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            type: "button",
                                            variant: "outline",
                                            onClick: ()=>setAdding(false),
                                            children: "Annuler"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                            lineNumber: 123,
                                            columnNumber: 19
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                    lineNumber: 113,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                            lineNumber: 96,
                            columnNumber: 13
                        }, this) : open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>setAdding(true),
                            className: "mb-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 text-sm font-bold hover:bg-white/15",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUserPlus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUserPlus$3e$__["IconUserPlus"], {
                                    className: "size-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                    lineNumber: 139,
                                    columnNumber: 15
                                }, this),
                                " Ajouter des invités"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                            lineNumber: 134,
                            columnNumber: 13
                        }, this) : null,
                        guests.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "px-2 py-6 text-center text-sm text-white/55",
                            children: live.kind === "COURSE" ? "Aucun enseignant invité à suivre ce cours." : "Aucun invité pour cette réunion."
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                            lineNumber: 144,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "space-y-1.5",
                            children: guests.map((guest)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GuestRow, {
                                    guest: guest,
                                    busy: busy,
                                    isLive: isLive,
                                    onRemove: open ? ()=>onRemove(guest) : undefined,
                                    onSpeak: (can)=>onSpeak(guest.userId, can)
                                }, guest.userId, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                    lineNumber: 152,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                            lineNumber: 150,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                    lineNumber: 93,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
            lineNumber: 64,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
_s(GuestsPanel, "RYUFWLyUFLWXHxmJq04bXyVAknU=");
_c = GuestsPanel;
function guestStatus(guest, isLive) {
    const minutes = Math.floor(guest.watchedSeconds / 60);
    if (isLive && guest.online) return "En ligne".concat(minutes ? " · ".concat(minutes, " min") : "");
    if (guest.joined) return "A participé".concat(minutes ? " · ".concat(minutes, " min") : "");
    return guest.notifiedAt ? "Invitation envoyée" : "Pas encore prévenu(e)";
}
function GuestRow(param) {
    let { guest, busy, isLive, onRemove, onSpeak } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("rounded-2xl border px-3 py-2.5", guest.handRaisedAt ? "border-amber-400/60 bg-amber-400/10" : "border-white/8 bg-white/5"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$live$2d$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                name: guest.name,
                                image: guest.image
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this),
                            isLive && guest.online ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#12121A] bg-emerald-400"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                lineNumber: 202,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "truncate text-sm font-bold",
                                children: guest.name
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                lineNumber: 206,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "truncate text-[11px] text-white/50",
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ONLINE_LIVE_GUEST_ROLE_LABEL"][guest.role].one,
                                    " ·",
                                    " ",
                                    guestStatus(guest, isLive)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                                lineNumber: 207,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                        lineNumber: 205,
                        columnNumber: 9
                    }, this),
                    guest.handRaisedAt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconHandStop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconHandStop$3e$__["IconHandStop"], {
                        className: "size-5 shrink-0 text-amber-300"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                        lineNumber: 213,
                        columnNumber: 11
                    }, this) : null,
                    onRemove ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: busy,
                        onClick: onRemove,
                        "aria-label": "Retirer ".concat(guest.name),
                        title: "Retirer l’invitation",
                        className: "grid size-9 shrink-0 place-items-center rounded-lg bg-white/8 text-white/70 hover:bg-rose-500/30 disabled:opacity-40",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUserMinus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUserMinus$3e$__["IconUserMinus"], {
                            className: "size-4"
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                            lineNumber: 224,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                        lineNumber: 216,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            isLive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                disabled: busy || !guest.online && !guest.canSpeak,
                onClick: ()=>onSpeak(!guest.canSpeak),
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("mt-2 inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold disabled:opacity-40", guest.canSpeak ? "bg-rose-500/80" : "bg-white/10"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMicrophone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMicrophone$3e$__["IconMicrophone"], {
                        className: "size-3.5"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                        lineNumber: 238,
                        columnNumber: 11
                    }, this),
                    guest.canSpeak ? "Retirer la parole" : "Donner la parole"
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
                lineNumber: 229,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx",
        lineNumber: 190,
        columnNumber: 5
    }, this);
}
_c1 = GuestRow;
var _c, _c1;
__turbopack_context__.k.register(_c, "GuestsPanel");
__turbopack_context__.k.register(_c1, "GuestRow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LiveRoom",
    ()=>LiveRoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconArrowLeft$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconArrowLeft.mjs [app-client] (ecmascript) <export default as IconArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconArrowDown$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconArrowDown$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconArrowDown.mjs [app-client] (ecmascript) <export default as IconArrowDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBell$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconBell.mjs [app-client] (ecmascript) <export default as IconBell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBroadcast$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBroadcast$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconBroadcast.mjs [app-client] (ecmascript) <export default as IconBroadcast>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCheck$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconCheck.mjs [app-client] (ecmascript) <export default as IconCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconClipboardCheck$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconClipboardCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconClipboardCheck.mjs [app-client] (ecmascript) <export default as IconClipboardCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconClock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconClock$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconClock.mjs [app-client] (ecmascript) <export default as IconClock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconColorFilter$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconColorFilter$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconColorFilter.mjs [app-client] (ecmascript) <export default as IconColorFilter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconDoorExit$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconDoorExit$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconDoorExit.mjs [app-client] (ecmascript) <export default as IconDoorExit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconEye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconEye$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconEye.mjs [app-client] (ecmascript) <export default as IconEye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconHandStop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconHandStop$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconHandStop.mjs [app-client] (ecmascript) <export default as IconHandStop>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMaximize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMaximize$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMaximize.mjs [app-client] (ecmascript) <export default as IconMaximize>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMessageCircle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMessageCircle.mjs [app-client] (ecmascript) <export default as IconMessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMessageCircleOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMessageCircleOff$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMessageCircleOff.mjs [app-client] (ecmascript) <export default as IconMessageCircleOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMicrophone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMicrophone$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMicrophone.mjs [app-client] (ecmascript) <export default as IconMicrophone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMicrophoneOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMicrophoneOff$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMicrophoneOff.mjs [app-client] (ecmascript) <export default as IconMicrophoneOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMinimize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMinimize$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconMinimize.mjs [app-client] (ecmascript) <export default as IconMinimize>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconPlayerStopFilled$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconPlayerStopFilled$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconPlayerStopFilled.mjs [app-client] (ecmascript) <export default as IconPlayerStopFilled>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconRefresh$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconRefresh$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconRefresh.mjs [app-client] (ecmascript) <export default as IconRefresh>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconScreenShare$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconScreenShare$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconScreenShare.mjs [app-client] (ecmascript) <export default as IconScreenShare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconScreenShareOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconScreenShareOff$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconScreenShareOff.mjs [app-client] (ecmascript) <export default as IconScreenShareOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSend$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSend$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconSend.mjs [app-client] (ecmascript) <export default as IconSend>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconStairsUp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconStairsUp$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconStairsUp.mjs [app-client] (ecmascript) <export default as IconStairsUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUser$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUser$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconUser.mjs [app-client] (ecmascript) <export default as IconUser>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUserCheck$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUserCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconUserCheck.mjs [app-client] (ecmascript) <export default as IconUserCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsers$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconUsers.mjs [app-client] (ecmascript) <export default as IconUsers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsersGroup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsersGroup$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconUsersGroup.mjs [app-client] (ecmascript) <export default as IconUsersGroup>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconVideo$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconVideo$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconVideo.mjs [app-client] (ecmascript) <export default as IconVideo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconVideoOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconVideoOff$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconVideoOff.mjs [app-client] (ecmascript) <export default as IconVideoOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconVolume$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconVolume$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconVolume.mjs [app-client] (ecmascript) <export default as IconVolume>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconWifiOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconWifiOff$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconWifiOff.mjs [app-client] (ecmascript) <export default as IconWifiOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconX$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconX$3e$__ = __turbopack_context__.i("[project]/node_modules/@tabler/icons-react/dist/esm/icons/IconX.mjs [app-client] (ecmascript) <export default as IconX>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$use$2d$online$2d$live$2d$room$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/use-online-live-room.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$video$2d$filters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/online-live/video-filters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$guests$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/guests-panel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$live$2d$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-avatar.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
/* ------------------------------------------------------------------ */ const REACTIONS = [
    "❤️",
    "👏",
    "👍",
    "😂",
    "🤔",
    "🎉"
];
const STATUS_META = {
    PRESENT: {
        short: "P",
        label: "Présent",
        className: "bg-emerald-500 text-white"
    },
    LATE: {
        short: "R",
        label: "Retard",
        className: "bg-amber-500 text-black"
    },
    ABSENT: {
        short: "A",
        label: "Absent",
        className: "bg-rose-600 text-white"
    },
    EXCUSED: {
        short: "E",
        label: "Excusé",
        className: "bg-sky-500 text-white"
    }
};
function stageRequests(live) {
    var _live_roster;
    const students = ((_live_roster = live.roster) !== null && _live_roster !== void 0 ? _live_roster : []).flatMap((r)=>r.handRaisedAt && !r.canSpeak ? [
            {
                key: r.studentId,
                name: r.name,
                image: r.image,
                detail: r.className,
                handRaisedAt: r.handRaisedAt,
                canJoin: Boolean(r.userId),
                action: {
                    action: "speak",
                    studentId: r.studentId
                }
            }
        ] : []);
    var _live_guests;
    const guests = ((_live_guests = live.guests) !== null && _live_guests !== void 0 ? _live_guests : []).flatMap((g)=>g.handRaisedAt && !g.canSpeak ? [
            {
                key: g.userId,
                name: g.name,
                image: g.image,
                detail: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ONLINE_LIVE_GUEST_ROLE_LABEL"][g.role].one, " invité(e)"),
                handRaisedAt: g.handRaisedAt,
                canJoin: true,
                action: {
                    action: "speak_guest",
                    userId: g.userId
                }
            }
        ] : []);
    return [
        ...students,
        ...guests
    ].sort((a, b)=>a.handRaisedAt.localeCompare(b.handRaisedAt));
}
/** « 12/30 élèves présents · 3/5 invités », selon le public du live. */ function attendanceSummary(live) {
    return [
        live.studentCount > 0 || live.guestCount === 0 ? "".concat(live.presentCount, "/").concat(live.studentCount, " élèves présents") : null,
        live.guestCount > 0 ? "".concat(live.guestJoinedCount, "/").concat(live.guestCount, " invités ont rejoint") : null
    ].filter(Boolean).join(" · ");
}
function formatClock(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const h = Math.floor(s / 3600);
    const m = Math.floor(s % 3600 / 60);
    const sec = s % 60;
    const pad = (n)=>String(n).padStart(2, "0");
    return h > 0 ? "".concat(h, ":").concat(pad(m), ":").concat(pad(sec)) : "".concat(pad(m), ":").concat(pad(sec));
}
async function postAction(liveId, body) {
    const res = await fetch("/api/online-live/".concat(liveId), {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(body)
    });
    const data = await res.json().catch(()=>({}));
    return {
        ok: res.ok,
        data
    };
}
/** Chrono du live : seul ce petit composant se re-rend chaque seconde. */ function LiveClock(param) {
    let { startedAt } = param;
    _s();
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "LiveClock.useState": ()=>Date.now()
    }["LiveClock.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveClock.useEffect": ()=>{
            const tick = window.setInterval({
                "LiveClock.useEffect.tick": ()=>setNow(Date.now())
            }["LiveClock.useEffect.tick"], 1000);
            return ({
                "LiveClock.useEffect": ()=>window.clearInterval(tick)
            })["LiveClock.useEffect"];
        }
    }["LiveClock.useEffect"], []);
    const elapsed = startedAt ? (now - new Date(startedAt).getTime()) / 1000 : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: formatClock(elapsed)
    }, void 0, false);
}
_s(LiveClock, "2IU6yg86GfAIPaiHfn+vZjj7R4s=");
_c = LiveClock;
function LiveRoom(param) {
    let { liveId, myUserId, backHref, initial, autoStart } = param;
    var _initial_me, _live_me, _live_me1, _live_me2, _live_me3, _live_me4, _live_me5, _live_me6;
    _s1();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [live, setLive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initial);
    const [chat, setChat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [chatVisible, setChatVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [rosterOpen, setRosterOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [guestsOpen, setGuestsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [filtersOpen, setFiltersOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [endOpen, setEndOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [fullscreen, setFullscreen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [floating, setFloating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [notifyOnStart, setNotifyOnStart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // Calculé après hydratation (navigator absent côté serveur).
    const [canShareScreen, setCanShareScreen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const autoStartDone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    var _initial_me_canSpeak;
    const prevCanSpeak = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])((_initial_me_canSpeak = (_initial_me = initial.me) === null || _initial_me === void 0 ? void 0 : _initial_me.canSpeak) !== null && _initial_me_canSpeak !== void 0 ? _initial_me_canSpeak : false);
    const wasOnStage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const isManage = live.canManage;
    const isLive = live.status === "LIVE";
    const ended = live.status === "ENDED" || live.status === "CANCELLED";
    const endLabel = live.kind === "COURSE" ? "Terminer le cours" : "Terminer la réunion";
    const hostLabel = live.kind === "COURSE" ? "l’enseignant" : "l’animateur";
    const audienceLabel = live.classes.map((c)=>c.name).join(", ") || "Sur invitation";
    const isGuest = ((_live_me = live.me) === null || _live_me === void 0 ? void 0 : _live_me.as) === "guest";
    /* ---------- état serveur (polling + sync LiveKit) ---------- */ // ETag : le serveur répond 304 si rien n'a changé (ni corps, ni re-rendu).
    const etagRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const refreshing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const refresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LiveRoom.useCallback[refresh]": ()=>{
            // Appels rapprochés (polling + signal de l'enseignant) : un seul à la fois.
            if (refreshing.current) return refreshing.current;
            const run = ({
                "LiveRoom.useCallback[refresh].run": async ()=>{
                    try {
                        const res = await fetch("/api/online-live/".concat(liveId), {
                            cache: "no-store",
                            headers: etagRef.current ? {
                                "if-none-match": etagRef.current
                            } : undefined
                        });
                        if (res.status === 403) {
                            // Invitation retirée pendant le live.
                            const data = await res.json().catch({
                                "LiveRoom.useCallback[refresh].run": ()=>({})
                            }["LiveRoom.useCallback[refresh].run"]);
                            var _data_error;
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error((_data_error = data.error) !== null && _data_error !== void 0 ? _data_error : "Vous n’avez plus accès à ce live.", {
                                id: "online-live-access"
                            });
                            router.replace(backHref);
                            return;
                        }
                        if (res.status === 304 || !res.ok) return;
                        const next = await res.json();
                        etagRef.current = res.headers.get("etag");
                        setLive(next);
                    } catch (e) {
                    /* réseau : prochain tour */ } finally{
                        refreshing.current = null;
                    }
                }
            })["LiveRoom.useCallback[refresh].run"]();
            refreshing.current = run;
            return run;
        }
    }["LiveRoom.useCallback[refresh]"], [
        liveId,
        router,
        backHref
    ]);
    // Élèves : 5 s (les changements de l'enseignant arrivent tout de suite par
    // le signal LiveKit) ; enseignant : 3 s. Départ décalé au hasard pour que
    // les élèves d'une classe n'interrogent pas le serveur au même instant.
    const pollMs = live.canManage ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ONLINE_LIVE_POLL_MS"] : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ONLINE_LIVE_STUDENT_POLL_MS"];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveRoom.useEffect": ()=>{
            let interval;
            const start = window.setTimeout({
                "LiveRoom.useEffect.start": ()=>{
                    interval = window.setInterval({
                        "LiveRoom.useEffect.start": ()=>{
                            if (!document.hidden) void refresh();
                        }
                    }["LiveRoom.useEffect.start"], pollMs);
                }
            }["LiveRoom.useEffect.start"], Math.random() * pollMs);
            const onVisible = {
                "LiveRoom.useEffect.onVisible": ()=>{
                    if (!document.hidden) void refresh();
                }
            }["LiveRoom.useEffect.onVisible"];
            document.addEventListener("visibilitychange", onVisible);
            return ({
                "LiveRoom.useEffect": ()=>{
                    window.clearTimeout(start);
                    if (interval) window.clearInterval(interval);
                    document.removeEventListener("visibilitychange", onVisible);
                }
            })["LiveRoom.useEffect"];
        }
    }["LiveRoom.useEffect"], [
        refresh,
        pollMs
    ]);
    // Signal « l'état a changé » envoyé à toute la salle : chaque élève relit
    // après un petit délai aléatoire, pour étaler les appels au serveur.
    const syncTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scheduleSyncRefresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LiveRoom.useCallback[scheduleSyncRefresh]": ()=>{
            if (syncTimer.current != null) return;
            syncTimer.current = window.setTimeout({
                "LiveRoom.useCallback[scheduleSyncRefresh]": ()=>{
                    syncTimer.current = null;
                    void refresh();
                }
            }["LiveRoom.useCallback[scheduleSyncRefresh]"], live.canManage ? 0 : 150 + Math.random() * 1_350);
        }
    }["LiveRoom.useCallback[scheduleSyncRefresh]"], [
        refresh,
        live.canManage
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveRoom.useEffect": ()=>({
                "LiveRoom.useEffect": ()=>{
                    if (syncTimer.current != null) window.clearTimeout(syncTimer.current);
                }
            })["LiveRoom.useEffect"]
    }["LiveRoom.useEffect"], []);
    /* ---------- réactions flottantes ---------- */ const spawnReaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LiveRoom.useCallback[spawnReaction]": (emoji)=>{
            const id = "".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 7));
            setFloating({
                "LiveRoom.useCallback[spawnReaction]": (cur)=>[
                        ...cur.slice(-24),
                        {
                            id,
                            emoji,
                            left: 8 + Math.random() * 30
                        }
                    ]
            }["LiveRoom.useCallback[spawnReaction]"]);
            window.setTimeout({
                "LiveRoom.useCallback[spawnReaction]": ()=>setFloating({
                        "LiveRoom.useCallback[spawnReaction]": (cur)=>cur.filter({
                                "LiveRoom.useCallback[spawnReaction]": (r)=>r.id !== id
                            }["LiveRoom.useCallback[spawnReaction]"])
                    }["LiveRoom.useCallback[spawnReaction]"])
            }["LiveRoom.useCallback[spawnReaction]"], 2600);
        }
    }["LiveRoom.useCallback[spawnReaction]"], []);
    /* ---------- LiveKit ---------- */ const room = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$use$2d$online$2d$live$2d$room$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOnlineLiveRoom"])({
        liveId,
        enabled: isLive,
        autoPublish: isManage && live.host.userId === myUserId,
        onReaction: {
            "LiveRoom.useOnlineLiveRoom[room]": (emoji)=>spawnReaction(emoji)
        }["LiveRoom.useOnlineLiveRoom[room]"],
        onSync: scheduleSyncRefresh
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveRoom.useEffect": ()=>{
            setCanShareScreen(room.screenShareSupported);
        }
    }["LiveRoom.useEffect"], [
        room.screenShareSupported
    ]);
    /* ---------- présence (élève, invité) : ping + départ ---------- */ // Un administrateur invité gère le live, mais sa venue est aussi relevée.
    const tracksPresence = !isManage || isGuest;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveRoom.useEffect": ()=>{
            if (!tracksPresence || !isLive) return;
            const ping = {
                "LiveRoom.useEffect.ping": ()=>void postAction(liveId, {
                        action: "ping"
                    })
            }["LiveRoom.useEffect.ping"];
            ping();
            const timer = window.setInterval(ping, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ONLINE_LIVE_PING_MS"]);
            const leave = {
                "LiveRoom.useEffect.leave": ()=>{
                    var _navigator_sendBeacon, _navigator;
                    (_navigator_sendBeacon = (_navigator = navigator).sendBeacon) === null || _navigator_sendBeacon === void 0 ? void 0 : _navigator_sendBeacon.call(_navigator, "/api/online-live/".concat(liveId), new Blob([
                        JSON.stringify({
                            action: "leave"
                        })
                    ], {
                        type: "application/json"
                    }));
                }
            }["LiveRoom.useEffect.leave"];
            window.addEventListener("pagehide", leave);
            return ({
                "LiveRoom.useEffect": ()=>{
                    window.clearInterval(timer);
                    window.removeEventListener("pagehide", leave);
                    leave();
                }
            })["LiveRoom.useEffect"];
        }
    }["LiveRoom.useEffect"], [
        tracksPresence,
        isLive,
        liveId
    ]);
    /* ---------- le participant monte / descend de scène ---------- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveRoom.useEffect": ()=>{
            var _live_me;
            var _live_me_canSpeak;
            const can = (_live_me_canSpeak = (_live_me = live.me) === null || _live_me === void 0 ? void 0 : _live_me.canSpeak) !== null && _live_me_canSpeak !== void 0 ? _live_me_canSpeak : false;
            if (can && !prevCanSpeak.current) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Vous êtes sur scène : tout le monde vous voit et vous entend.");
            } else if (!can && prevCanSpeak.current) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].message("Vous êtes redescendu de scène.");
            }
            prevCanSpeak.current = can;
        }
    }["LiveRoom.useEffect"], [
        (_live_me1 = live.me) === null || _live_me1 === void 0 ? void 0 : _live_me1.canSpeak
    ]);
    const amSpeaker = !isManage && Boolean((_live_me2 = live.me) === null || _live_me2 === void 0 ? void 0 : _live_me2.canSpeak) && room.canPublish;
    // Droit LiveKit reçu → caméra + micro automatiquement (comme une montée ShipShop).
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveRoom.useEffect": ()=>{
            if (amSpeaker && !wasOnStage.current) void room.goOnStage();
            wasOnStage.current = amSpeaker;
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["LiveRoom.useEffect"], [
        amSpeaker
    ]);
    /* ---------- plein écran ---------- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveRoom.useEffect": ()=>{
            const onChange = {
                "LiveRoom.useEffect.onChange": ()=>setFullscreen(Boolean(document.fullscreenElement))
            }["LiveRoom.useEffect.onChange"];
            document.addEventListener("fullscreenchange", onChange);
            return ({
                "LiveRoom.useEffect": ()=>document.removeEventListener("fullscreenchange", onChange)
            })["LiveRoom.useEffect"];
        }
    }["LiveRoom.useEffect"], []);
    const toggleFullscreen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LiveRoom.useCallback[toggleFullscreen]": async ()=>{
            try {
                var _containerRef_current;
                if (document.fullscreenElement) await document.exitFullscreen();
                else await ((_containerRef_current = containerRef.current) === null || _containerRef_current === void 0 ? void 0 : _containerRef_current.requestFullscreen());
            } catch (e) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].message("Plein écran indisponible sur cet appareil.");
            }
        }
    }["LiveRoom.useCallback[toggleFullscreen]"], []);
    const enterFullscreen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LiveRoom.useCallback[enterFullscreen]": ()=>{
            var _containerRef_current_requestFullscreen, _containerRef_current;
            if (document.fullscreenElement) return;
            (_containerRef_current = containerRef.current) === null || _containerRef_current === void 0 ? void 0 : (_containerRef_current_requestFullscreen = _containerRef_current.requestFullscreen) === null || _containerRef_current_requestFullscreen === void 0 ? void 0 : _containerRef_current_requestFullscreen.call(_containerRef_current).catch({
                "LiveRoom.useCallback[enterFullscreen]": ()=>{}
            }["LiveRoom.useCallback[enterFullscreen]"]);
        }
    }["LiveRoom.useCallback[enterFullscreen]"], []);
    /* ---------- actions ---------- */ const act = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LiveRoom.useCallback[act]": async (body, okMessage)=>{
            setBusy(true);
            try {
                const { ok, data } = await postAction(liveId, body);
                if (!ok) {
                    var _data_error;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error((_data_error = data.error) !== null && _data_error !== void 0 ? _data_error : "Action impossible.");
                    return false;
                }
                if (okMessage) __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success(okMessage);
                await refresh();
                room.broadcastSync();
                return true;
            } finally{
                setBusy(false);
            }
        }
    }["LiveRoom.useCallback[act]"], [
        liveId,
        refresh,
        room
    ]);
    const startLive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LiveRoom.useCallback[startLive]": ()=>act({
                action: "start",
                notify: notifyOnStart
            }, notifyOnStart ? "Live démarré — participants alertés." : "Live démarré.")
    }["LiveRoom.useCallback[startLive]"], [
        act,
        notifyOnStart
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LiveRoom.useEffect": ()=>{
            if (autoStart && isManage && live.status === "SCHEDULED" && !autoStartDone.current) {
                autoStartDone.current = true;
                void startLive();
                router.replace(window.location.pathname);
            }
        }
    }["LiveRoom.useEffect"], [
        autoStart,
        isManage,
        live.status,
        router,
        startLive
    ]);
    const sendChat = async ()=>{
        const body = chat.trim();
        if (!body) return;
        setChat("");
        const ok = await act({
            action: "chat",
            body
        });
        if (!ok) setChat(body);
    };
    /** Reporte la présence du live dans le registre officiel de la classe. */ const validateRegister = async ()=>{
        var _live_roster;
        const absents = ((_live_roster = live.roster) !== null && _live_roster !== void 0 ? _live_roster : []).filter((r)=>r.status === "ABSENT").length;
        const message = [
            live.registerSyncedAt ? "Revalider la présence dans le registre ? (les lignes déjà enregistrées seront mises à jour)" : "Enregistrer la présence de ce live dans le registre de la classe ?",
            absents > 0 ? "\n".concat(absents, " élève(s) seront enregistrés ABSENTS : un dossier d’absence sera ouvert et leurs parents notifiés.") : ""
        ].join("");
        if (!window.confirm(message)) return;
        setBusy(true);
        try {
            var _data_skippedClasses;
            const { ok, data } = await postAction(liveId, {
                action: "register"
            });
            if (!ok) {
                var _data_error;
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error((_data_error = data.error) !== null && _data_error !== void 0 ? _data_error : "Validation impossible.");
                return;
            }
            var _data_students, _data_absents;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Registre validé : ".concat((_data_students = data.students) !== null && _data_students !== void 0 ? _data_students : 0, " élève(s), ").concat((_data_absents = data.absents) !== null && _data_absents !== void 0 ? _data_absents : 0, " absent(s)."));
            if ((_data_skippedClasses = data.skippedClasses) === null || _data_skippedClasses === void 0 ? void 0 : _data_skippedClasses.length) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].warning("Sans affectation pour ce cours, ignorée(s) : ".concat(data.skippedClasses.join(", ")));
            }
            await refresh();
        } finally{
            setBusy(false);
        }
    };
    const sendReaction = (emoji)=>{
        spawnReaction(emoji);
        room.sendReaction(emoji);
    };
    const shareScreen = ()=>{
        if (!canShareScreen) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].message("Partage d’écran indisponible ici : utilisez Chrome, Edge ou Firefox sur ordinateur.");
            return;
        }
        // L'hôte partage aussi le son de l'onglet (vidéo, audio de cours).
        void room.toggleScreen(isManage);
    };
    const pickFilter = (filter)=>{
        setLive((cur)=>({
                ...cur,
                videoFilter: filter.id
            }));
        void act({
            action: "settings",
            videoFilter: filter.id
        });
    };
    const toggleStageRequests = ()=>void act({
            action: "settings",
            stageRequestsEnabled: !live.stageRequestsEnabled
        }, live.stageRequestsEnabled ? "Demandes de montée fermées." : "Les participants peuvent demander à monter.");
    const inviteGuests = (guests, notify)=>act({
            action: "invite",
            guests: guests.map((g)=>({
                    userId: g.userId,
                    role: g.role
                })),
            notify
        }, notify ? "Invitations envoyées." : "Invités ajoutés.");
    const removeGuest = (guest)=>{
        if (!window.confirm("Retirer ".concat(guest.name, " de la liste des invités ?"))) return;
        void act({
            action: "uninvite",
            userId: guest.userId
        }, "Invitation retirée.");
    };
    const leaveStageNow = async ()=>{
        await room.stopAllMedia();
        await act({
            action: "leave_stage"
        });
    };
    const endForEveryone = async ()=>{
        const ok = await act({
            action: "end"
        }, live.kind === "COURSE" ? "Cours terminé pour tous." : "Réunion terminée pour tous.");
        if (ok) {
            setEndOpen(false);
            if (document.fullscreenElement) void document.exitFullscreen().catch(()=>{});
        }
    };
    /* ---------- rendu ---------- */ const tiles = room.tiles;
    var _tiles_find;
    const hostTile = (_tiles_find = tiles.find((t)=>t.identity === live.host.userId)) !== null && _tiles_find !== void 0 ? _tiles_find : tiles.find((t)=>t.isHost);
    var _ref;
    // Partage d'écran : celui de l'hôte d'abord, sinon celui d'un élève sur scène.
    const screenTile = (_ref = (hostTile === null || hostTile === void 0 ? void 0 : hostTile.screen) ? hostTile : undefined) !== null && _ref !== void 0 ? _ref : tiles.find((t)=>t.screen);
    var _ref1;
    const mainTile = (_ref1 = screenTile !== null && screenTile !== void 0 ? screenTile : hostTile) !== null && _ref1 !== void 0 ? _ref1 : null;
    const mainIsScreen = Boolean(screenTile);
    const sideTiles = tiles.filter((t)=>t !== mainTile || Boolean(mainIsScreen && t.camera));
    const videoFilter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$video$2d$filters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findOnlineLiveVideoFilter"])(live.videoFilter);
    const canUseMedia = isManage || amSpeaker;
    const notReported = !isManage && isLive && ((_live_me3 = live.me) === null || _live_me3 === void 0 ? void 0 : _live_me3.as) === "student" && !live.me.selfReportedAt;
    const myHand = Boolean((_live_me4 = live.me) === null || _live_me4 === void 0 ? void 0 : _live_me4.handRaisedAt);
    const requests = stageRequests(live);
    const hasBar = isLive && canUseMedia;
    var _room_error;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "fixed inset-0 z-[100] overflow-hidden bg-black text-white select-none",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: "\n        @keyframes ol-float {\n          0% { transform: translateY(0) scale(.6); opacity: 0 }\n          12% { opacity: 1; transform: translateY(-20px) scale(1.15) }\n          100% { transform: translateY(-62vh) scale(1); opacity: 0 }\n        }\n        .ol-float { animation: ol-float 2.5s ease-out forwards }\n      "
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 563,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                children: [
                    isLive && mainTile ? mainIsScreen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StreamVideo, {
                        stream: mainTile.screen,
                        contain: true
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 576,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StreamVideo, {
                        stream: mainTile.camera,
                        mirror: mainTile.isLocal,
                        filter: mainTile.isHost || mainTile === hostTile ? videoFilter : null
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 578,
                        columnNumber: 13
                    }, this) : null,
                    isLive && mainTile && !mainIsScreen && !mainTile.camera ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-slate-900 to-black",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$live$2d$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                name: live.host.name,
                                image: live.host.image,
                                size: "size-20"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 588,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-semibold",
                                children: mainTile.isLocal ? "Votre caméra est coupée" : "Caméra de ".concat(hostLabel, " coupée")
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 589,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-white/60",
                                children: mainTile.micOn ? "Le son reste actif" : "Micro coupé"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 594,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 587,
                        columnNumber: 11
                    }, this) : null,
                    isLive && mainIsScreen && screenTile ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute left-1/2 top-[4.2rem] z-[16] hidden -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold sm:inline-flex",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconScreenShare$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconScreenShare$3e$__["IconScreenShare"], {
                                className: "size-3.5"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 602,
                                columnNumber: 13
                            }, this),
                            "Écran de ",
                            screenTile.isLocal ? "vous" : screenTile.name
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 601,
                        columnNumber: 11
                    }, this) : null,
                    isLive && !mainTile ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-full flex-col items-center justify-center gap-3 px-6 text-center",
                        children: room.state === "failed" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconWifiOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconWifiOff$3e$__["IconWifiOff"], {
                                    className: "size-10 text-white/70"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 611,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-semibold",
                                    children: (_room_error = room.error) !== null && _room_error !== void 0 ? _room_error : "Connexion vidéo perdue."
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 612,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: room.retry,
                                    className: "inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconRefresh$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconRefresh$3e$__["IconRefresh"], {
                                            className: "size-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 620,
                                            columnNumber: 19
                                        }, this),
                                        " Réessayer"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 615,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBroadcast$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBroadcast$3e$__["IconBroadcast"], {
                                    className: "size-10 animate-pulse text-white/70"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 625,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-semibold",
                                    children: room.state === "connecting" || room.state === "idle" ? "Connexion au live…" : isManage ? "Activez votre caméra ou partagez votre écran pour diffuser." : "En attente de ".concat(hostLabel, "…")
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 626,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 608,
                        columnNumber: 11
                    }, this) : null,
                    isLive && sideTiles.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute right-3 top-[4.5rem] z-[15] flex max-h-[50%] flex-col gap-2 overflow-y-auto [scrollbar-width:none]",
                        children: sideTiles.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SideTile, {
                                tile: t,
                                filter: t === hostTile ? videoFilter : null
                            }, t.identity, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 642,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 640,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 573,
                columnNumber: 7
            }, this),
            live.status === "SCHEDULED" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-slate-900 to-black px-6 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "grid size-16 place-items-center rounded-full bg-white/10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBroadcast$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBroadcast$3e$__["IconBroadcast"], {
                            className: "size-8"
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 656,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 655,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xl font-extrabold",
                                children: live.title
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 659,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-sm text-white/65",
                                children: [
                                    live.courseName ? "".concat(live.courseName, " · ") : "",
                                    audienceLabel
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 660,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-sm text-white/80",
                                children: [
                                    "Prévu le",
                                    " ",
                                    new Intl.DateTimeFormat("fr-FR", {
                                        dateStyle: "full",
                                        timeStyle: "short"
                                    }).format(new Date(live.scheduledAt))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 664,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 658,
                        columnNumber: 11
                    }, this),
                    isManage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "flex items-center gap-2 text-sm text-white/80",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: notifyOnStart,
                                        onChange: (e)=>setNotifyOnStart(e.target.checked),
                                        className: "size-4 accent-emerald-500"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 675,
                                        columnNumber: 17
                                    }, this),
                                    "Alerter les participants au démarrage"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 674,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: busy,
                                onClick: ()=>{
                                    enterFullscreen();
                                    void startLive();
                                },
                                className: "inline-flex min-h-12 items-center gap-2 rounded-full bg-red-600 px-6 text-base font-bold transition active:scale-95 disabled:opacity-60",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBroadcast$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBroadcast$3e$__["IconBroadcast"], {
                                        className: "size-5"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 692,
                                        columnNumber: 17
                                    }, this),
                                    " Démarrer le live"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 683,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setGuestsOpen(true),
                                className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-semibold",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsersGroup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsersGroup$3e$__["IconUsersGroup"], {
                                        className: "size-4"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 699,
                                        columnNumber: 17
                                    }, this),
                                    live.guestCount > 0 ? "Invités (".concat(live.guestCount, ")") : "Inviter"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 694,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-white/50",
                                children: [
                                    [
                                        live.studentCount > 0 ? "".concat(live.studentCount, " élève(s)") : null,
                                        live.guestCount > 0 ? "".concat(live.guestCount, " invité(s)") : null
                                    ].filter(Boolean).join(" et ") || "Personne",
                                    " ",
                                    "attendu(s)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 702,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 673,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "max-w-sm text-sm text-white/70",
                        children: "Le live n’a pas encore commencé. Cette page s’actualise toute seule : restez ici, vous serez connecté dès le démarrage."
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 713,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 654,
                columnNumber: 9
            }, this) : null,
            ended ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-[35] flex flex-col items-center justify-center gap-3 bg-black/85 px-6 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBroadcast$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBroadcast$3e$__["IconBroadcast"], {
                        className: "size-10 text-white/50"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 724,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xl font-extrabold",
                        children: live.status === "CANCELLED" ? "Live annulé" : live.kind === "COURSE" ? "Cours terminé" : "Réunion terminée"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 725,
                        columnNumber: 11
                    }, this),
                    isManage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-white/75",
                                children: attendanceSummary(live)
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 734,
                                columnNumber: 15
                            }, this),
                            live.studentCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setRosterOpen(true),
                                className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-semibold",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUserCheck$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUserCheck$3e$__["IconUserCheck"], {
                                        className: "size-4"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 741,
                                        columnNumber: 19
                                    }, this),
                                    " Voir / corriger la présence"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 736,
                                columnNumber: 17
                            }, this) : null,
                            live.guestCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setGuestsOpen(true),
                                className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-semibold",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsersGroup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsersGroup$3e$__["IconUsersGroup"], {
                                        className: "size-4"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 750,
                                        columnNumber: 19
                                    }, this),
                                    " Voir les invités"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 745,
                                columnNumber: 17
                            }, this) : null,
                            live.canSyncRegister ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RegisterButton, {
                                busy: busy,
                                syncedAt: live.registerSyncedAt,
                                onClick: ()=>void validateRegister()
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 754,
                                columnNumber: 17
                            }, this) : null
                        ]
                    }, void 0, true) : ((_live_me5 = live.me) === null || _live_me5 === void 0 ? void 0 : _live_me5.status) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-white/75",
                        children: [
                            "Votre présence : ",
                            STATUS_META[live.me.status].label
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 762,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: backHref,
                        className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconArrowLeft$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconArrowLeft$3e$__["IconArrowLeft"], {
                                className: "size-4"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 770,
                                columnNumber: 13
                            }, this),
                            " Retour aux cours en ligne"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 766,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 723,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-x-0 top-0 z-30 bg-gradient-to-b from-black/70 via-black/25 to-transparent px-3 pb-10 pt-[max(0.6rem,env(safe-area-inset-top))]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pointer-events-auto flex items-center gap-2",
                    children: [
                        isManage && isLive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            disabled: busy,
                            onClick: ()=>setEndOpen(true),
                            className: "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#E11D48] px-3.5 text-[13px] font-extrabold shadow-lg active:scale-95 disabled:opacity-60",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconPlayerStopFilled$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconPlayerStopFilled$3e$__["IconPlayerStopFilled"], {
                                    className: "size-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 786,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden sm:inline",
                                    children: endLabel
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 787,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "sm:hidden",
                                    children: "Terminer"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 788,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 780,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: backHref,
                            "aria-label": isLive ? "Quitter le live" : "Retour",
                            className: "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-black/55 px-3.5 text-[13px] font-bold backdrop-blur-sm active:scale-95",
                            children: [
                                isLive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconDoorExit$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconDoorExit$3e$__["IconDoorExit"], {
                                    className: "size-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 796,
                                    columnNumber: 25
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconArrowLeft$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconArrowLeft$3e$__["IconArrowLeft"], {
                                    className: "size-4"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 796,
                                    columnNumber: 63
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden sm:inline",
                                    children: isLive ? "Quitter le live" : "Retour"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 797,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 791,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ml-1 flex min-w-0 flex-1 items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$live$2d$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                    name: live.host.name,
                                    image: live.host.image
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 802,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "truncate text-[14px] font-extrabold",
                                            children: live.title
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 804,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "truncate text-[11px] text-white/65",
                                            children: [
                                                live.host.name,
                                                live.courseName ? " · ".concat(live.courseName) : "",
                                                " · ",
                                                audienceLabel
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 805,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 803,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 801,
                            columnNumber: 11
                        }, this),
                        isLive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-[10px] font-extrabold tracking-wide",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "size-1.5 animate-pulse rounded-full bg-white"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 817,
                                            columnNumber: 17
                                        }, this),
                                        "LIVE"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 816,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden items-center gap-1 rounded-full bg-black/45 px-2 py-1 text-[11px] font-bold tabular-nums sm:inline-flex",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconClock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconClock$3e$__["IconClock"], {
                                            className: "size-3"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 821,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveClock, {
                                            startedAt: live.startedAt
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 822,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 820,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1 rounded-full bg-black/45 px-2 py-1 text-[11px] font-bold tabular-nums",
                                    title: "Participants connectés",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconEye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconEye$3e$__["IconEye"], {
                                            className: "size-3"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 828,
                                            columnNumber: 17
                                        }, this),
                                        live.onlineCount
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 824,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>void toggleFullscreen(),
                            className: "grid size-9 shrink-0 place-items-center rounded-full bg-black/45",
                            "aria-label": fullscreen ? "Quitter le plein écran" : "Plein écran",
                            children: fullscreen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMinimize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMinimize$3e$__["IconMinimize"], {
                                className: "size-4"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 840,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMaximize$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMaximize$3e$__["IconMaximize"], {
                                className: "size-4"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 842,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 833,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                    lineNumber: 777,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 776,
                columnNumber: 7
            }, this),
            isLive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-x-0 top-[4.4rem] z-[32] flex flex-col items-center gap-2 px-3",
                children: [
                    room.needsAudioUnlock ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>void room.unlockAudio(),
                        className: "pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black shadow-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconVolume$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconVolume$3e$__["IconVolume"], {
                                className: "size-4"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 857,
                                columnNumber: 15
                            }, this),
                            " Activer le son"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 852,
                        columnNumber: 13
                    }, this) : null,
                    room.screenOn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-auto inline-flex items-center gap-2 rounded-full bg-emerald-600 py-1.5 pl-3 pr-1.5 text-[12px] font-bold shadow-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconScreenShare$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconScreenShare$3e$__["IconScreenShare"], {
                                className: "size-4"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 863,
                                columnNumber: 15
                            }, this),
                            "Vous partagez votre écran",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>void room.toggleScreen(),
                                className: "rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-extrabold",
                                children: "Arrêter"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 865,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 862,
                        columnNumber: 13
                    }, this) : null,
                    notReported ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: busy,
                        onClick: ()=>void act({
                                action: "present"
                            }, "Présence signalée ✔"),
                        className: "pointer-events-auto inline-flex animate-bounce items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_8px_30px_rgba(16,185,129,0.45)] active:scale-95 disabled:opacity-60",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUserCheck$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUserCheck$3e$__["IconUserCheck"], {
                                className: "size-5"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 882,
                                columnNumber: 15
                            }, this),
                            " Je suis présent"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 876,
                        columnNumber: 13
                    }, this) : null,
                    !isManage && !amSpeaker && live.stageRequestsEnabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: busy,
                        onClick: ()=>void act({
                                action: "hand",
                                raised: !myHand
                            }, myHand ? "Demande annulée." : "Demande envoyée à ".concat(hostLabel, " ✋")),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("pointer-events-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-extrabold shadow-xl active:scale-95 disabled:opacity-60", myHand ? "bg-amber-400 text-black" : "bg-white text-black"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconStairsUp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconStairsUp$3e$__["IconStairsUp"], {
                                className: "size-4"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 901,
                                columnNumber: 15
                            }, this),
                            myHand ? "Demande envoyée · Annuler" : isGuest ? "Demander la parole" : "Demander à monter pour répondre"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 887,
                        columnNumber: 13
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 850,
                columnNumber: 9
            }, this) : null,
            !isManage && isLive && ((_live_me6 = live.me) === null || _live_me6 === void 0 ? void 0 : _live_me6.status) && live.me.selfReportedAt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute left-3 top-[4.4rem] z-[31] inline-flex items-center gap-1 rounded-full bg-emerald-500/85 px-2.5 py-1 text-[11px] font-bold",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconCheck$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconCheck$3e$__["IconCheck"], {
                        className: "size-3"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 914,
                        columnNumber: 11
                    }, this),
                    " ",
                    STATUS_META[live.me.status].label
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 913,
                columnNumber: 9
            }, this) : null,
            isManage && isLive && requests.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StageRequestsCard, {
                requests: requests,
                busy: busy,
                onStage: live.onStageCount,
                stageOpen: live.stageRequestsEnabled,
                onAccept: (request)=>void act({
                        ...request.action,
                        canSpeak: true
                    }, "".concat(request.name, " est sur scène.")),
                onRefuse: (request)=>void act({
                        ...request.action,
                        canSpeak: false
                    })
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 920,
                columnNumber: 9
            }, this) : null,
            room.error && isLive && mainTile ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("absolute left-1/2 z-[31] -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-[11px] text-amber-200", hasBar ? "bottom-[6.5rem]" : "bottom-28"),
                children: room.error
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 936,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute bottom-24 right-4 z-[45] h-[65vh] w-24",
                children: floating.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ol-float absolute bottom-0 text-3xl",
                        style: {
                            left: "".concat(r.left, "px")
                        },
                        children: r.emoji
                    }, r.id, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 949,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 947,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-x-0 bottom-0 z-[14] h-56 bg-gradient-to-t from-black/70 to-transparent"
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 959,
                columnNumber: 7
            }, this),
            isLive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("pointer-events-none absolute inset-x-0 bottom-0 z-[20] flex flex-col justify-end gap-2 px-3 pr-[4.25rem]", hasBar ? "pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-[max(0.6rem,env(safe-area-inset-bottom))] lg:pr-[4.25rem]" : "pb-[max(0.6rem,env(safe-area-inset-bottom))]"),
                children: [
                    chatVisible ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChatFeed, {
                        messages: live.messages,
                        myUserId: myUserId,
                        hostTag: live.kind === "COURSE" ? "Enseignant" : "Animateur"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 972,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-auto flex w-full max-w-md items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": chatVisible ? "Masquer le chat" : "Afficher le chat",
                                onClick: ()=>setChatVisible((v)=>!v),
                                className: "grid size-11 shrink-0 place-items-center rounded-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMessageCircle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMessageCircle$3e$__["IconMessageCircle"], {
                                    className: "size-5"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 985,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 979,
                                columnNumber: 13
                            }, this),
                            live.chatEnabled || isManage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-2xl bg-white/12 px-3 backdrop-blur-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        value: chat,
                                        maxLength: 500,
                                        onChange: (e)=>setChat(e.target.value),
                                        placeholder: isManage ? "Écrire à tous…" : "Poser une question…",
                                        enterKeyHint: "send",
                                        autoComplete: "off",
                                        className: "h-11 min-w-0 flex-1 border-0 bg-transparent text-[15px] text-white outline-none placeholder:text-white/45",
                                        onKeyDown: (e)=>{
                                            if (e.key === "Enter") void sendChat();
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 989,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-label": "Envoyer",
                                        disabled: !chat.trim(),
                                        onClick: ()=>void sendChat(),
                                        className: "grid size-9 shrink-0 place-items-center text-emerald-400 disabled:opacity-40",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconSend$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconSend$3e$__["IconSend"], {
                                            className: "size-[18px]"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1008,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1001,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 988,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "flex min-h-12 flex-1 items-center rounded-2xl bg-white/8 px-3 text-[13px] text-white/55",
                                children: [
                                    "Commentaires fermés par ",
                                    hostLabel
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1012,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 978,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 963,
                columnNumber: 9
            }, this) : null,
            isLive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("absolute right-2.5 z-40 flex max-h-[62%] flex-col items-center gap-2.5 overflow-y-auto [scrollbar-width:none]", hasBar ? "bottom-[5.75rem]" : "bottom-[5.5rem]"),
                children: [
                    !isManage && !amSpeaker && !live.stageRequestsEnabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RailBtn, {
                        label: myHand ? "Baisser la main" : "Lever la main",
                        wait: myHand,
                        onClick: ()=>void act({
                                action: "hand",
                                raised: !myHand
                            }, myHand ? undefined : "Main levée ✋"),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconHandStop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconHandStop$3e$__["IconHandStop"], {
                            className: "size-5"
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1039,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1029,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center gap-1.5 rounded-full bg-black/45 px-1 py-1.5",
                        children: REACTIONS.map((emoji)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": "Réagir ".concat(emoji),
                                onClick: ()=>sendReaction(emoji),
                                className: "grid size-9 place-items-center rounded-full text-xl transition-transform active:scale-125",
                                children: emoji
                            }, emoji, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1044,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1042,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1022,
                columnNumber: 9
            }, this) : null,
            hasBar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-x-0 bottom-0 z-[42] flex justify-center px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))]",
                children: [
                    filtersOpen && isManage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterPicker, {
                        current: videoFilter.id,
                        onPick: pickFilter,
                        onClose: ()=>setFiltersOpen(false)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1062,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex max-w-full items-center gap-1 overflow-x-auto rounded-[22px] border border-white/10 bg-[#16161E]/90 p-1.5 shadow-2xl backdrop-blur-md [scrollbar-width:none]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                label: room.micOn ? "Micro" : "Micro coupé",
                                off: !room.micOn,
                                onClick: ()=>void room.toggleMic(),
                                children: room.micOn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMicrophone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMicrophone$3e$__["IconMicrophone"], {
                                    className: "size-5"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1075,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMicrophoneOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMicrophoneOff$3e$__["IconMicrophoneOff"], {
                                    className: "size-5"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1077,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1069,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                label: room.camOn ? "Caméra" : "Caméra coupée",
                                off: !room.camOn,
                                onClick: ()=>void room.toggleCam(),
                                children: room.camOn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconVideo$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconVideo$3e$__["IconVideo"], {
                                    className: "size-5"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1086,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconVideoOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconVideoOff$3e$__["IconVideoOff"], {
                                    className: "size-5"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1088,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1080,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                label: room.screenOn ? "Arrêter le partage" : "Partager l’écran",
                                active: room.screenOn,
                                accent: true,
                                disabled: !canShareScreen && !room.screenOn,
                                title: canShareScreen ? undefined : "Partage d’écran disponible sur ordinateur (Chrome, Edge, Firefox)",
                                onClick: ()=>room.screenOn ? void room.toggleScreen() : shareScreen(),
                                children: room.screenOn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconScreenShareOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconScreenShareOff$3e$__["IconScreenShareOff"], {
                                    className: "size-5"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1104,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconScreenShare$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconScreenShare$3e$__["IconScreenShare"], {
                                    className: "size-5"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1106,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1091,
                                columnNumber: 13
                            }, this),
                            isManage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                        label: videoFilter.id === "natural" ? "Filtres" : videoFilter.label,
                                        active: filtersOpen || videoFilter.id !== "natural",
                                        onClick: ()=>setFiltersOpen((v)=>!v),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconColorFilter$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconColorFilter$3e$__["IconColorFilter"], {
                                            className: "size-5"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1117,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1112,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                        label: live.stageRequestsEnabled ? "Montées ouvertes" : "Montées fermées",
                                        active: live.stageRequestsEnabled,
                                        badge: requests.length || undefined,
                                        disabled: busy,
                                        onClick: toggleStageRequests,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconStairsUp$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconStairsUp$3e$__["IconStairsUp"], {
                                            className: "size-5"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1126,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1119,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mx-0.5 h-8 w-px shrink-0 bg-white/10"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1128,
                                        columnNumber: 17
                                    }, this),
                                    live.classes.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                        label: "Présence ".concat(live.presentCount, "/").concat(live.studentCount),
                                        badge: requests.filter((r)=>r.action.action === "speak").length || undefined,
                                        onClick: ()=>setRosterOpen(true),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsers$3e$__["IconUsers"], {
                                            className: "size-5"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1138,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1130,
                                        columnNumber: 19
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                        label: live.guestCount > 0 ? "Invités ".concat(live.guestJoinedCount, "/").concat(live.guestCount) : "Inviter",
                                        badge: requests.filter((r)=>r.action.action === "speak_guest").length || undefined,
                                        onClick: ()=>setGuestsOpen(true),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUsersGroup$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUsersGroup$3e$__["IconUsersGroup"], {
                                            className: "size-5"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1153,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1141,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                        label: live.chatEnabled ? "Chat ouvert" : "Chat fermé",
                                        off: !live.chatEnabled,
                                        onClick: ()=>void act({
                                                action: "chat_enabled",
                                                enabled: !live.chatEnabled
                                            }),
                                        children: live.chatEnabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMessageCircle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMessageCircle$3e$__["IconMessageCircle"], {
                                            className: "size-5"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1163,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMessageCircleOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMessageCircleOff$3e$__["IconMessageCircleOff"], {
                                            className: "size-5"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1165,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1155,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                        label: "Alerter",
                                        onClick: ()=>{
                                            if (window.confirm("Renvoyer l’alerte à tous les participants ?")) {
                                                void act({
                                                    action: "notify"
                                                }, "Alerte envoyée.");
                                            }
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconBell$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconBell$3e$__["IconBell"], {
                                            className: "size-5"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1176,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1168,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mx-0.5 h-8 w-px shrink-0 bg-white/10"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1181,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CtrlBtn, {
                                        label: "Descendre de scène",
                                        danger: true,
                                        disabled: busy,
                                        onClick: ()=>void leaveStageNow(),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconArrowDown$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconArrowDown$3e$__["IconArrowDown"], {
                                            className: "size-5"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1188,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1182,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1068,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1060,
                columnNumber: 9
            }, this) : null,
            endOpen && isManage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-[70] grid place-items-center overflow-y-auto overscroll-contain bg-black/70 p-4",
                onClick: ()=>setEndOpen(false),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-labelledby": "live-end-title",
                    className: "w-[min(calc(100vw-2rem),36rem)] min-w-0 max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl border border-white/10 bg-[#16161E] p-5 shadow-2xl sm:p-6",
                    onClick: (e)=>e.stopPropagation(),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            id: "live-end-title",
                            className: "break-words text-lg font-extrabold",
                            children: [
                                endLabel,
                                " ?"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1209,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1 break-words text-sm text-white/65",
                            children: [
                                attendanceSummary(live),
                                " · ",
                                live.onlineCount,
                                " en ligne. Terminer déconnecte tout le monde",
                                live.canSyncRegister ? " ; vous pourrez ensuite valider la présence dans le registre." : "."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1212,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-5 flex flex-col gap-2 sm:flex-row-reverse sm:flex-wrap",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    disabled: busy,
                                    onClick: ()=>void endForEveryone(),
                                    className: "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-[#E11D48] px-4 text-sm font-extrabold disabled:opacity-60 sm:flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconPlayerStopFilled$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconPlayerStopFilled$3e$__["IconPlayerStopFilled"], {
                                            className: "size-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1226,
                                            columnNumber: 17
                                        }, this),
                                        " Terminer pour tous"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1220,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>router.push(backHref),
                                    className: "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 text-sm font-bold sm:flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconDoorExit$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconDoorExit$3e$__["IconDoorExit"], {
                                            className: "size-4"
                                        }, void 0, false, {
                                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                            lineNumber: 1233,
                                            columnNumber: 17
                                        }, this),
                                        " Quitter sans terminer"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1228,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setEndOpen(false),
                                    className: "min-h-10 px-4 text-sm font-semibold text-white/60 sm:min-h-11",
                                    children: "Annuler"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1235,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1219,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                    lineNumber: 1202,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1198,
                columnNumber: 9
            }, this) : null,
            guestsOpen && isManage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$guests$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GuestsPanel"], {
                live: live,
                busy: busy,
                onClose: ()=>setGuestsOpen(false),
                onInvite: inviteGuests,
                onRemove: removeGuest,
                onSpeak: (userId, canSpeak)=>void act({
                        action: "speak_guest",
                        userId,
                        canSpeak
                    }, canSpeak ? "Invité sur scène." : "Parole retirée.")
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1249,
                columnNumber: 9
            }, this) : null,
            rosterOpen && isManage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RosterPanel, {
                live: live,
                busy: busy,
                onClose: ()=>setRosterOpen(false),
                onMark: (studentIds, status)=>void act({
                        action: "mark",
                        studentIds,
                        status
                    }),
                onValidateRegister: ()=>void validateRegister(),
                onMarkOnline: ()=>void act({
                        action: "mark_online_present"
                    }, "Élèves connectés marqués présents."),
                onSpeak: (studentId, canSpeak)=>void act({
                        action: "speak",
                        studentId,
                        canSpeak
                    }, canSpeak ? "Élève sur scène." : "Élève redescendu.")
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1266,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 559,
        columnNumber: 5
    }, this);
}
_s1(LiveRoom, "0xlangHqmITxHnkwoJrr7E/MblA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$use$2d$online$2d$live$2d$room$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOnlineLiveRoom"]
    ];
});
_c1 = LiveRoom;
/* ------------------------------------------------------------------ */ function StreamVideo(param) {
    let { stream, mirror, contain, filter, muted = true } = param;
    _s2();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StreamVideo.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            if (el.srcObject !== stream) el.srcObject = stream;
            if (stream) void el.play().catch({
                "StreamVideo.useEffect": ()=>{}
            }["StreamVideo.useEffect"]);
        }
    }["StreamVideo.useEffect"], [
        stream
    ]);
    const css = filter && filter.filter !== "none" ? filter.filter : undefined;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative h-full w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                ref: ref,
                autoPlay: true,
                playsInline: true,
                // Le son passe par les éléments <audio> LiveKit.
                muted: muted,
                style: css ? {
                    filter: css
                } : undefined,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("h-full w-full bg-black", contain ? "object-contain" : "object-cover", mirror && "-scale-x-100")
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1318,
                columnNumber: 7
            }, this),
            (filter === null || filter === void 0 ? void 0 : filter.grade) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0",
                style: {
                    background: filter.grade
                }
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1332,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1317,
        columnNumber: 5
    }, this);
}
_s2(StreamVideo, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c2 = StreamVideo;
function SideTile(param) {
    let { tile, filter } = param;
    const stream = tile.camera;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("relative h-36 w-24 overflow-hidden rounded-2xl border bg-zinc-900 sm:h-44 sm:w-32", tile.speaking ? "border-emerald-400" : "border-white/15"),
        children: [
            stream ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StreamVideo, {
                stream: stream,
                mirror: tile.isLocal,
                filter: filter
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1357,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid h-full place-items-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUser$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUser$3e$__["IconUser"], {
                    className: "size-8 text-white/40"
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                    lineNumber: 1360,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1359,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute inset-x-1 bottom-1 flex items-center gap-1 truncate rounded-full bg-black/60 px-1.5 py-0.5 text-[10px] font-bold",
                children: [
                    tile.micOn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMicrophone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMicrophone$3e$__["IconMicrophone"], {
                        className: "size-3 shrink-0"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1365,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMicrophoneOff$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMicrophoneOff$3e$__["IconMicrophoneOff"], {
                        className: "size-3 shrink-0 text-white/50"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1367,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "truncate",
                        children: tile.isLocal ? "Vous" : tile.name
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1369,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1363,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1350,
        columnNumber: 5
    }, this);
}
_c3 = SideTile;
function CtrlBtn(param) {
    let { children, label, onClick, active, off, accent, danger, disabled, title, badge } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        "aria-label": label,
        title: title !== null && title !== void 0 ? title : label,
        disabled: disabled,
        onClick: onClick,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("relative flex min-w-[4.25rem] shrink-0 flex-col items-center gap-0.5 rounded-2xl px-2 py-1.5 text-[10px] font-bold transition active:scale-95 disabled:opacity-40", danger ? "bg-rose-600/90 hover:bg-rose-600" : active ? accent ? "bg-emerald-500 text-white" : "bg-white text-black" : off ? "bg-rose-500/20 text-rose-200 hover:bg-rose-500/30" : accent ? "bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25" : "hover:bg-white/10"),
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "max-w-[5.5rem] truncate",
                children: label
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1421,
                columnNumber: 7
            }, this),
            badge ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute right-1 top-0.5 grid min-w-4 place-items-center rounded-full bg-amber-400 px-1 text-[9px] font-extrabold text-black",
                children: badge
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1423,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1399,
        columnNumber: 5
    }, this);
}
_c4 = CtrlBtn;
function FilterPicker(param) {
    let { current, onPick, onClose } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute bottom-[calc(100%-0.25rem)] left-1/2 w-[min(36rem,calc(100vw-1rem))] -translate-x-1/2 rounded-3xl border border-white/10 bg-[#16161E]/95 p-3 shadow-2xl backdrop-blur-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-2 flex items-center justify-between px-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[13px] font-extrabold",
                        children: [
                            "Filtres caméra",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-semibold text-white/50",
                                children: "· visibles par tous"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1445,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1443,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onClose,
                        "aria-label": "Fermer",
                        className: "grid size-7 place-items-center rounded-full bg-white/10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconX$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconX$3e$__["IconX"], {
                            className: "size-3.5"
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1453,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1447,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1442,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$video$2d$filters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ONLINE_LIVE_VIDEO_FILTERS"].map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>onPick(f),
                        title: f.hint,
                        className: "flex w-16 shrink-0 flex-col items-center gap-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("grid size-14 place-items-center rounded-2xl border-2 text-xl transition", current === f.id ? "border-emerald-400 scale-105" : "border-transparent"),
                                style: {
                                    background: f.swatch
                                },
                                children: f.emoji
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1465,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("w-full truncate text-center text-[10px] font-bold", current === f.id ? "text-emerald-300" : "text-white/75"),
                                children: f.label
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1474,
                                columnNumber: 13
                            }, this)
                        ]
                    }, f.id, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1458,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1456,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1 px-1 text-[10px] text-white/45",
                children: "Le partage d’écran n’est jamais filtré."
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1485,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1441,
        columnNumber: 5
    }, this);
}
_c5 = FilterPicker;
function StageRequestsCard(param) {
    let { requests, busy, onStage, stageOpen, onAccept, onRefuse } = param;
    const full = onStage >= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ONLINE_LIVE_MAX_ON_STAGE"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute left-3 top-[4.4rem] z-[33] w-[min(19rem,calc(100vw-6rem))] rounded-2xl border border-amber-400/40 bg-[#16161E]/92 p-2.5 shadow-2xl backdrop-blur-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-1.5 flex items-center gap-2 px-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconHandStop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconHandStop$3e$__["IconHandStop"], {
                        className: "size-4 text-amber-300"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1511,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "flex-1 text-[12px] font-extrabold",
                        children: [
                            stageOpen ? "Demandes pour monter" : "Mains levées",
                            " (",
                            requests.length,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1512,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[10px] font-bold text-white/50",
                        children: [
                            "Scène ",
                            onStage,
                            "/",
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$online$2d$live$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ONLINE_LIVE_MAX_ON_STAGE"]
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1515,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1510,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-h-48 space-y-1 overflow-y-auto [scrollbar-width:none]",
                children: requests.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 rounded-xl bg-white/5 px-2 py-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$live$2d$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                name: r.name,
                                image: r.image,
                                size: "size-7"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1522,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "truncate text-[12px] font-bold",
                                        children: r.name
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1524,
                                        columnNumber: 15
                                    }, this),
                                    r.detail ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "truncate text-[10px] text-white/45",
                                        children: r.detail
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1526,
                                        columnNumber: 17
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1523,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: busy || full || !r.canJoin,
                                title: full ? "Scène pleine" : "Faire monter sur scène",
                                onClick: ()=>onAccept(r),
                                className: "rounded-lg bg-emerald-500 px-2 py-1 text-[11px] font-extrabold disabled:opacity-40",
                                children: "Accepter"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1529,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: busy,
                                "aria-label": "Refuser",
                                onClick: ()=>onRefuse(r),
                                className: "grid size-6 place-items-center rounded-lg bg-white/10 disabled:opacity-40",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconX$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconX$3e$__["IconX"], {
                                    className: "size-3.5"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1545,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1538,
                                columnNumber: 13
                            }, this)
                        ]
                    }, r.key, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1521,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1519,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1509,
        columnNumber: 5
    }, this);
}
_c6 = StageRequestsCard;
function ChatFeed(param) {
    let { messages, myUserId, hostTag } = param;
    var _messages_at;
    _s3();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    var _messages_at_id;
    const lastId = (_messages_at_id = (_messages_at = messages.at(-1)) === null || _messages_at === void 0 ? void 0 : _messages_at.id) !== null && _messages_at_id !== void 0 ? _messages_at_id : "";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ChatFeed.useEffect": ()=>{
            const el = ref.current;
            if (el && stick.current) el.scrollTop = el.scrollHeight;
        }
    }["ChatFeed.useEffect"], [
        lastId
    ]);
    if (messages.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        onScroll: ()=>{
            const el = ref.current;
            if (el) stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
        },
        "aria-live": "polite",
        className: "pointer-events-auto max-h-60 w-full max-w-md space-y-2 overflow-y-auto overscroll-contain [scrollbar-width:none] [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_100%)]",
        children: messages.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$live$2d$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                        name: m.user.name,
                        image: m.user.image,
                        size: "size-8"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1583,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "flex items-center gap-1.5 truncate text-[12px] font-extrabold [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]",
                                style: {
                                    color: m.isHost ? "#fff" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$live$2d$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nameColor"])(m.user.id)
                                },
                                children: [
                                    m.isHost ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded-full bg-blue-500 px-1.5 py-0.5 text-[10px]",
                                        children: hostTag
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                        lineNumber: 1590,
                                        columnNumber: 17
                                    }, this) : null,
                                    m.user.id === myUserId ? "Vous" : m.user.name
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1585,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "break-words text-[14px] font-semibold leading-[19px] [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]",
                                children: m.body
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1596,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1584,
                        columnNumber: 11
                    }, this)
                ]
            }, m.id, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1582,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1572,
        columnNumber: 5
    }, this);
}
_s3(ChatFeed, "2xx1No21mTVudNW1GWJrm7Ow+vY=");
_c7 = ChatFeed;
function RailBtn(param) {
    let { children, label, count, onClick, on, wait } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        "aria-label": label,
        title: label,
        onClick: onClick,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("relative flex size-11 shrink-0 flex-col items-center justify-center rounded-full border bg-black/55 transition-transform active:scale-[0.94]", wait ? "border-amber-400/80 bg-amber-400/20" : on ? "border-emerald-400 bg-emerald-400/20" : "border-white/16"),
        children: [
            children,
            count ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "-mt-0.5 max-w-10 truncate text-[9px] font-extrabold tabular-nums",
                children: count
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1638,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1622,
        columnNumber: 5
    }, this);
}
_c8 = RailBtn;
function RegisterButton(param) {
    let { busy, syncedAt, onClick, block } = param;
    const when = syncedAt ? new Intl.DateTimeFormat("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
    }).format(new Date(syncedAt)) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        disabled: busy,
        onClick: onClick,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-[12px] font-extrabold disabled:opacity-60", block && "w-full", syncedAt ? "border border-sky-400/50 bg-sky-500/15 text-sky-100" : "bg-sky-500 text-white"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconClipboardCheck$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconClipboardCheck$3e$__["IconClipboardCheck"], {
                className: "size-4"
            }, void 0, false, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1675,
                columnNumber: 7
            }, this),
            syncedAt ? "Validé dans le registre à ".concat(when, " · Revalider") : "Valider dans le registre"
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1663,
        columnNumber: 5
    }, this);
}
_c9 = RegisterButton;
/* ---------------- Panneau d'appel ---------------- */ function RosterPanel(param) {
    let { live, busy, onClose, onMark, onMarkOnline, onValidateRegister, onSpeak } = param;
    _s4();
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    var _live_roster;
    const roster = (_live_roster = live.roster) !== null && _live_roster !== void 0 ? _live_roster : [];
    const rows = roster.filter((r)=>{
        if (query && !r.name.toLowerCase().includes(query.toLowerCase())) return false;
        if (filter === "online") return r.online;
        if (filter === "absent") return r.status === "ABSENT";
        if (filter === "hands") return Boolean(r.handRaisedAt) || r.canSpeak;
        return true;
    });
    const isLive = live.status === "LIVE";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute inset-0 z-[60] flex justify-end bg-black/55",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#12121A] shadow-2xl",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 border-b border-white/10 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid size-10 place-items-center rounded-2xl bg-emerald-500/15",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconUserCheck$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconUserCheck$3e$__["IconUserCheck"], {
                                className: "size-5 text-emerald-300"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1725,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1724,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0 flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-extrabold",
                                    children: "Présence"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1728,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[11px] font-semibold text-white/55",
                                    children: [
                                        live.presentCount,
                                        "/",
                                        live.studentCount,
                                        " présents · ",
                                        live.onlineCount,
                                        " en ligne"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1729,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1727,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            className: "grid size-9 place-items-center rounded-full bg-white/10",
                            "aria-label": "Fermer",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconX$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconX$3e$__["IconX"], {
                                className: "size-4"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1740,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1734,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                    lineNumber: 1723,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2 border-b border-white/10 px-3 py-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            value: query,
                            onChange: (e)=>setQuery(e.target.value),
                            placeholder: "Rechercher un élève…",
                            className: "h-9 w-full rounded-xl bg-white/8 px-3 text-sm outline-none placeholder:text-white/40"
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1745,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap gap-1.5",
                            children: [
                                [
                                    "all",
                                    "Tous"
                                ],
                                [
                                    "online",
                                    "En ligne"
                                ],
                                [
                                    "absent",
                                    "Absents"
                                ],
                                [
                                    "hands",
                                    "Mains levées"
                                ]
                            ].map((param)=>{
                                let [key, label] = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setFilter(key),
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("rounded-full px-2.5 py-1 text-[11px] font-bold", filter === key ? "bg-white text-black" : "bg-white/10 text-white/80"),
                                    children: label
                                }, key, false, {
                                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                    lineNumber: 1760,
                                    columnNumber: 15
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1751,
                            columnNumber: 11
                        }, this),
                        isLive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            disabled: busy,
                            onClick: onMarkOnline,
                            className: "w-full rounded-xl bg-emerald-500/90 py-2 text-[12px] font-extrabold disabled:opacity-60",
                            children: "Marquer présents tous les élèves connectés"
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1774,
                            columnNumber: 13
                        }, this) : null,
                        live.canSyncRegister ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RegisterButton, {
                            busy: busy,
                            syncedAt: live.registerSyncedAt,
                            onClick: onValidateRegister,
                            block: true
                        }, void 0, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1784,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                    lineNumber: 1744,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-3",
                    children: rows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "px-2 py-8 text-center text-sm text-white/55",
                        children: "Aucun élève dans ce filtre."
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1795,
                        columnNumber: 13
                    }, this) : rows.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RosterRow, {
                            row: r,
                            busy: busy,
                            isLive: isLive,
                            onMark: (status)=>onMark([
                                    r.studentId
                                ], status),
                            onSpeak: (can)=>onSpeak(r.studentId, can)
                        }, r.studentId, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1800,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                    lineNumber: 1793,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
            lineNumber: 1719,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1715,
        columnNumber: 5
    }, this);
}
_s4(RosterPanel, "9EPc2kWyjzCRUDhq6KfgkvyGnv4=");
_c10 = RosterPanel;
function RosterRow(param) {
    let { row, busy, isLive, onMark, onSpeak } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("rounded-2xl border px-3 py-2.5", row.handRaisedAt ? "border-amber-400/60 bg-amber-400/10" : "border-white/8 bg-white/5"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$admin$2f$organizations$2f5b$organizationId$5d2f$branches$2f28$no$2d$layout$292f5b$branchId$5d2f$cours$2d$en$2d$ligne$2f5b$liveId$5d2f$live$2d$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                name: row.name,
                                image: row.image
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1840,
                                columnNumber: 11
                            }, this),
                            row.online ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#12121A] bg-emerald-400"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1842,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1839,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "truncate text-sm font-bold",
                                children: row.name
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1846,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "truncate text-[11px] text-white/50",
                                children: [
                                    row.className ? "".concat(row.className, " · ") : "",
                                    row.online ? "En ligne" : "Hors ligne",
                                    row.watchedSeconds > 0 ? " · ".concat(Math.floor(row.watchedSeconds / 60), " min") : "",
                                    row.selfReportedAt ? " · a signalé sa présence" : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1847,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1845,
                        columnNumber: 9
                    }, this),
                    row.handRaisedAt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconHandStop$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconHandStop$3e$__["IconHandStop"], {
                        className: "size-5 shrink-0 text-amber-300"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1857,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1838,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 flex items-center gap-1.5",
                children: [
                    Object.keys(STATUS_META).map((status)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            disabled: busy,
                            title: STATUS_META[status].label,
                            onClick: ()=>onMark(status),
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("grid h-7 w-8 place-items-center rounded-lg text-[11px] font-extrabold transition disabled:opacity-60", row.status === status ? STATUS_META[status].className : "bg-white/8 text-white/60 hover:bg-white/15"),
                            children: STATUS_META[status].short
                        }, status, false, {
                            fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                            lineNumber: 1862,
                            columnNumber: 11
                        }, this)),
                    isLive && row.userId ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: busy || !row.online && !row.canSpeak,
                        onClick: ()=>onSpeak(!row.canSpeak),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("ml-auto inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[11px] font-bold disabled:opacity-40", row.canSpeak ? "bg-rose-500/80" : "bg-white/10"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tabler$2f$icons$2d$react$2f$dist$2f$esm$2f$icons$2f$IconMicrophone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__IconMicrophone$3e$__["IconMicrophone"], {
                                className: "size-3.5"
                            }, void 0, false, {
                                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                                lineNumber: 1888,
                                columnNumber: 13
                            }, this),
                            row.canSpeak ? "Retirer" : "Donner la parole"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                        lineNumber: 1879,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
                lineNumber: 1860,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/organizations/[organizationId]/branches/(no-layout)/[branchId]/cours-en-ligne/[liveId]/live-room.tsx",
        lineNumber: 1830,
        columnNumber: 5
    }, this);
}
_c11 = RosterRow;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "LiveClock");
__turbopack_context__.k.register(_c1, "LiveRoom");
__turbopack_context__.k.register(_c2, "StreamVideo");
__turbopack_context__.k.register(_c3, "SideTile");
__turbopack_context__.k.register(_c4, "CtrlBtn");
__turbopack_context__.k.register(_c5, "FilterPicker");
__turbopack_context__.k.register(_c6, "StageRequestsCard");
__turbopack_context__.k.register(_c7, "ChatFeed");
__turbopack_context__.k.register(_c8, "RailBtn");
__turbopack_context__.k.register(_c9, "RegisterButton");
__turbopack_context__.k.register(_c10, "RosterPanel");
__turbopack_context__.k.register(_c11, "RosterRow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_06984c33._.js.map