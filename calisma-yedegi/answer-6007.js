import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/@fs/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx");const useEffect = __vite__cjsImport0_react["useEffect"]; const useEffectEvent = __vite__cjsImport0_react["useEffectEvent"];const _jsxDEV = __vite__cjsImport10_react_jsxDevRuntime["jsxDEV"];import __vite__cjsImport0_react from "/node_modules/.cache/storybook/11.1.0/c3560edb7041896bde9f09c32d78639e02fab691c66fdc41ea4130e19dfabe0c/sb-vite/deps/react.js?v=eb35e5d6";
import { CloseIcon } from "/@fs/home/user/tofygo-design-system/packages/icons/src/index.ts?t=1798125417318";
import { AnswerGroup } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/AnswerGroup/AnswerGroup.tsx?t=1798138744838";
import { FeedbackBar } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/FeedbackBar/FeedbackBar.tsx?t=1798138744838";
import { IconButton } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/IconButton/IconButton.tsx?t=1798138744838";
import { LessonProgress } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/LessonProgress/LessonProgress.tsx?t=1798138744838";
import { QuestionHeader } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/QuestionHeader/QuestionHeader.tsx?t=1798138744838";
import { SafeAreaScreen } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/SafeAreaScreen/SafeAreaScreen.tsx?t=1798138744838";
import { Stack } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/Stack/Stack.tsx?t=1798138744838";
import { commonTexts, useAnswerFlow, useAtLeast, useAudio, useMessages } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/index.ts?t=1798138744838";
var _jsxFileName = "/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx";
import __vite__cjsImport10_react_jsxDevRuntime from "/node_modules/.cache/storybook/11.1.0/c3560edb7041896bde9f09c32d78639e02fab691c66fdc41ea4130e19dfabe0c/sb-vite/deps/react_jsx-dev-runtime.js?v=eb35e5d6";
var _s = $RefreshSig$();
/** Cevap anı. Sıra değişmez: önce renk, sonra işaret ve cümle, en son Tofy. Şıklar yerinden oynamaz. */
export function Answer({ title, audio, options, answer, start, progress, onNext, onClose }) {
	_s();
	const talk = useAudio(audio);
	const flow = useAnswerFlow({
		answer,
		hasHint: false
	});
	const tall = useAtLeast("md", "height");
	const { close } = useMessages(commonTexts);
	const choose = useEffectEvent(() => start && flow.choose(start));
	useEffect(() => {
		choose();
	}, [start]);
	const next = () => {
		if (flow.isFinished) return onNext();
		talk.replay();
		flow.proceed();
	};
	return /* @__PURE__ */ _jsxDEV(SafeAreaScreen, {
		paw: "bottom-right",
		scroll: true,
		footer: /* @__PURE__ */ _jsxDEV(FeedbackBar, {
			kind: flow.feedback,
			playKey: flow.attempts,
			onAction: next
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 55
		}, this),
		children: [/* @__PURE__ */ _jsxDEV(Stack, {
			direction: "horizontal",
			gap: "sm",
			children: [/* @__PURE__ */ _jsxDEV(IconButton, {
				icon: CloseIcon,
				label: close,
				onPress: onClose
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 9
			}, this), /* @__PURE__ */ _jsxDEV(Stack, {
				grow: true,
				children: /* @__PURE__ */ _jsxDEV(LessonProgress, {
					value: progress.done + (flow.isFinished ? 1 : 0),
					total: progress.total
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 37,
			columnNumber: 7
		}, this), /* @__PURE__ */ _jsxDEV(Stack, {
			gap: "md",
			grow: true,
			children: [/* @__PURE__ */ _jsxDEV(QuestionHeader, {
				audio: talk,
				children: title
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 44,
				columnNumber: 9
			}, this), /* @__PURE__ */ _jsxDEV(AnswerGroup, {
				label: title,
				layout: "grid",
				size: tall ? "xl" : "lg",
				options: options.map((option) => ({
					...option,
					word: option.value
				})),
				flow
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 45,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 43,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 36,
		columnNumber: 5
	}, this);
}
_s(Answer, "iYKlwWuVeRRqisLUiMrtzGTQrv0=", false, function() {
	return [
		useAudio,
		useAnswerFlow,
		useAtLeast,
		useMessages,
		useEffectEvent
	];
});
_c = Answer;
var _c;
$RefreshReg$(_c, "Answer");
import * as RefreshRuntime from "/@react-refresh";
const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;
import * as __vite_react_currentExports from "/@fs/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx?t=1798138744838";
if (import.meta.hot && !inWebWorker) {
  if (!window.$RefreshReg$) {
    throw new Error(
      "@vitejs/plugin-react can't detect preamble. Something is wrong."
    );
  }

  const currentExports = __vite_react_currentExports;
  queueMicrotask(() => {
    RefreshRuntime.registerExportsForReactRefresh("/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
function $RefreshReg$(type, id) { return RefreshRuntime.register(type, "/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx" + ' ' + id); }
function $RefreshSig$() { return RefreshRuntime.createSignatureFunctionForTransform(); }

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBQUEsU0FBU0EsV0FBV0Msc0JBQXNCO0FBQzFDLFNBQVNDLGlCQUFpQjtBQUMxQixTQUFTQyxtQkFBbUI7QUFBeUYsU0FBU0MsbUJBQW1CO0FBQXlGLFNBQVNDLGtCQUFrQjtBQUF1RixTQUFTQyxzQkFBc0I7QUFBK0YsU0FBU0Msc0JBQXNCO0FBQStGLFNBQVNDLHNCQUFzQjtBQUErRixTQUFTQyxhQUFhO0FBQTZFLFNBQVNDLGFBQWFDLGVBQWVDLFlBQVlDLFVBQVVDLG1CQUFtQjs7Ozs7QUFnQnY0QixPQUFPLFNBQVNDLE9BQU8sRUFBRUMsT0FBT0MsT0FBT0MsU0FBU0MsUUFBUUMsT0FBT0MsVUFBVUMsUUFBUUMsV0FBd0I7O0NBQ3ZHLE1BQU1DLE9BQU9YLFNBQVNJLEtBQUs7Q0FDM0IsTUFBTVEsT0FBT2QsY0FBYztFQUFFUTtFQUFRTyxTQUFTO0NBQU0sQ0FBQztDQUNyRCxNQUFNQyxPQUFPZixXQUFXLE1BQU0sUUFBUTtDQUN0QyxNQUFNLEVBQUVnQixVQUFVZCxZQUFZSixXQUFXO0NBQ3pDLE1BQU1tQixTQUFTNUIscUJBQXFCbUIsU0FBU0ssS0FBS0ksT0FBT1QsS0FBSyxDQUFDO0NBQy9EcEIsZ0JBQWdCO0VBQ2Q2QixPQUFPO0NBQ1QsR0FBRyxDQUFDVCxLQUFLLENBQUM7Q0FFVixNQUFNVSxhQUFhO0VBQ2pCLElBQUlMLEtBQUtNLFlBQVksT0FBT1QsT0FBTztFQUNuQ0UsS0FBS1EsT0FBTztFQUNaUCxLQUFLUSxRQUFRO0NBQ2Y7Q0FFQSxPQUNFLHdCQUFDLGdCQUFEO0VBQWdCLEtBQUk7RUFBZTtFQUFPLFFBQVEsd0JBQUMsYUFBRDtHQUFhLE1BQU1SLEtBQUtTO0dBQVUsU0FBU1QsS0FBS1U7R0FBVSxVQUFVTDtFQUFNOzs7OztZQUE1SCxDQUNFLHdCQUFDLE9BQUQ7R0FBTyxXQUFVO0dBQWEsS0FBSTthQUFsQyxDQUNFLHdCQUFDLFlBQUQ7SUFBWSxNQUFNNUI7SUFBVyxPQUFPMEI7SUFBTyxTQUFTTDtHQUFTOzs7O2FBQzdELHdCQUFDLE9BQUQ7SUFBTztjQUNMLHdCQUFDLGdCQUFEO0tBQWdCLE9BQU9GLFNBQVNlLFFBQVFYLEtBQUtNLGFBQWEsSUFBSTtLQUFJLE9BQU9WLFNBQVNnQjtJQUFPOzs7OztHQUNwRjs7OztXQUNGOzs7OztZQUNQLHdCQUFDLE9BQUQ7R0FBTyxLQUFJO0dBQUs7YUFBaEIsQ0FDRSx3QkFBQyxnQkFBRDtJQUFnQixPQUFPYjtjQUFPUjtHQUFzQjs7OzthQUNwRCx3QkFBQyxhQUFEO0lBQWEsT0FBT0E7SUFBTyxRQUFPO0lBQU8sTUFBTVcsT0FBTyxPQUFPO0lBQU0sU0FBU1QsUUFBUW9CLEtBQUtDLFlBQVk7S0FBRSxHQUFHQTtLQUFRQyxNQUFNRCxPQUFPRTtJQUFNLEVBQUU7SUFBU2hCO0dBQU07Ozs7V0FDako7Ozs7O1VBQ087Ozs7OztBQUVwQjtBQTlCTzs7Ozs7Ozs7Q0E4QlAiLCJuYW1lcyI6WyJ1c2VFZmZlY3QiLCJ1c2VFZmZlY3RFdmVudCIsIkNsb3NlSWNvbiIsIkFuc3dlckdyb3VwIiwiRmVlZGJhY2tCYXIiLCJJY29uQnV0dG9uIiwiTGVzc29uUHJvZ3Jlc3MiLCJRdWVzdGlvbkhlYWRlciIsIlNhZmVBcmVhU2NyZWVuIiwiU3RhY2siLCJjb21tb25UZXh0cyIsInVzZUFuc3dlckZsb3ciLCJ1c2VBdExlYXN0IiwidXNlQXVkaW8iLCJ1c2VNZXNzYWdlcyIsIkFuc3dlciIsInRpdGxlIiwiYXVkaW8iLCJvcHRpb25zIiwiYW5zd2VyIiwic3RhcnQiLCJwcm9ncmVzcyIsIm9uTmV4dCIsIm9uQ2xvc2UiLCJ0YWxrIiwiZmxvdyIsImhhc0hpbnQiLCJ0YWxsIiwiY2xvc2UiLCJjaG9vc2UiLCJuZXh0IiwiaXNGaW5pc2hlZCIsInJlcGxheSIsInByb2NlZWQiLCJmZWVkYmFjayIsImF0dGVtcHRzIiwiZG9uZSIsInRvdGFsIiwibWFwIiwib3B0aW9uIiwid29yZCIsInZhbHVlIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbIkFuc3dlci50c3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VFZmZlY3RFdmVudCB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IENsb3NlSWNvbiB9IGZyb20gJ0B0b2Z5Z28vaWNvbnMnO1xuaW1wb3J0IHsgQW5zd2VyR3JvdXAgfSBmcm9tICcvaG9tZS91c2VyL3RvZnlnby1kZXNpZ24tc3lzdGVtL3BhY2thZ2VzL3JlYWN0LW5hdGl2ZS9zcmMvQW5zd2VyR3JvdXAvQW5zd2VyR3JvdXAudHN4JzsgaW1wb3J0IHsgRmVlZGJhY2tCYXIgfSBmcm9tICcvaG9tZS91c2VyL3RvZnlnby1kZXNpZ24tc3lzdGVtL3BhY2thZ2VzL3JlYWN0LW5hdGl2ZS9zcmMvRmVlZGJhY2tCYXIvRmVlZGJhY2tCYXIudHN4JzsgaW1wb3J0IHsgSWNvbkJ1dHRvbiB9IGZyb20gJy9ob21lL3VzZXIvdG9meWdvLWRlc2lnbi1zeXN0ZW0vcGFja2FnZXMvcmVhY3QtbmF0aXZlL3NyYy9JY29uQnV0dG9uL0ljb25CdXR0b24udHN4JzsgaW1wb3J0IHsgTGVzc29uUHJvZ3Jlc3MgfSBmcm9tICcvaG9tZS91c2VyL3RvZnlnby1kZXNpZ24tc3lzdGVtL3BhY2thZ2VzL3JlYWN0LW5hdGl2ZS9zcmMvTGVzc29uUHJvZ3Jlc3MvTGVzc29uUHJvZ3Jlc3MudHN4JzsgaW1wb3J0IHsgUXVlc3Rpb25IZWFkZXIgfSBmcm9tICcvaG9tZS91c2VyL3RvZnlnby1kZXNpZ24tc3lzdGVtL3BhY2thZ2VzL3JlYWN0LW5hdGl2ZS9zcmMvUXVlc3Rpb25IZWFkZXIvUXVlc3Rpb25IZWFkZXIudHN4JzsgaW1wb3J0IHsgU2FmZUFyZWFTY3JlZW4gfSBmcm9tICcvaG9tZS91c2VyL3RvZnlnby1kZXNpZ24tc3lzdGVtL3BhY2thZ2VzL3JlYWN0LW5hdGl2ZS9zcmMvU2FmZUFyZWFTY3JlZW4vU2FmZUFyZWFTY3JlZW4udHN4JzsgaW1wb3J0IHsgU3RhY2sgfSBmcm9tICcvaG9tZS91c2VyL3RvZnlnby1kZXNpZ24tc3lzdGVtL3BhY2thZ2VzL3JlYWN0LW5hdGl2ZS9zcmMvU3RhY2svU3RhY2sudHN4JzsgaW1wb3J0IHsgY29tbW9uVGV4dHMsIHVzZUFuc3dlckZsb3csIHVzZUF0TGVhc3QsIHVzZUF1ZGlvLCB1c2VNZXNzYWdlcyB9IGZyb20gJ0B0b2Z5Z28vcmVhY3QtbmF0aXZlJztcblxuZXhwb3J0IGludGVyZmFjZSBBbnN3ZXJQcm9wcyB7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGF1ZGlvOiBBdWRpb1NvdXJjZTtcbiAgb3B0aW9uczogeyB2YWx1ZTogV29yZE5hbWU7IGxhYmVsOiBzdHJpbmcgfVtdO1xuICBhbnN3ZXI6IFdvcmROYW1lO1xuICAvKiogVmVyaWxpcnNlIGVrcmFuIGJ1IMWfxLFra2EgYmFzxLFsbcSxxZ8gb2xhcmFrIGHDp8SxbMSxci4gQmVsZ2UgaWtpIGFuxLEgYsO2eWxlIHlhbiB5YW5hIGfDtnN0ZXJpci4gKi9cbiAgc3RhcnQ/OiBXb3JkTmFtZTtcbiAgLyoqIEfDtnJldmRla2kgeWVyaTogYGRvbmVgIGJpdGVuIHNvcnUgc2F5xLFzxLFkxLFyLiAqL1xuICBwcm9ncmVzczogeyBkb25lOiBudW1iZXI7IHRvdGFsOiBudW1iZXIgfTtcbiAgb25OZXh0OiAoKSA9PiB2b2lkO1xuICBvbkNsb3NlOiAoKSA9PiB2b2lkO1xufVxuXG4vKiogQ2V2YXAgYW7EsS4gU8SxcmEgZGXEn2nFn21lejogw7ZuY2UgcmVuaywgc29ucmEgacWfYXJldCB2ZSBjw7xtbGUsIGVuIHNvbiBUb2Z5LiDFnsSxa2xhciB5ZXJpbmRlbiBveW5hbWF6LiAqL1xuZXhwb3J0IGZ1bmN0aW9uIEFuc3dlcih7IHRpdGxlLCBhdWRpbywgb3B0aW9ucywgYW5zd2VyLCBzdGFydCwgcHJvZ3Jlc3MsIG9uTmV4dCwgb25DbG9zZSB9OiBBbnN3ZXJQcm9wcykge1xuICBjb25zdCB0YWxrID0gdXNlQXVkaW8oYXVkaW8pO1xuICBjb25zdCBmbG93ID0gdXNlQW5zd2VyRmxvdyh7IGFuc3dlciwgaGFzSGludDogZmFsc2UgfSk7XG4gIGNvbnN0IHRhbGwgPSB1c2VBdExlYXN0KCdtZCcsICdoZWlnaHQnKTtcbiAgY29uc3QgeyBjbG9zZSB9ID0gdXNlTWVzc2FnZXMoY29tbW9uVGV4dHMpO1xuICBjb25zdCBjaG9vc2UgPSB1c2VFZmZlY3RFdmVudCgoKSA9PiBzdGFydCAmJiBmbG93LmNob29zZShzdGFydCkpO1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNob29zZSgpO1xuICB9LCBbc3RhcnRdKTtcblxuICBjb25zdCBuZXh0ID0gKCkgPT4ge1xuICAgIGlmIChmbG93LmlzRmluaXNoZWQpIHJldHVybiBvbk5leHQoKTtcbiAgICB0YWxrLnJlcGxheSgpO1xuICAgIGZsb3cucHJvY2VlZCgpO1xuICB9O1xuXG4gIHJldHVybiAoXG4gICAgPFNhZmVBcmVhU2NyZWVuIHBhdz1cImJvdHRvbS1yaWdodFwiIHNjcm9sbCBmb290ZXI9ezxGZWVkYmFja0JhciBraW5kPXtmbG93LmZlZWRiYWNrfSBwbGF5S2V5PXtmbG93LmF0dGVtcHRzfSBvbkFjdGlvbj17bmV4dH0gLz59PlxuICAgICAgPFN0YWNrIGRpcmVjdGlvbj1cImhvcml6b250YWxcIiBnYXA9XCJzbVwiPlxuICAgICAgICA8SWNvbkJ1dHRvbiBpY29uPXtDbG9zZUljb259IGxhYmVsPXtjbG9zZX0gb25QcmVzcz17b25DbG9zZX0gLz5cbiAgICAgICAgPFN0YWNrIGdyb3c+XG4gICAgICAgICAgPExlc3NvblByb2dyZXNzIHZhbHVlPXtwcm9ncmVzcy5kb25lICsgKGZsb3cuaXNGaW5pc2hlZCA/IDEgOiAwKX0gdG90YWw9e3Byb2dyZXNzLnRvdGFsfSAvPlxuICAgICAgICA8L1N0YWNrPlxuICAgICAgPC9TdGFjaz5cbiAgICAgIDxTdGFjayBnYXA9XCJtZFwiIGdyb3c+XG4gICAgICAgIDxRdWVzdGlvbkhlYWRlciBhdWRpbz17dGFsa30+e3RpdGxlfTwvUXVlc3Rpb25IZWFkZXI+XG4gICAgICAgIDxBbnN3ZXJHcm91cCBsYWJlbD17dGl0bGV9IGxheW91dD1cImdyaWRcIiBzaXplPXt0YWxsID8gJ3hsJyA6ICdsZyd9IG9wdGlvbnM9e29wdGlvbnMubWFwKChvcHRpb24pID0+ICh7IC4uLm9wdGlvbiwgd29yZDogb3B0aW9uLnZhbHVlIH0pKX0gZmxvdz17Zmxvd30gLz5cbiAgICAgIDwvU3RhY2s+XG4gICAgPC9TYWZlQXJlYVNjcmVlbj5cbiAgKTtcbn1cbiJdLCJmaWxlIjoiL2hvbWUvdXNlci90b2Z5Z28tZGVzaWduLXN5c3RlbS9hcHBzL2RvY3Mvc3JjL3NjcmVlbnMvQW5zd2VyL0Fuc3dlci50c3gifQ==