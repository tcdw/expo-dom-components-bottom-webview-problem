'use dom';

import './my-rich-editor.css';

// eslint-disable-next-line no-empty-pattern
export default function MyRichEditor({}: {
  dom?: import('expo/dom').DOMProps;
}) {
  return (
    <div className="editor">
      <p>Pretending this is a toolbar</p>
      <textarea placeholder="after focusing on this, the scrolling problem appears"></textarea>
    </div>
  );
}
