const ErrorMsg = ({ message }) => {
    if (!message) {
        return null;
    }

    return (
        <div className="auth-error" role="alert">
            <strong aria-hidden="true">!</strong>
            <span>{message}</span>
        </div>
    )
}
export default ErrorMsg