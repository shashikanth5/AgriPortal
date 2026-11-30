export default function SubmitConfirmation({
  confirmed,
  onChange,
  id = 'submit-confirm',
  error = '',
}) {
  return (
    <div className="submit-confirm">
      <p className="submit-confirm-warn" role="status">
        <span className="submit-confirm-icon" aria-hidden="true">⚠️</span>
        Please check the details below carefully before submitting.
      </p>
      <label className="submit-confirm-check" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          checked={confirmed}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className="submit-confirm-tick" aria-hidden="true">✅</span>
        <span>I have reviewed all the details and confirm that the information provided is correct.</span>
      </label>
      {error ? (
        <p className="submit-block-error" role="alert">
          <span aria-hidden="true">⚠️</span>
          {error}
        </p>
      ) : null}
    </div>
  );
}
