/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/images/pexels-elevate-1267320.jpg"
/*!***********************************************!*\
  !*** ./src/images/pexels-elevate-1267320.jpg ***!
  \***********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "4232af364e8af86032a2.jpg";

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_domAdd_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/domAdd.js */ \"./src/modules/domAdd.js\");\n/* harmony import */ var _modules_menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/menu.js */ \"./src/modules/menu.js\");\n/* harmony import */ var _modules_about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/about.js */ \"./src/modules/about.js\");\n\n\n\n\nconst bodyElements = document.querySelectorAll(\"body>*\");\n\n(0,_modules_domAdd_js__WEBPACK_IMPORTED_MODULE_0__.addElements)();\n\nconst menuButton = document.querySelector(\"#menuButton\");\nmenuButton.addEventListener(\"click\", _modules_menu_js__WEBPACK_IMPORTED_MODULE_1__.showMenu);\n\nconst aboutButton = document.querySelector(\"#aboutButton\");\naboutButton.addEventListener(\"click\", _modules_about_js__WEBPACK_IMPORTED_MODULE_2__.showAbout);\n\nconst homeButton = document.querySelector(\"#homeButton\");\nhomeButton.addEventListener(\"click\", _modules_domAdd_js__WEBPACK_IMPORTED_MODULE_0__.addElements);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFrRDtBQUNMO0FBQ0U7O0FBRS9DOztBQUVBLCtEQUFXOztBQUVYO0FBQ0EscUNBQXFDLHNEQUFROztBQUU3QztBQUNBLHNDQUFzQyx3REFBUzs7QUFFL0M7QUFDQSxxQ0FBcUMsMkRBQVciLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0dXJhbnRwYWdlLy4vc3JjL2luZGV4LmpzP2I2MzUiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgYWRkRWxlbWVudHMgfSBmcm9tIFwiLi9tb2R1bGVzL2RvbUFkZC5qc1wiO1xuaW1wb3J0IHsgc2hvd01lbnUgfSBmcm9tIFwiLi9tb2R1bGVzL21lbnUuanNcIjtcbmltcG9ydCB7IHNob3dBYm91dCB9IGZyb20gXCIuL21vZHVsZXMvYWJvdXQuanNcIjtcblxuY29uc3QgYm9keUVsZW1lbnRzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcImJvZHk+KlwiKTtcblxuYWRkRWxlbWVudHMoKTtcblxuY29uc3QgbWVudUJ1dHRvbiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjbWVudUJ1dHRvblwiKTtcbm1lbnVCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIHNob3dNZW51KTtcblxuY29uc3QgYWJvdXRCdXR0b24gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2Fib3V0QnV0dG9uXCIpO1xuYWJvdXRCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIHNob3dBYm91dCk7XG5cbmNvbnN0IGhvbWVCdXR0b24gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2hvbWVCdXR0b25cIik7XG5ob21lQnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBhZGRFbGVtZW50cyk7XG4iXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/modules/about.js"
/*!******************************!*\
  !*** ./src/modules/about.js ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   showAbout: () => (/* binding */ showAbout)\n/* harmony export */ });\nfunction showAbout() {\n    const h1Element = document.createElement(\"h1\");\n    h1Element.textContent = \"About\";\n\n    const paragraph = document.createElement(\"p\");\n    paragraph.textContent = \"Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda omnis molestiae molestias quidem vel ut repudiandae quo? Quam, eius ab! Consequatur animi dolor autem. Deserunt tenetur cum dolores quod dolor.\";\n\n    const contentDiv = document.querySelector(\"#content\");\n    contentDiv.innerHTML = \"\";\n    contentDiv.append(h1Element, paragraph);\n}\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbW9kdWxlcy9hYm91dC5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0dXJhbnRwYWdlLy4vc3JjL21vZHVsZXMvYWJvdXQuanM/YThmYSJdLCJzb3VyY2VzQ29udGVudCI6WyJmdW5jdGlvbiBzaG93QWJvdXQoKSB7XG4gICAgY29uc3QgaDFFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICAgIGgxRWxlbWVudC50ZXh0Q29udGVudCA9IFwiQWJvdXRcIjtcblxuICAgIGNvbnN0IHBhcmFncmFwaCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICAgIHBhcmFncmFwaC50ZXh0Q29udGVudCA9IFwiTG9yZW0gaXBzdW0gZG9sb3Igc2l0IGFtZXQgY29uc2VjdGV0dXIgYWRpcGlzaWNpbmcgZWxpdC4gQXNzdW1lbmRhIG9tbmlzIG1vbGVzdGlhZSBtb2xlc3RpYXMgcXVpZGVtIHZlbCB1dCByZXB1ZGlhbmRhZSBxdW8/IFF1YW0sIGVpdXMgYWIhIENvbnNlcXVhdHVyIGFuaW1pIGRvbG9yIGF1dGVtLiBEZXNlcnVudCB0ZW5ldHVyIGN1bSBkb2xvcmVzIHF1b2QgZG9sb3IuXCI7XG5cbiAgICBjb25zdCBjb250ZW50RGl2ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNjb250ZW50XCIpO1xuICAgIGNvbnRlbnREaXYuaW5uZXJIVE1MID0gXCJcIjtcbiAgICBjb250ZW50RGl2LmFwcGVuZChoMUVsZW1lbnQsIHBhcmFncmFwaCk7XG59XG5cbmV4cG9ydCB7c2hvd0Fib3V0fTsiXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/modules/about.js\n\n}");

/***/ },

