import ErrorDisplay from "~/components/ErrorDisplay";
import Spinner from "~/components/Spinner";

type LoadingErrorWrapperProps = {
    isLoading: boolean;
    errorMessage: string | null;
    setErrorMessage?: (errorMessage: string | null) => void
    children: React.ReactNode; // The component to render when not loading and no error
    loadingMessage?: string; // Optional message for the spinner
};

const LoadingErrorWrapper: React.FC<LoadingErrorWrapperProps> = ({
    isLoading,
    errorMessage,
    setErrorMessage,
    children,
    loadingMessage = "Loading data...", // Default loading message
}) => {
    if (errorMessage) {
        return <ErrorDisplay message={errorMessage} setMessage={setErrorMessage}/>;
    }
    if (isLoading) {
        return <Spinner message={loadingMessage} />;
    }
    return <>{children}</>;
};

export default LoadingErrorWrapper;
