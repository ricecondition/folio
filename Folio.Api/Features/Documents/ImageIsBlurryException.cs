namespace Folio.Api.Features.Documents;

public class ImageIsBlurryException : Exception
{
    public ImageIsBlurryException()
    {
    }

    public ImageIsBlurryException(string message)
        : base(message)
    {
    }

    public ImageIsBlurryException(string message, Exception innerException)
        : base(message, innerException)
    {
    }
}