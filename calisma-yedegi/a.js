import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/@fs/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx?v=1");const useEffect = __vite__cjsImport0_react["useEffect"]; const useEffectEvent = __vite__cjsImport0_react["useEffectEvent"];const _jsxDEV = __vite__cjsImport8_react_jsxDevRuntime["jsxDEV"];import __vite__cjsImport0_react from "/node_modules/.cache/storybook/11.1.0/c3560edb7041896bde9f09c32d78639e02fab691c66fdc41ea4130e19dfabe0c/sb-vite/deps/react.js?v=eb35e5d6";
import { AnswerGroup } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/AnswerGroup/AnswerGroup.tsx?t=1798138744838";
import { FeedbackBar } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/FeedbackBar/FeedbackBar.tsx?t=1798138744838";
import { LessonProgress } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/LessonProgress/LessonProgress.tsx?t=1798138744838";
import { QuestionHeader } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/QuestionHeader/QuestionHeader.tsx?t=1798138744838";
import { SafeAreaScreen } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/SafeAreaScreen/SafeAreaScreen.tsx?t=1798138744838";
import { Stack } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/Stack/Stack.tsx?t=1798138744838";
import { useAnswerFlow, useAtLeast, useAudio } from "/@fs/home/user/tofygo-design-system/packages/react-native/src/index.ts?t=1798138803728";
var _jsxFileName = "/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx?v=1";
import __vite__cjsImport8_react_jsxDevRuntime from "/node_modules/.cache/storybook/11.1.0/c3560edb7041896bde9f09c32d78639e02fab691c66fdc41ea4130e19dfabe0c/sb-vite/deps/react_jsx-dev-runtime.js?v=eb35e5d6";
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
			lineNumber: 34,
			columnNumber: 55
		}, this),
		children: [/* @__PURE__ */ _jsxDEV(LessonProgress, {
			value: progress.done + (flow.isFinished ? 1 : 0),
			total: progress.total,
			onClose
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 35,
			columnNumber: 7
		}, this), /* @__PURE__ */ _jsxDEV(Stack, {
			gap: "md",
			grow: true,
			children: [/* @__PURE__ */ _jsxDEV(QuestionHeader, {
				audio: talk,
				children: title
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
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
				lineNumber: 38,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 34,
		columnNumber: 5
	}, this);
}
_s(Answer, "Ksz8Sr49coDJRkx0d/PfzuiAtzM=", false, function() {
	return [
		useAudio,
		useAnswerFlow,
		useAtLeast,
		useEffectEvent
	];
});
_c = Answer;
var _c;
$RefreshReg$(_c, "Answer");
import * as RefreshRuntime from "/@react-refresh";
const inWebWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;
import * as __vite_react_currentExports from "/@fs/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx?v=1";
if (import.meta.hot && !inWebWorker) {
  if (!window.$RefreshReg$) {
    throw new Error(
      "@vitejs/plugin-react can't detect preamble. Something is wrong."
    );
  }

  const currentExports = __vite_react_currentExports;
  queueMicrotask(() => {
    RefreshRuntime.registerExportsForReactRefresh("/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx?v=1", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx?v=1", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}
function $RefreshReg$(type, id) { return RefreshRuntime.register(type, "/home/user/tofygo-design-system/apps/docs/src/screens/Answer/Answer.tsx?v=1" + ' ' + id); }
function $RefreshSig$() { return RefreshRuntime.createSignatureFunctionForTransform(); }

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBQUEsU0FBU0EsV0FBV0Msc0JBQXNCO0FBQzFDLFNBQVNDLG1CQUFtQjtBQUF5RixTQUFTQyxtQkFBbUI7QUFBeUYsU0FBU0Msc0JBQXNCO0FBQStGLFNBQVNDLHNCQUFzQjtBQUErRixTQUFTQyxzQkFBc0I7QUFBK0YsU0FBU0MsYUFBYTtBQUE2RSxTQUFTQyxlQUFlQyxZQUFZQyxnQkFBZ0I7Ozs7O0FBZ0IzdkIsT0FBTyxTQUFTQyxPQUFPLEVBQUVDLE9BQU9DLE9BQU9DLFNBQVNDLFFBQVFDLE9BQU9DLFVBQVVDLFFBQVFDLFdBQXdCOztDQUN2RyxNQUFNQyxPQUFPVixTQUFTRyxLQUFLO0NBQzNCLE1BQU1RLE9BQU9iLGNBQWM7RUFBRU87RUFBUU8sU0FBUztDQUFNLENBQUM7Q0FDckQsTUFBTUMsT0FBT2QsV0FBVyxNQUFNLFFBQVE7Q0FDdEMsTUFBTWUsU0FBU3ZCLHFCQUFxQmUsU0FBU0ssS0FBS0csT0FBT1IsS0FBSyxDQUFDO0NBQy9EaEIsZ0JBQWdCO0VBQ2R3QixPQUFPO0NBQ1QsR0FBRyxDQUFDUixLQUFLLENBQUM7Q0FFVixNQUFNUyxhQUFhO0VBQ2pCLElBQUlKLEtBQUtLLFlBQVksT0FBT1IsT0FBTztFQUNuQ0UsS0FBS08sT0FBTztFQUNaTixLQUFLTyxRQUFRO0NBQ2Y7Q0FFQSxPQUNFLHdCQUFDLGdCQUFEO0VBQWdCLEtBQUk7RUFBZTtFQUFPLFFBQVEsd0JBQUMsYUFBRDtHQUFhLE1BQU1QLEtBQUtRO0dBQVUsU0FBU1IsS0FBS1M7R0FBVSxVQUFVTDtFQUFNOzs7OztZQUE1SCxDQUNFLHdCQUFDLGdCQUFEO0dBQWdCLE9BQU9SLFNBQVNjLFFBQVFWLEtBQUtLLGFBQWEsSUFBSTtHQUFJLE9BQU9ULFNBQVNlO0dBQWdCYjtFQUFTOzs7O1lBQzNHLHdCQUFDLE9BQUQ7R0FBTyxLQUFJO0dBQUs7YUFBaEIsQ0FDRSx3QkFBQyxnQkFBRDtJQUFnQixPQUFPQztjQUFPUjtHQUFzQjs7OzthQUNwRCx3QkFBQyxhQUFEO0lBQWEsT0FBT0E7SUFBTyxRQUFPO0lBQU8sTUFBTVcsT0FBTyxPQUFPO0lBQU0sU0FBU1QsUUFBUW1CLEtBQUtDLFlBQVk7S0FBRSxHQUFHQTtLQUFRQyxNQUFNRCxPQUFPRTtJQUFNLEVBQUU7SUFBU2Y7R0FBTTs7OztXQUNqSjs7Ozs7VUFDTzs7Ozs7O0FBRXBCO0FBeEJPOzs7Ozs7O0NBd0JQIiwibmFtZXMiOlsidXNlRWZmZWN0IiwidXNlRWZmZWN0RXZlbnQiLCJBbnN3ZXJHcm91cCIsIkZlZWRiYWNrQmFyIiwiTGVzc29uUHJvZ3Jlc3MiLCJRdWVzdGlvbkhlYWRlciIsIlNhZmVBcmVhU2NyZWVuIiwiU3RhY2siLCJ1c2VBbnN3ZXJGbG93IiwidXNlQXRMZWFzdCIsInVzZUF1ZGlvIiwiQW5zd2VyIiwidGl0bGUiLCJhdWRpbyIsIm9wdGlvbnMiLCJhbnN3ZXIiLCJzdGFydCIsInByb2dyZXNzIiwib25OZXh0Iiwib25DbG9zZSIsInRhbGsiLCJmbG93IiwiaGFzSGludCIsInRhbGwiLCJjaG9vc2UiLCJuZXh0IiwiaXNGaW5pc2hlZCIsInJlcGxheSIsInByb2NlZWQiLCJmZWVkYmFjayIsImF0dGVtcHRzIiwiZG9uZSIsInRvdGFsIiwibWFwIiwib3B0aW9uIiwid29yZCIsInZhbHVlIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VzIjpbIkFuc3dlci50c3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VFZmZlY3RFdmVudCB9IGZyb20gJ3JlYWN0JztcbmltcG9ydCB7IEFuc3dlckdyb3VwIH0gZnJvbSAnL2hvbWUvdXNlci90b2Z5Z28tZGVzaWduLXN5c3RlbS9wYWNrYWdlcy9yZWFjdC1uYXRpdmUvc3JjL0Fuc3dlckdyb3VwL0Fuc3dlckdyb3VwLnRzeCc7IGltcG9ydCB7IEZlZWRiYWNrQmFyIH0gZnJvbSAnL2hvbWUvdXNlci90b2Z5Z28tZGVzaWduLXN5c3RlbS9wYWNrYWdlcy9yZWFjdC1uYXRpdmUvc3JjL0ZlZWRiYWNrQmFyL0ZlZWRiYWNrQmFyLnRzeCc7IGltcG9ydCB7IExlc3NvblByb2dyZXNzIH0gZnJvbSAnL2hvbWUvdXNlci90b2Z5Z28tZGVzaWduLXN5c3RlbS9wYWNrYWdlcy9yZWFjdC1uYXRpdmUvc3JjL0xlc3NvblByb2dyZXNzL0xlc3NvblByb2dyZXNzLnRzeCc7IGltcG9ydCB7IFF1ZXN0aW9uSGVhZGVyIH0gZnJvbSAnL2hvbWUvdXNlci90b2Z5Z28tZGVzaWduLXN5c3RlbS9wYWNrYWdlcy9yZWFjdC1uYXRpdmUvc3JjL1F1ZXN0aW9uSGVhZGVyL1F1ZXN0aW9uSGVhZGVyLnRzeCc7IGltcG9ydCB7IFNhZmVBcmVhU2NyZWVuIH0gZnJvbSAnL2hvbWUvdXNlci90b2Z5Z28tZGVzaWduLXN5c3RlbS9wYWNrYWdlcy9yZWFjdC1uYXRpdmUvc3JjL1NhZmVBcmVhU2NyZWVuL1NhZmVBcmVhU2NyZWVuLnRzeCc7IGltcG9ydCB7IFN0YWNrIH0gZnJvbSAnL2hvbWUvdXNlci90b2Z5Z28tZGVzaWduLXN5c3RlbS9wYWNrYWdlcy9yZWFjdC1uYXRpdmUvc3JjL1N0YWNrL1N0YWNrLnRzeCc7IGltcG9ydCB7IHVzZUFuc3dlckZsb3csIHVzZUF0TGVhc3QsIHVzZUF1ZGlvIH0gZnJvbSAnQHRvZnlnby9yZWFjdC1uYXRpdmUnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFuc3dlclByb3BzIHtcbiAgdGl0bGU6IHN0cmluZztcbiAgYXVkaW86IEF1ZGlvU291cmNlO1xuICBvcHRpb25zOiB7IHZhbHVlOiBXb3JkTmFtZTsgbGFiZWw6IHN0cmluZyB9W107XG4gIGFuc3dlcjogV29yZE5hbWU7XG4gIC8qKiBWZXJpbGlyc2UgZWtyYW4gYnUgxZ/EsWtrYSBiYXPEsWxtxLHFnyBvbGFyYWsgYcOnxLFsxLFyLiBCZWxnZSBpa2kgYW7EsSBiw7Z5bGUgeWFuIHlhbmEgZ8O2c3RlcmlyLiAqL1xuICBzdGFydD86IFdvcmROYW1lO1xuICAvKiogR8O2cmV2ZGVraSB5ZXJpOiBgZG9uZWAgYml0ZW4gc29ydSBzYXnEsXPEsWTEsXIuICovXG4gIHByb2dyZXNzOiB7IGRvbmU6IG51bWJlcjsgdG90YWw6IG51bWJlciB9O1xuICBvbk5leHQ6ICgpID0+IHZvaWQ7XG4gIG9uQ2xvc2U6ICgpID0+IHZvaWQ7XG59XG5cbi8qKiBDZXZhcCBhbsSxLiBTxLFyYSBkZcSfacWfbWV6OiDDtm5jZSByZW5rLCBzb25yYSBpxZ9hcmV0IHZlIGPDvG1sZSwgZW4gc29uIFRvZnkuIMWexLFrbGFyIHllcmluZGVuIG95bmFtYXouICovXG5leHBvcnQgZnVuY3Rpb24gQW5zd2VyKHsgdGl0bGUsIGF1ZGlvLCBvcHRpb25zLCBhbnN3ZXIsIHN0YXJ0LCBwcm9ncmVzcywgb25OZXh0LCBvbkNsb3NlIH06IEFuc3dlclByb3BzKSB7XG4gIGNvbnN0IHRhbGsgPSB1c2VBdWRpbyhhdWRpbyk7XG4gIGNvbnN0IGZsb3cgPSB1c2VBbnN3ZXJGbG93KHsgYW5zd2VyLCBoYXNIaW50OiBmYWxzZSB9KTtcbiAgY29uc3QgdGFsbCA9IHVzZUF0TGVhc3QoJ21kJywgJ2hlaWdodCcpO1xuICBjb25zdCBjaG9vc2UgPSB1c2VFZmZlY3RFdmVudCgoKSA9PiBzdGFydCAmJiBmbG93LmNob29zZShzdGFydCkpO1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNob29zZSgpO1xuICB9LCBbc3RhcnRdKTtcblxuICBjb25zdCBuZXh0ID0gKCkgPT4ge1xuICAgIGlmIChmbG93LmlzRmluaXNoZWQpIHJldHVybiBvbk5leHQoKTtcbiAgICB0YWxrLnJlcGxheSgpO1xuICAgIGZsb3cucHJvY2VlZCgpO1xuICB9O1xuXG4gIHJldHVybiAoXG4gICAgPFNhZmVBcmVhU2NyZWVuIHBhdz1cImJvdHRvbS1yaWdodFwiIHNjcm9sbCBmb290ZXI9ezxGZWVkYmFja0JhciBraW5kPXtmbG93LmZlZWRiYWNrfSBwbGF5S2V5PXtmbG93LmF0dGVtcHRzfSBvbkFjdGlvbj17bmV4dH0gLz59PlxuICAgICAgPExlc3NvblByb2dyZXNzIHZhbHVlPXtwcm9ncmVzcy5kb25lICsgKGZsb3cuaXNGaW5pc2hlZCA/IDEgOiAwKX0gdG90YWw9e3Byb2dyZXNzLnRvdGFsfSBvbkNsb3NlPXtvbkNsb3NlfSAvPlxuICAgICAgPFN0YWNrIGdhcD1cIm1kXCIgZ3Jvdz5cbiAgICAgICAgPFF1ZXN0aW9uSGVhZGVyIGF1ZGlvPXt0YWxrfT57dGl0bGV9PC9RdWVzdGlvbkhlYWRlcj5cbiAgICAgICAgPEFuc3dlckdyb3VwIGxhYmVsPXt0aXRsZX0gbGF5b3V0PVwiZ3JpZFwiIHNpemU9e3RhbGwgPyAneGwnIDogJ2xnJ30gb3B0aW9ucz17b3B0aW9ucy5tYXAoKG9wdGlvbikgPT4gKHsgLi4ub3B0aW9uLCB3b3JkOiBvcHRpb24udmFsdWUgfSkpfSBmbG93PXtmbG93fSAvPlxuICAgICAgPC9TdGFjaz5cbiAgICA8L1NhZmVBcmVhU2NyZWVuPlxuICApO1xufVxuIl0sImZpbGUiOiIvaG9tZS91c2VyL3RvZnlnby1kZXNpZ24tc3lzdGVtL2FwcHMvZG9jcy9zcmMvc2NyZWVucy9BbnN3ZXIvQW5zd2VyLnRzeCJ9