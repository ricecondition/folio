using SixLabors.ImageSharp;
using SixLabors.ImageSharp.PixelFormats;

namespace Folio.Api.Services;

public static class ImageService
{
    public static bool IsBlurred(byte[] imageBytes, double threshold = 100.0)
    {
        using Image<L8> image = Image.Load<L8>(imageBytes);
        return ComputeLaplacianVariance(image) < threshold;
    }

    private static double ComputeLaplacianVariance(Image<L8> image)
    {
        int width = image.Width;
        int height = image.Height;

        if (width < 3 || height < 3)
            return 0.0;

        double count = 0;
        double mean = 0.0;
        double m2 = 0.0;

        image.ProcessPixelRows(accessor =>
        {
            for (int y = 1; y < height - 1; y++)
            {
                ReadOnlySpan<L8> prevRow = accessor.GetRowSpan(y - 1);
                ReadOnlySpan<L8> currRow = accessor.GetRowSpan(y);
                ReadOnlySpan<L8> nextRow = accessor.GetRowSpan(y + 1);

                for (int x = 1; x < width - 1; x++)
                {
                    // 3x3 Laplacian kernel:
                    //  0  1  0
                    //  1 -4  1
                    //  0  1  0
                    int laplacian =
                        prevRow[x].PackedValue +
                        currRow[x - 1].PackedValue +
                        currRow[x + 1].PackedValue +
                        nextRow[x].PackedValue -
                        (4 * currRow[x].PackedValue);

                    // Welford's online variance algorithm (avoids two passes and overflow)
                    count++;
                    double delta = laplacian - mean;
                    mean += delta / count;
                    double delta2 = laplacian - mean;
                    m2 += delta * delta2;
                }
            }
        });

        return count > 1 ? m2 / (count - 1) : 0.0;
    }
}
