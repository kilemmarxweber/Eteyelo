module.exports = [
"[project]/.next-internal/server/app/api/uploads/[fileName]/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[project]/lib/upload-paths.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Helpers chemins/URLs uploads — utilisables client + serveur
 * (sans dépendance fs).
 */ __turbopack_context__.s([
    "cssBackgroundImage",
    ()=>cssBackgroundImage,
    "publicUploadPath",
    ()=>publicUploadPath,
    "storedUploadFileName",
    ()=>storedUploadFileName
]);
function storedUploadFileName(storedName) {
    const raw = storedName?.trim() ?? "";
    if (!raw) return "";
    const withoutQuery = raw.split("?")[0] ?? raw;
    const normalized = withoutQuery.replace(/\\/g, "/").replace(/^https?:\/\/[^/]+/i, "");
    const stripped = normalized.replace(/^\/+/, "").replace(/^api\/uploads\//, "").replace(/^uploads\//, "");
    const parts = stripped.split("/").filter((part)=>part && part !== ".");
    if (parts.length === 0 || parts.some((part)=>part === ".." || part.includes("\0"))) {
        return "";
    }
    // Conservateur : un seul segment (basename) pour éviter les chemins douteux.
    try {
        return decodeURIComponent(parts[parts.length - 1] ?? "");
    } catch  {
        return parts[parts.length - 1] ?? "";
    }
}
function publicUploadPath(fileName) {
    const stored = storedUploadFileName(fileName) || fileName.trim();
    if (!stored) return "";
    const urlPath = stored.replace(/\\/g, "/").replace(/^\/+/, "");
    return `/uploads/${urlPath.split("/").filter(Boolean).map((part)=>{
        try {
            return encodeURIComponent(decodeURIComponent(part));
        } catch  {
            return encodeURIComponent(part);
        }
    }).join("/")}`;
}
function cssBackgroundImage(src) {
    const safe = src.replace(/\\/g, "/").replace(/'/g, "%27").replace(/"/g, "%22");
    return `url('${safe}')`;
}
}),
"[project]/lib/upload-file.server.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ALLOWED_AUDIO_TYPES",
    ()=>ALLOWED_AUDIO_TYPES,
    "ALLOWED_DOCUMENT_TYPES",
    ()=>ALLOWED_DOCUMENT_TYPES,
    "ALLOWED_IMAGE_TYPES",
    ()=>ALLOWED_IMAGE_TYPES,
    "ALLOWED_VIDEO_TYPES",
    ()=>ALLOWED_VIDEO_TYPES,
    "LINUX_UPLOAD_DIRECTORY",
    ()=>LINUX_UPLOAD_DIRECTORY,
    "MAX_AUDIO_UPLOAD_BYTES",
    ()=>MAX_AUDIO_UPLOAD_BYTES,
    "MAX_DOCUMENT_UPLOAD_BYTES",
    ()=>MAX_DOCUMENT_UPLOAD_BYTES,
    "MAX_UPLOAD_BYTES",
    ()=>MAX_UPLOAD_BYTES,
    "MAX_VIDEO_UPLOAD_BYTES",
    ()=>MAX_VIDEO_UPLOAD_BYTES,
    "WINDOWS_UPLOAD_DIRECTORY",
    ()=>WINDOWS_UPLOAD_DIRECTORY,
    "ensureUploadInSharedDirectory",
    ()=>ensureUploadInSharedDirectory,
    "getUploadDirectory",
    ()=>getUploadDirectory,
    "listUploadDirectories",
    ()=>listUploadDirectories,
    "persistFileInUploadDirectory",
    ()=>persistFileInUploadDirectory,
    "platformUploadDirectory",
    ()=>platformUploadDirectory,
    "readUploadedFileBuffer",
    ()=>readUploadedFileBuffer,
    "safeUploadRelativePath",
    ()=>safeUploadRelativePath,
    "saveMessagingUpload",
    ()=>saveMessagingUpload,
    "saveUploadedAudio",
    ()=>saveUploadedAudio,
    "saveUploadedDocument",
    ()=>saveUploadedDocument,
    "saveUploadedFile",
    ()=>saveUploadedFile,
    "saveUploadedVideo",
    ()=>saveUploadedVideo,
    "uploadedFileExists",
    ()=>uploadedFileExists,
    "writeUploadBuffer",
    ()=>writeUploadBuffer
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs/promises [external] (fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upload-paths.ts [app-route] (ecmascript)");
;
;
;
;
;
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const MAX_DOCUMENT_UPLOAD_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_UPLOAD_BYTES = 50 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
    "image/png",
    "image/jpeg",
    "image/jpg",
    "image/webp"
]);
const ALLOWED_DOCUMENT_TYPES = new Set([
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
]);
const ALLOWED_VIDEO_TYPES = new Set([
    "video/mp4",
    "video/webm"
]);
const ALLOWED_AUDIO_TYPES = new Set([
    "audio/mpeg",
    "audio/mp3",
    "audio/mp4",
    "audio/m4a",
    "audio/aac",
    "audio/wav",
    "audio/webm",
    "audio/ogg",
    "audio/x-m4a",
    "audio/x-wav"
]);
const MAX_AUDIO_UPLOAD_BYTES = 15 * 1024 * 1024;
const EXTENSION_BY_MIME_TYPE = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/webp": ".webp",
    "application/pdf": ".pdf",
    "application/msword": ".doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
    "video/mp4": ".mp4",
    "video/webm": ".webm",
    "audio/mpeg": ".mp3",
    "audio/mp3": ".mp3",
    "audio/mp4": ".m4a",
    "audio/m4a": ".m4a",
    "audio/aac": ".aac",
    "audio/wav": ".wav",
    "audio/x-wav": ".wav",
    "audio/webm": ".webm",
    "audio/ogg": ".ogg",
    "audio/x-m4a": ".m4a"
};
const WINDOWS_UPLOAD_DIRECTORY = "C:\\eteyelo-uploads";
const LINUX_UPLOAD_DIRECTORY = "/var/www/eteyelo-uploads";
/** Lecture runtime (évite que Next inline UPLOAD_DIR au `next build`). */ function runtimeEnv(name) {
    const bag = process.env;
    return (bag[name] ?? "").trim();
}
function isWindowsDrivePath(value) {
    return /^[A-Za-z]:[\\/]/.test(value);
}
function publicUploadsDirectory() {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", "uploads");
}
function addUniqueDir(dirs, value) {
    const trimmed = value?.trim();
    if (!trimmed) return;
    // Sur Linux, un chemin Windows (C:\…) n’est pas absolu → path.resolve le
    // colle sous cwd (/var/www/Eteyelo/C:\…). On ignore ces chemins hors win32.
    if (process.platform !== "win32" && isWindowsDrivePath(trimmed)) //TURBOPACK unreachable
    ;
    const resolved = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(trimmed);
    if (!dirs.includes(resolved)) dirs.push(resolved);
}
function platformUploadDirectory() {
    return ("TURBOPACK compile-time truthy", 1) ? WINDOWS_UPLOAD_DIRECTORY : "TURBOPACK unreachable";
}
function getUploadDirectory() {
    const configured = runtimeEnv("UPLOAD_DIR");
    if (configured) {
        if (process.platform === "win32" || !isWindowsDrivePath(configured)) {
            return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(configured);
        }
    }
    return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(platformUploadDirectory());
}
function listUploadDirectories() {
    const dirs = [];
    addUniqueDir(dirs, getUploadDirectory());
    if ("TURBOPACK compile-time truthy", 1) {
        addUniqueDir(dirs, WINDOWS_UPLOAD_DIRECTORY);
        addUniqueDir(dirs, "C:/eteyelo-uploads");
    } else //TURBOPACK unreachable
    ;
    addUniqueDir(dirs, runtimeEnv("UPLOAD_DIR"));
    addUniqueDir(dirs, publicUploadsDirectory());
    addUniqueDir(dirs, __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "..", "public", "uploads"));
    addUniqueDir(dirs, __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "..", "..", "public", "uploads"));
    addUniqueDir(dirs, __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "eteyelo-uploads"));
    return dirs;
}
function isPathInsideDirectory(directory, filePath) {
    const relative = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].relative(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(directory), __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(filePath));
    return relative !== "" && !relative.startsWith("..") && !__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].isAbsolute(relative);
}
function safeUploadRelativePath(fileName) {
    let decoded = fileName.trim();
    try {
        decoded = decodeURIComponent(decoded);
    } catch  {
    // déjà décodé
    }
    decoded = decoded.replace(/\\/g, "/");
    const parts = decoded.split("/").filter((part)=>part && part !== ".");
    if (parts.length === 0 || parts.some((part)=>part === ".." || part.includes("\0"))) {
        throw Object.assign(new Error("Nom de fichier invalide."), {
            code: "EINVAL"
        });
    }
    return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(...parts);
}
async function readUploadedFileBuffer(fileName) {
    const relative = safeUploadRelativePath(fileName);
    let lastError;
    for (const directory of listUploadDirectories()){
        const fullPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(directory, relative);
        if (!isPathInsideDirectory(directory, fullPath)) continue;
        try {
            return await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(fullPath);
        } catch (error) {
            const nodeError = error;
            if (nodeError.code !== "ENOENT") throw nodeError;
            lastError = nodeError;
        }
    }
    throw lastError ?? Object.assign(new Error("Fichier introuvable sur le disque."), {
        code: "ENOENT"
    });
}
async function mirrorUploadToPublicDirectory(relative, sourcePath) {
    const destination = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(publicUploadsDirectory(), relative);
    if (__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(destination) === __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].resolve(sourcePath)) return;
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(destination), {
            recursive: true
        });
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].copyFile(sourcePath, destination);
    } catch  {
    // repli facultatif — le fichier canonique reste dans eteyelo-uploads
    }
}
async function writeUploadBuffer(fileName, buffer) {
    const relative = safeUploadRelativePath(fileName);
    const uploadDirectory = getUploadDirectory();
    const filePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(uploadDirectory, relative);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].dirname(filePath), {
        recursive: true
    });
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(filePath, buffer);
    await mirrorUploadToPublicDirectory(relative, filePath);
    const storedName = relative.replace(/\\/g, "/");
    return {
        fileName: storedName,
        url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["publicUploadPath"])(storedName)
    };
}
async function uploadedFileExists(storedName) {
    const fileName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["storedUploadFileName"])(storedName);
    if (!fileName) return false;
    let relative;
    try {
        relative = safeUploadRelativePath(fileName);
    } catch  {
        return false;
    }
    for (const directory of listUploadDirectories()){
        const fullPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(directory, relative);
        if (!isPathInsideDirectory(directory, fullPath)) continue;
        try {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].access(fullPath);
            return true;
        } catch  {
        // essayer le dossier suivant
        }
    }
    return false;
}
async function ensureUploadInSharedDirectory(storedName) {
    const fileName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$paths$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["storedUploadFileName"])(storedName);
    if (!fileName) return;
    const destDir = getUploadDirectory();
    const destPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(destDir, fileName);
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].access(destPath);
        return;
    } catch  {
    // pas encore dans le dossier partagé
    }
    const publicPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(publicUploadsDirectory(), fileName);
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].access(publicPath);
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(destDir, {
            recursive: true
        });
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].copyFile(publicPath, destPath);
    } catch  {
    // source absente — rien à copier
    }
}
/**
 * Nettoie le nom original du fichier.
 */ function sanitizeFileName(fileName) {
    const extension = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(fileName);
    const nameWithoutExtension = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].basename(fileName, extension);
    const safeName = nameWithoutExtension.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return safeName || "file";
}
function getFileExtension(file, kind = "image") {
    const extensionFromMimeType = EXTENSION_BY_MIME_TYPE[file.type];
    if (extensionFromMimeType) {
        return extensionFromMimeType;
    }
    const originalExtension = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase();
    if (kind === "document") {
        return originalExtension || ".pdf";
    }
    if (kind === "video") {
        return originalExtension || ".mp4";
    }
    if (kind === "audio") {
        return originalExtension || ".m4a";
    }
    return originalExtension || ".jpg";
}
/**
 * Valide le fichier avant son enregistrement.
 */ function validateUploadedFile(file, options) {
    if (file.size === 0) {
        throw new Error("Le fichier est vide.");
    }
    const maxBytes = options.kind === "document" ? MAX_DOCUMENT_UPLOAD_BYTES : options.kind === "video" ? MAX_VIDEO_UPLOAD_BYTES : options.kind === "audio" ? MAX_AUDIO_UPLOAD_BYTES : MAX_UPLOAD_BYTES;
    if (file.size > maxBytes) {
        throw new Error(options.kind === "document" ? "Le fichier dépasse la taille maximale autorisée de 10 Mo." : options.kind === "video" ? "La vidéo dépasse la taille maximale autorisée de 50 Mo." : options.kind === "audio" ? "L'audio dépasse la taille maximale autorisée de 15 Mo." : "Le fichier dépasse la taille maximale autorisée de 5 Mo.");
    }
    const allowedTypes = options.kind === "document" ? ALLOWED_DOCUMENT_TYPES : options.kind === "video" ? ALLOWED_VIDEO_TYPES : options.kind === "audio" ? ALLOWED_AUDIO_TYPES : ALLOWED_IMAGE_TYPES;
    const mimeOk = allowedTypes.has(file.type);
    const ext = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase();
    const videoExtOk = options.kind === "video" && (ext === ".mp4" || ext === ".webm");
    const audioExtOk = options.kind === "audio" && [
        ".mp3",
        ".m4a",
        ".aac",
        ".wav",
        ".webm",
        ".ogg",
        ".mp4"
    ].includes(ext);
    const imageExtOk = options.kind === "image" && (ext === ".png" || ext === ".jpg" || ext === ".jpeg" || ext === ".webp" || ext === ".gif");
    const documentExtOk = options.kind === "document" && (ext === ".pdf" || ext === ".doc" || ext === ".docx");
    // Windows / Flutter web : MIME parfois vide — accepter l’extension.
    if (!mimeOk && !(options.kind === "video" && !file.type && videoExtOk) && !(options.kind === "audio" && (!file.type || audioExtOk) && audioExtOk) && !(options.kind === "document" && !file.type && documentExtOk) && !(options.kind === "image" && !file.type && imageExtOk)) {
        throw new Error(options.kind === "document" ? "Format non autorisé. Utilisez PDF, DOC ou DOCX." : options.kind === "video" ? "Format vidéo non autorisé. Utilisez MP4 ou WEBM." : options.kind === "audio" ? "Format audio non autorisé. Utilisez MP3, M4A, WAV, OGG ou WEBM." : "Format d'image non autorisé. Utilisez PNG, JPG, JPEG ou WEBP.");
    }
}
async function saveUploadedFile(file) {
    return saveUploadedFileByKind(file, "image");
}
async function saveUploadedDocument(file) {
    return saveUploadedFileByKind(file, "document");
}
async function saveUploadedVideo(file) {
    return saveUploadedFileByKind(file, "video");
}
async function saveUploadedAudio(file) {
    return saveUploadedFileByKind(file, "audio");
}
async function saveUploadedFileByKind(file, kind) {
    validateUploadedFile(file, {
        kind
    });
    return writeUploadedFileToSharedDirectory(file, kind);
}
async function writeUploadedFileToSharedDirectory(file, kind) {
    const safeName = sanitizeFileName(file.name);
    const extension = getFileExtension(file, kind);
    const fileName = `${Date.now()}-${__TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomUUID()}-${safeName}${extension}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    return writeUploadBuffer(fileName, buffer);
}
function extensionLooksLikeAudio(fileName) {
    const ext = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(fileName).toLowerCase();
    return [
        ".mp3",
        ".m4a",
        ".aac",
        ".wav",
        ".webm",
        ".ogg",
        ".mp4"
    ].includes(ext);
}
function extensionLooksLikeDocument(fileName) {
    const ext = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(fileName).toLowerCase();
    return [
        ".pdf",
        ".doc",
        ".docx"
    ].includes(ext);
}
async function saveMessagingUpload(file) {
    const mime = (file.type || "").toLowerCase();
    // Ne pas accepter image/* générique (ex. SVG) hors whitelist.
    if (ALLOWED_IMAGE_TYPES.has(mime)) {
        return saveUploadedFile(file);
    }
    if (ALLOWED_AUDIO_TYPES.has(mime) || mime.startsWith("audio/") && extensionLooksLikeAudio(file.name) || !mime && extensionLooksLikeAudio(file.name)) {
        return saveUploadedAudio(file);
    }
    if (ALLOWED_VIDEO_TYPES.has(mime) || mime.startsWith("video/") && (__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase() === ".mp4" || __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase() === ".webm")) {
        return saveUploadedVideo(file);
    }
    if (ALLOWED_DOCUMENT_TYPES.has(mime) || extensionLooksLikeDocument(file.name)) {
        return saveUploadedDocument(file);
    }
    // MIME vide + extension image (Flutter / Windows)
    const ext = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(file.name).toLowerCase();
    if (!mime && [
        ".png",
        ".jpg",
        ".jpeg",
        ".webp",
        ".gif"
    ].includes(ext)) {
        return saveUploadedFile(file);
    }
    throw new Error("Format non autorisé. Utilisez une image, un PDF ou un audio.");
}
async function persistFileInUploadDirectory(file, kind = "image") {
    if (kind === "image" || ALLOWED_IMAGE_TYPES.has(file.type)) {
        return saveUploadedFile(file);
    }
    if (ALLOWED_DOCUMENT_TYPES.has(file.type)) {
        return saveUploadedDocument(file);
    }
    if (file.size === 0) {
        throw new Error("Le fichier est vide.");
    }
    if (file.size > MAX_DOCUMENT_UPLOAD_BYTES) {
        throw new Error("Le fichier dépasse la taille maximale autorisée de 10 Mo.");
    }
    return writeUploadedFileToSharedDirectory(file, "document");
}
}),
"[project]/app/api/uploads/[fileName]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic,
    "revalidate",
    ()=>revalidate,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$file$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/upload-file.server.ts [app-route] (ecmascript) <locals>");
;
;
;
const runtime = "nodejs";
const dynamic = "force-dynamic";
const revalidate = 0;
const CONTENT_TYPES = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".pdf": "application/pdf",
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".apk": "application/vnd.android.package-archive",
    ".ipa": "application/octet-stream"
};
const FORCE_DOWNLOAD_EXTENSIONS = new Set([
    ".apk",
    ".ipa"
]);
async function GET(_request, { params }) {
    try {
        const { fileName } = await params;
        const decodedFileName = decodeURIComponent(fileName);
        const fileBuffer = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$file$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["readUploadedFileBuffer"])(decodedFileName);
        const extension = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].extname(decodedFileName).toLowerCase();
        const downloadName = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].basename(decodedFileName).replace(/"/g, "");
        const contentType = CONTENT_TYPES[extension] ?? "application/octet-stream";
        const disposition = FORCE_DOWNLOAD_EXTENSIONS.has(extension) ? `attachment; filename="${downloadName}"` : `inline; filename="${downloadName}"`;
        return new Response(Uint8Array.from(fileBuffer), {
            status: 200,
            headers: {
                "Content-Type": contentType,
                "Content-Length": String(fileBuffer.length),
                "Content-Disposition": disposition,
                "Cache-Control": "no-store, max-age=0",
                "X-Content-Type-Options": "nosniff"
            }
        });
    } catch (error) {
        const nodeError = error;
        console.error("UPLOAD_READ_ERROR:", {
            code: nodeError.code,
            message: nodeError.message,
            uploadDir: process.env.UPLOAD_DIR,
            cwd: process.cwd(),
            searchDirs: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upload$2d$file$2e$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["listUploadDirectories"])()
        });
        const invalid = nodeError.code === "EINVAL";
        const missing = nodeError.code === "ENOENT";
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: false,
            message: invalid ? "Nom de fichier invalide." : missing ? "Fichier introuvable sur le disque." : "Impossible de lire le fichier."
        }, {
            status: invalid ? 400 : missing ? 404 : 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__aa3edbac._.js.map