/***/ "./src/modules/domAdd.js"
/*!*******************************!*\
  !*** ./src/modules/domAdd.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   addElements: () => (/* binding */ addElements)\n/* harmony export */ });\n/* harmony import */ var _images_pexels_elevate_1267320_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../images/pexels-elevate-1267320.jpg */ \"./src/images/pexels-elevate-1267320.jpg\");\n\n\nfunction addElements() {\n    const imgElement = document.createElement(\"img\");\n    imgElement.src = _images_pexels_elevate_1267320_jpg__WEBPACK_IMPORTED_MODULE_0__;\n    imgElement.alt = \"restaurant photo\";\n    imgElement.style.width = \"720px\";\n\n    const h1Element = document.createElement(\"h1\");\n    h1Element.textContent = \"Restaurant Home\";\n\n    const pElement = document.createElement(\"p\");\n    pElement.textContent = \"Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda omnis molestiae molestias quidem vel ut repudiandae quo? Quam, eius ab! Consequatur animi dolor autem. Deserunt tenetur cum dolores quod dolor.\";\n\n    const homeText = document.createElement(\"article\");\n    homeText.append(h1Element,pElement);\n\n    const contentDiv = document.querySelector(\"#content\");\n    contentDiv.innerHTML = \"\";\n    contentDiv.append(imgElement, homeText);\n}\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbW9kdWxlcy9kb21BZGQuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBbUU7O0FBRW5FO0FBQ0E7QUFDQSxxQkFBcUIsK0RBQWU7QUFDcEM7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3R1cmFudHBhZ2UvLi9zcmMvbW9kdWxlcy9kb21BZGQuanM/MTNiNiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgcmVzdGF1cmFudEltYWdlIGZyb20gXCIuLi9pbWFnZXMvcGV4ZWxzLWVsZXZhdGUtMTI2NzMyMC5qcGdcIjtcblxuZnVuY3Rpb24gYWRkRWxlbWVudHMoKSB7XG4gICAgY29uc3QgaW1nRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIik7XG4gICAgaW1nRWxlbWVudC5zcmMgPSByZXN0YXVyYW50SW1hZ2U7XG4gICAgaW1nRWxlbWVudC5hbHQgPSBcInJlc3RhdXJhbnQgcGhvdG9cIjtcbiAgICBpbWdFbGVtZW50LnN0eWxlLndpZHRoID0gXCI3MjBweFwiO1xuXG4gICAgY29uc3QgaDFFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICAgIGgxRWxlbWVudC50ZXh0Q29udGVudCA9IFwiUmVzdGF1cmFudCBIb21lXCI7XG5cbiAgICBjb25zdCBwRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICAgIHBFbGVtZW50LnRleHRDb250ZW50ID0gXCJMb3JlbSBpcHN1bSBkb2xvciBzaXQgYW1ldCBjb25zZWN0ZXR1ciBhZGlwaXNpY2luZyBlbGl0LiBBc3N1bWVuZGEgb21uaXMgbW9sZXN0aWFlIG1vbGVzdGlhcyBxdWlkZW0gdmVsIHV0IHJlcHVkaWFuZGFlIHF1bz8gUXVhbSwgZWl1cyBhYiEgQ29uc2VxdWF0dXIgYW5pbWkgZG9sb3IgYXV0ZW0uIERlc2VydW50IHRlbmV0dXIgY3VtIGRvbG9yZXMgcXVvZCBkb2xvci5cIjtcblxuICAgIGNvbnN0IGhvbWVUZXh0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImFydGljbGVcIik7XG4gICAgaG9tZVRleHQuYXBwZW5kKGgxRWxlbWVudCxwRWxlbWVudCk7XG5cbiAgICBjb25zdCBjb250ZW50RGl2ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNjb250ZW50XCIpO1xuICAgIGNvbnRlbnREaXYuaW5uZXJIVE1MID0gXCJcIjtcbiAgICBjb250ZW50RGl2LmFwcGVuZChpbWdFbGVtZW50LCBob21lVGV4dCk7XG59XG5cbmV4cG9ydCB7YWRkRWxlbWVudHN9OyJdLCJuYW1lcyI6W10sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/modules/domAdd.js\n\n}");

