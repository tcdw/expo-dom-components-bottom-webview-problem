'use dom';

import './my-rich-editor.css';

export default function MyRichEditor() {
  return (
    <div className="editor">
      <p>Pretending this is a toolbar</p>
      <textarea placeholder="after focusing on this, the scrolling problem appears"></textarea>
    </div>
  );
}
