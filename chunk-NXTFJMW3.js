import {
  Extension
} from "./chunk-42BGUG2S.js";

// projects/editor/extensions/enter/index.ts
var TuiCustomEnter = Extension.create({
  name: "customEnter",
  addKeyboardShortcuts() {
    return {
      Enter: ({ editor }) => {
        if (editor.isActive("summary")) {
          editor.commands.selectNodeForward();
          editor.commands.focus(editor.state.selection.anchor + 1);
          if (typeof document !== "undefined") {
            editor.view.nodeDOM(editor.state.selection.anchor)?.parentElement?.closest("details")?.querySelector('[data-type="details-content"]')?.prepend(document.createElement("p"));
          }
          return false;
        }
        return this.editor.chain().createParagraphNear().run();
      }
    };
  }
});

export {
  TuiCustomEnter
};
//# sourceMappingURL=chunk-NXTFJMW3.js.map
