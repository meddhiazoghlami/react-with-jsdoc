/**
 * @typedef {Object} ButtonProps
 * @property {string} label - Text shown inside the button
 * @property {() => void} onClick - Click handler
 */

/**
 * Primary button used across the app.
 *
 * @component
 * @param {ButtonProps} props
 * @returns {React.ReactElement}
 * @example
 * <Button label="Click me" onClick={() => alert('clicked')} />
 */
export function Button({ label, onClick }) {
    return (
      <button onClick={onClick} className="px-3 py-1 rounded">
        {label}
      </button>
    );
  }