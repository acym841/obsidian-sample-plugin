export const Errors = (props: {errors: Error[]}) => {
    const errors = props.errors.map(
        (error, idx) => <Error key={"error-"+idx} error={error} />,
    );
    return (
        <div className="errors-container">
            {errors}
        </div>
    );
};

const Error = (props: {error: Error}) => {
    const {message} = props.error;
    return <h4 className="error">{message}</h4>;
};