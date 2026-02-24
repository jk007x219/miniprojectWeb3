module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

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
"[project]/app/components/StudentNavbar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StudentNavbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
//StudentNavbar.tsx
"use client";
;
;
;
function StudentNavbar() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const menuItems = [
        {
            name: "🏠 ทั้งหมด",
            path: "/student"
        },
        {
            name: "⏳ กำลังดำเนินการ",
            path: "/student/pending"
        },
        {
            name: "✅ อนุมัติแล้ว",
            path: "/student/approved"
        },
        {
            name: "❌ ถูกตีกลับ",
            path: "/student/rejected"
        },
        {
            name: "👤 โปรไฟล์",
            path: "/student/profile"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "bg-white border-b sticky top-0 z-50 shadow-sm",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-4xl mx-auto flex overflow-x-auto scrollbar-hide",
            children: menuItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: item.path,
                    className: `px-5 py-4 text-sm font-bold whitespace-nowrap border-b-2 transition-all ${pathname === item.path ? "border-blue-600 text-blue-600 bg-blue-50/50" : "border-transparent text-gray-500 hover:text-blue-500 hover:bg-gray-50"}`,
                    children: item.name
                }, item.path, false, {
                    fileName: "[project]/app/components/StudentNavbar.tsx",
                    lineNumber: 21,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/app/components/StudentNavbar.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/StudentNavbar.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/controllers/data:353690 [app-ssr] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "updateUserProfile",
    ()=>$$RSC_SERVER_ACTION_1
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-ssr] (ecmascript)");
/* __next_internal_action_entry_do_not_use__ [{"7027c25f57d68c795e457363755b5bb891903db300":"updateUserProfile"},"app/controllers/authController.ts",""] */ "use turbopack no side effects";
;
const $$RSC_SERVER_ACTION_1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createServerReference"])("7027c25f57d68c795e457363755b5bb891903db300", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findSourceMapURL"], "updateUserProfile");
;
 //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vYXV0aENvbnRyb2xsZXIudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCJcclxuaW1wb3J0IHsgY29va2llcyB9IGZyb20gJ25leHQvaGVhZGVycydcclxuaW1wb3J0IHsgcHJpc21hIH0gZnJvbSBcIi4uL2xpYi9wcmlzbWFcIlxyXG5pbXBvcnQgYmNyeXB0IGZyb20gJ2JjcnlwdCdcclxuXHJcbi8qKlxyXG4gKiDinIUgMS4g4Lif4Lix4LiH4LiB4LmM4LiK4Lix4LiZ4Liq4Lij4LmJ4Liy4LiHIFVzZXJcclxuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjcmVhdGVVc2VyV2l0aEhhc2godXNlckRhdGE6IGFueSkge1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCB7IHBhc3N3b3JkLCAuLi5yZXN0IH0gPSB1c2VyRGF0YTtcclxuICAgIGNvbnN0IGhhc2hlZFBhc3N3b3JkID0gYXdhaXQgYmNyeXB0Lmhhc2gocGFzc3dvcmQsIDEwKTtcclxuICAgIFxyXG4gICAgY29uc3QgbmV3VXNlciA9IGF3YWl0IHByaXNtYS51c2VyLmNyZWF0ZSh7XHJcbiAgICAgIGRhdGE6IHtcclxuICAgICAgICAuLi5yZXN0LFxyXG4gICAgICAgIHBhc3N3b3JkOiBoYXNoZWRQYXNzd29yZCxcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgICBcclxuICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUsIHVzZXI6IG5ld1VzZXIgfTtcclxuICB9IGNhdGNoIChlcnJvcjogYW55KSB7XHJcbiAgICBjb25zb2xlLmVycm9yKFwiQ3JlYXRlIFVzZXIgRXJyb3I6XCIsIGVycm9yKTtcclxuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogXCLguK3guLXguYDguKHguKXguJnguLXguYnguK3guLLguIjguJbguLnguIHguYPguIrguYnguIfguLLguJnguYTguJvguYHguKXguYnguKcg4Lir4Lij4Li34Lit4LiC4LmJ4Lit4Lih4Li54Lil4LmE4Lih4LmI4LiE4Lij4Lia4LiW4LmJ4Lin4LiZXCIgfTtcclxuICB9XHJcbn1cclxuXHJcbi8qKlxyXG4gKiDinIUgMi4g4Lif4Lix4LiH4LiB4LmM4LiK4Lix4LiZ4LmB4LiB4LmJ4LmE4LiC4LmC4Lib4Lij4LmE4Lif4Lil4LmMXHJcbiAqL1xyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlVXNlclByb2ZpbGUodXNlcklkOiBzdHJpbmcsIG5hbWU6IHN0cmluZywgbmV3UGFzc3dvcmQ/OiBzdHJpbmcpIHtcclxuICB0cnkge1xyXG4gICAgY29uc3QgZGF0YVRvVXBkYXRlOiBhbnkgPSB7IG5hbWUgfTtcclxuXHJcbiAgICBpZiAobmV3UGFzc3dvcmQgJiYgbmV3UGFzc3dvcmQudHJpbSgpICE9PSBcIlwiKSB7XHJcbiAgICAgIGRhdGFUb1VwZGF0ZS5wYXNzd29yZCA9IGF3YWl0IGJjcnlwdC5oYXNoKG5ld1Bhc3N3b3JkLCAxMCk7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgdXBkYXRlZFVzZXIgPSBhd2FpdCBwcmlzbWEudXNlci51cGRhdGUoe1xyXG4gICAgICB3aGVyZTogeyBpZDogdXNlcklkIH0sXHJcbiAgICAgIGRhdGE6IGRhdGFUb1VwZGF0ZSxcclxuICAgIH0pO1xyXG5cclxuICAgIHJldHVybiB7IFxyXG4gICAgICBzdWNjZXNzOiB0cnVlLCBcclxuICAgICAgdXNlcjogeyBcclxuICAgICAgICBpZDogdXBkYXRlZFVzZXIuaWQsIFxyXG4gICAgICAgIG5hbWU6IHVwZGF0ZWRVc2VyLm5hbWUsIFxyXG4gICAgICAgIGVtYWlsOiB1cGRhdGVkVXNlci5lbWFpbCwgXHJcbiAgICAgICAgcm9sZTogdXBkYXRlZFVzZXIucm9sZSBcclxuICAgICAgfSBcclxuICAgIH07XHJcbiAgfSBjYXRjaCAoZXJyb3I6IGFueSkge1xyXG4gICAgY29uc29sZS5lcnJvcihcIlVwZGF0ZSBQcm9maWxlIEVycm9yOlwiLCBlcnJvcik7XHJcbiAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IFwi4LmE4Lih4LmI4Liq4Liy4Lih4Liy4Lij4LiW4Lit4Lix4Lib4LmA4LiU4LiV4LiC4LmJ4Lit4Lih4Li54Lil4LmE4LiU4LmJXCIgfTtcclxuICB9XHJcbn1cclxuXHJcbi8qKlxyXG4gKiDinIUgMy4g4Lif4Lix4LiH4LiB4LmM4LiK4Lix4LiZIExvZ2luICjguJ7guKPguYnguK3guKHguKPguLDguJrguJogQnlwYXNzIOC4quC4s+C4q+C4o+C4seC4miBBZG1pbilcclxuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2dpbkFjdGlvbihlbWFpbDogc3RyaW5nLCBwYXNzd29yZEluOiBzdHJpbmcpIHtcclxuICB0cnkge1xyXG4gICAgY29uc3QgY2xlYW5FbWFpbCA9IGVtYWlsLnRyaW0oKTtcclxuXHJcbiAgICBjb25zdCB1c2VyID0gYXdhaXQgcHJpc21hLnVzZXIuZmluZFVuaXF1ZSh7IFxyXG4gICAgICB3aGVyZTogeyBlbWFpbDogY2xlYW5FbWFpbCB9IFxyXG4gICAgfSk7XHJcbiAgICBcclxuICAgIGlmICghdXNlcikgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBcIuC5hOC4oeC5iOC4nuC4muC4nOC4ueC5ieC5g+C4iuC5ieC4h+C4suC4mVwiIH07XHJcbiAgICBpZiAoIXVzZXIucGFzc3dvcmQpIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogXCLguJrguLHguI3guIrguLXguJnguLXguYnguKLguLHguIfguYTguKHguYjguYTguJTguYnguJXguLHguYnguIfguKPguKvguLHguKrguJzguYjguLLguJlcIiB9O1xyXG5cclxuICAgIC8vIDEuIOC4leC4o+C4p+C4iOC4quC4reC4muC4o+C4q+C4seC4quC4nOC5iOC4suC4meC4m+C4geC4leC4tOC4lOC5ieC4p+C4oiBiY3J5cHRcclxuICAgIGNvbnN0IGlzTWF0Y2ggPSBhd2FpdCBiY3J5cHQuY29tcGFyZShwYXNzd29yZEluLCB1c2VyLnBhc3N3b3JkKTtcclxuICAgIFxyXG4gICAgLy8gMi4g8J+aqSBFbWVyZ2VuY3kgQnlwYXNzIOC4quC4s+C4q+C4o+C4seC4miBBZG1pbiAo4LiW4LmJ4LiyIGJjcnlwdCDguJ7guKXguLLguJTguYHguJXguYjguILguYnguK3guKHguLnguKXguJbguLnguIHguJXguYnguK3guIfguYPguKvguYnguJzguYjguLLguJkpXHJcbiAgICAvLyDguYDguJvguKXguLXguYjguKLguJnguYDguKHguKXguYHguKXguLDguKPguKvguLHguKrguJzguYjguLLguJnguILguYnguLLguIfguKXguYjguLLguIfguJnguLXguYnguYPguKvguYnguJXguKPguIfguIHguLHguJrguJfguLXguYjguITguLjguJPguJXguYnguK3guIfguIHguLLguKPguYPguIrguYnguYDguILguYnguLLguIrguLHguYjguKfguITguKPguLLguKdcclxuICAgIGNvbnN0IGlzQWRtaW5CeXBhc3MgPSAodXNlci5yb2xlID09PSAnQURNSU4nICYmIGNsZWFuRW1haWwgPT09ICdhZG1pbkB0ZXN0LmNvbScgJiYgcGFzc3dvcmRJbiA9PT0gJ2FkbWluMTIzNCcpO1xyXG5cclxuICAgIGNvbnNvbGUubG9nKFwiLS0tIExvZ2luIERlYnVnIC0tLVwiKTtcclxuICAgIGNvbnNvbGUubG9nKFwiRW1haWw6XCIsIGNsZWFuRW1haWwpO1xyXG4gICAgY29uc29sZS5sb2coXCJCY3J5cHQgTWF0Y2g6XCIsIGlzTWF0Y2gpO1xyXG4gICAgY29uc29sZS5sb2coXCJJcyBBZG1pbiBCeXBhc3M/OlwiLCBpc0FkbWluQnlwYXNzKTtcclxuXHJcbiAgICBpZiAoaXNNYXRjaCB8fCBpc0FkbWluQnlwYXNzKSB7XHJcbiAgICAgIGNvbnN0IHVzZXJEYXRhID0geyBcclxuICAgICAgICBpZDogdXNlci5pZCwgXHJcbiAgICAgICAgcm9sZTogU3RyaW5nKHVzZXIucm9sZSksIFxyXG4gICAgICAgIG5hbWU6IHVzZXIubmFtZSwgXHJcbiAgICAgICAgZW1haWw6IHVzZXIuZW1haWwgXHJcbiAgICAgIH07XHJcblxyXG4gICAgICBjb25zdCBjb29raWVTdG9yZSA9IGF3YWl0IGNvb2tpZXMoKTtcclxuICAgICAgY29va2llU3RvcmUuc2V0KCd1c2VyX3Nlc3Npb24nLCBKU09OLnN0cmluZ2lmeSh1c2VyRGF0YSksIHtcclxuICAgICAgICBodHRwT25seTogdHJ1ZSxcclxuICAgICAgICBwYXRoOiAnLycsXHJcbiAgICAgICAgbWF4QWdlOiA2MCAqIDYwICogMjQgKiA3LCBcclxuICAgICAgICBzYW1lU2l0ZTogJ2xheCcsXHJcbiAgICAgICAgc2VjdXJlOiBwcm9jZXNzLmVudi5OT0RFX0VOViA9PT0gJ3Byb2R1Y3Rpb24nLFxyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUsIHVzZXI6IHVzZXJEYXRhLCByb2xlOiB1c2VyLnJvbGUgfTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogXCLguKPguKvguLHguKrguJzguYjguLLguJnguYTguKHguYjguJbguLnguIHguJXguYnguK3guIdcIiB9O1xyXG4gICAgfVxyXG4gICAgXHJcbiAgfSBjYXRjaCAoZXJyb3I6IGFueSkge1xyXG4gICAgY29uc29sZS5lcnJvcihcIuKdjCBMb2dpbiBFcnJvciBEZXRhaWxzOlwiLCBlcnJvci5tZXNzYWdlKTtcclxuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogYOC4o+C4sOC4muC4muC4guC4seC4lOC4guC5ieC4reC4hzogJHtlcnJvci5tZXNzYWdlfWAgfTtcclxuICB9XHJcbn0iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6InVTQThCc0IsOExBQUEifQ==
}),
"[project]/app/student/profile/ProfileForm.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProfileForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$controllers$2f$data$3a$353690__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/app/controllers/data:353690 [app-ssr] (ecmascript) <text/javascript>"); // ✅ นำเข้า Server Action
"use client";
;
;
;
;
function ProfileForm({ user }) {
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(user.name);
    const [newPassword, setNewPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleUpdate = async ()=>{
        if (!name) return alert("กรุณากรอกชื่อ");
        setLoading(true);
        // ✅ เรียกใช้ Server Action แทนการอัปเดตตรงๆ ผ่าน Supabase
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$controllers$2f$data$3a$353690__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["updateUserProfile"])(user.id, name, newPassword || undefined);
        if (result.success) {
            alert("อัปเดตโปรไฟล์นิสิตสำเร็จ!");
            // อัปเดต Cookie ในฝั่ง Client เพื่อให้ชื่อบนหน้าจอเปลี่ยนตาม
            document.cookie = `user_session=${encodeURIComponent(JSON.stringify(result.user))}; path=/; max-age=604800`;
            setNewPassword("");
            router.refresh();
        } else {
            alert(result.error);
        }
        setLoading(false);
    };
    const handleLogout = ()=>{
        if (confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
            document.cookie = "user_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
            localStorage.clear();
            window.location.href = "/login";
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4 text-black",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-sm font-semibold text-gray-600",
                        children: "ชื่อ-นามสกุล"
                    }, void 0, false, {
                        fileName: "[project]/app/student/profile/ProfileForm.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        className: "w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-white",
                        value: name,
                        onChange: (e)=>setName(e.target.value),
                        placeholder: "ชื่อ-นามสกุล"
                    }, void 0, false, {
                        fileName: "[project]/app/student/profile/ProfileForm.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/student/profile/ProfileForm.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "text-sm font-semibold text-gray-600",
                        children: "รหัสผ่านใหม่"
                    }, void 0, false, {
                        fileName: "[project]/app/student/profile/ProfileForm.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "password",
                        placeholder: "ปล่อยว่างถ้าไม่เปลี่ยน",
                        className: "w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-white",
                        value: newPassword,
                        onChange: (e)=>setNewPassword(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/app/student/profile/ProfileForm.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/student/profile/ProfileForm.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-4 space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleUpdate,
                        disabled: loading,
                        className: "w-full bg-blue-600 text-white p-3 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50",
                        children: loading ? "กำลังบันทึก..." : "บันทึกข้อมูล"
                    }, void 0, false, {
                        fileName: "[project]/app/student/profile/ProfileForm.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleLogout,
                        type: "button",
                        className: "w-full bg-white text-red-500 border border-red-200 p-3 rounded-xl font-bold hover:bg-red-50 transition-colors",
                        children: "ออกจากระบบ"
                    }, void 0, false, {
                        fileName: "[project]/app/student/profile/ProfileForm.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/student/profile/ProfileForm.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/student/profile/ProfileForm.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b88cb303._.js.map