/***/ },

/***/ "./src/modules/menu.js"
/*!*****************************!*\
  !*** ./src/modules/menu.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   showMenu: () => (/* binding */ showMenu)\n/* harmony export */ });\nfunction showMenu() {\n    const h1Element = document.createElement(\"h1\");\n    h1Element.textContent = \"Menu\";\n\n    const menu = document.createElement(\"ul\");\n    \n    const item1 = document.createElement(\"li\");\n    item1.textContent = \"item1\";\n\n    const item2 = document.createElement(\"li\");\n    item2.textContent = \"item2\";\n\n        const item3 = document.createElement(\"li\");\n    item3.textContent = \"item3\";\n\n        const item4 = document.createElement(\"li\");\n    item4.textContent = \"item4\";\n\n        const item5 = document.createElement(\"li\");\n    item5.textContent = \"item5\";\n\n        const item6 = document.createElement(\"li\");\n    item6.textContent = \"item6\";\n\n    const item7 = document.createElement(\"li\");\n    item7.textContent = \"item7\";\n\n    menu.append(item1, item2, item3, item4, item5, item6, item7);\n\n    const contentDiv = document.querySelector(\"#content\");\n    contentDiv.innerHTML = \"\";\n    contentDiv.append(h1Element,menu);\n}\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbW9kdWxlcy9tZW51LmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0dXJhbnRwYWdlLy4vc3JjL21vZHVsZXMvbWVudS5qcz8yZmFkIl0sInNvdXJjZXNDb250ZW50IjpbImZ1bmN0aW9uIHNob3dNZW51KCkge1xuICAgIGNvbnN0IGgxRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcbiAgICBoMUVsZW1lbnQudGV4dENvbnRlbnQgPSBcIk1lbnVcIjtcblxuICAgIGNvbnN0IG1lbnUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwidWxcIik7XG4gICAgXG4gICAgY29uc3QgaXRlbTEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwibGlcIik7XG4gICAgaXRlbTEudGV4dENvbnRlbnQgPSBcIml0ZW0xXCI7XG5cbiAgICBjb25zdCBpdGVtMiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsaVwiKTtcbiAgICBpdGVtMi50ZXh0Q29udGVudCA9IFwiaXRlbTJcIjtcblxuICAgICAgICBjb25zdCBpdGVtMyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsaVwiKTtcbiAgICBpdGVtMy50ZXh0Q29udGVudCA9IFwiaXRlbTNcIjtcblxuICAgICAgICBjb25zdCBpdGVtNCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsaVwiKTtcbiAgICBpdGVtNC50ZXh0Q29udGVudCA9IFwiaXRlbTRcIjtcblxuICAgICAgICBjb25zdCBpdGVtNSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsaVwiKTtcbiAgICBpdGVtNS50ZXh0Q29udGVudCA9IFwiaXRlbTVcIjtcblxuICAgICAgICBjb25zdCBpdGVtNiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsaVwiKTtcbiAgICBpdGVtNi50ZXh0Q29udGVudCA9IFwiaXRlbTZcIjtcblxuICAgIGNvbnN0IGl0ZW03ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgIGl0ZW03LnRleHRDb250ZW50ID0gXCJpdGVtN1wiO1xuXG4gICAgbWVudS5hcHBlbmQoaXRlbTEsIGl0ZW0yLCBpdGVtMywgaXRlbTQsIGl0ZW01LCBpdGVtNiwgaXRlbTcpO1xuXG4gICAgY29uc3QgY29udGVudERpdiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcbiAgICBjb250ZW50RGl2LmlubmVySFRNTCA9IFwiXCI7XG4gICAgY29udGVudERpdi5hcHBlbmQoaDFFbGVtZW50LG1lbnUpO1xufVxuXG5leHBvcnQge3Nob3dNZW51fTsiXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/modules/menu.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;