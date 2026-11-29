type ErrorDisplayProps = {
    message: string;
    setMessage?: (message: string | null) => void

};

const ErrorDisplay = (props: ErrorDisplayProps) => {
    return (
        <div className="flex flex-col justify-center items-center h-full p-4 text-center">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-red-500 shrink-0 h-16 w-16 mb-4"
                fill="none"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
            <h1 className="text-sm md:text-lg text-red-600 font-bold">{props.message}</h1>
            <p className="text-red-500 mt-2">Please try again or contact support.</p>
            <br/>
            {
                props.setMessage && <button className="btn btn-info btn-wide" onClick={() => props.setMessage!(null)}>Ok</button>
            }
        </div>
    );
};

export default ErrorDisplay;
