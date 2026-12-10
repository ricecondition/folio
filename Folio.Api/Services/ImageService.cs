using SkiaSharp;

namespace Folio.Api.Services;

public static class ImageService
{    
    public static bool IsBlurred(SKBitmap bitmap, double threshold = 100.0)
    {
        if (bitmap is null) throw new InvalidOperationException("Unable to decode image bytes.");
        return ComputeLaplacianVariance(bitmap) < threshold;
    }

    public static bool IsBlurred(byte[] imageBytes, double threshold = 100.0)
    {
        using var bitmap = SKBitmap.Decode(imageBytes);
        if (bitmap is null) throw new InvalidOperationException("Unable to decode image bytes.");

        return ComputeLaplacianVariance(bitmap) < threshold;
    }

    private static double ComputeLaplacianVariance(SKBitmap bitmap)
    {
        int width = bitmap.Width;
        int height = bitmap.Height;

        if (width < 3 || height < 3)
            return 0.0;

        // Precompute grayscale luminance buffer (0..255) once so each neighbor is read cleanly
        byte[] gray = new byte[width * height];
        for (int y = 0; y < height; y++)
        {
            for (int x = 0; x < width; x++)
            {
                SKColor c = bitmap.GetPixel(x, y);
                // Rec. 601 / perceptual luma approximation matching typical 8-bit grayscale conversion
                gray[(y * width) + x] = (byte)((0.299 * c.Red) + (0.587 * c.Green) + (0.114 * c.Blue));
            }
        }

        double count = 0;
        double mean = 0.0;
        double m2 = 0.0;

        for (int y = 1; y < height - 1; y++)
        {
            int prevRow = (y - 1) * width;
            int currRow = y * width;
            int nextRow = (y + 1) * width;

            for (int x = 1; x < width - 1; x++)
            {
                int laplacian =
                    gray[prevRow + x] +
                    gray[currRow + x - 1] +
                    gray[currRow + x + 1] +
                    gray[nextRow + x] -
                    (4 * gray[currRow + x]);

                count++;
                double delta = laplacian - mean;
                mean += delta / count;
                double delta2 = laplacian - mean;
                m2 += delta * delta2;
            }
        }

        return count > 1 ? m2 / (count - 1) : 0.0;
    }
}