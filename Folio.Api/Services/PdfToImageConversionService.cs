using PDFtoImage;
using SkiaSharp;

namespace Folio.Api.Services;

public static class PdfToImageConversionService
{
    public static List<SKBitmap> ConvertToImages(byte[] pdfBytes, int dpi = 150)
    {
    
        using var stream = new MemoryStream(pdfBytes);
        #pragma warning disable CA1416 // Validate platform compatibility
        var images = Conversion.ToImages(stream, leaveOpen: true, options: new RenderOptions(Dpi: dpi));
        #pragma warning restore CA1416 // Validate platform compatibility
        return images.ToList();
    }
}
