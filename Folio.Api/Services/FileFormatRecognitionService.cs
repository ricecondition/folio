namespace Folio.Api.Services;

public enum FileType
{
    Image,
    Pdf,
    Unsupported
}

public static class FileFormatRecognitionService
{
    public static FileType Detect(byte[] fileBytes)
    {
        if (fileBytes.Length >= 5 &&
            fileBytes[0] == 0x25 &&
            fileBytes[1] == 0x50 &&
            fileBytes[2] == 0x44 &&
            fileBytes[3] == 0x46 &&
            fileBytes[4] == 0x2D)
        {
            // %PDF-
            return FileType.Pdf;
        }

        if (fileBytes.Length >= 3 &&
            fileBytes[0] == 0xFF &&
            fileBytes[1] == 0xD8 &&
            fileBytes[2] == 0xFF)
        {
            // JPEG
            return FileType.Image;
        }

        if (fileBytes.Length >= 8 &&
            fileBytes[0] == 0x89 &&
            fileBytes[1] == 0x50 &&
            fileBytes[2] == 0x4E &&
            fileBytes[3] == 0x47 &&
            fileBytes[4] == 0x0D &&
            fileBytes[5] == 0x0A &&
            fileBytes[6] == 0x1A &&
            fileBytes[7] == 0x0A)
        {
            // PNG
            return FileType.Image;
        }

        if (fileBytes.Length >= 6 &&
            (System.Text.Encoding.ASCII.GetString(fileBytes, 0, 6) == "GIF87a" ||
             System.Text.Encoding.ASCII.GetString(fileBytes, 0, 6) == "GIF89a"))
        {
            // GIF
            return FileType.Image;
        }

        if (fileBytes.Length >= 12 &&
            fileBytes[0] == 0x52 &&
            fileBytes[1] == 0x49 &&
            fileBytes[2] == 0x46 &&
            fileBytes[3] == 0x46 &&
            fileBytes[8] == 0x57 &&
            fileBytes[9] == 0x45 &&
            fileBytes[10] == 0x42 &&
            fileBytes[11] == 0x50)
        {
            // WEBP
            return FileType.Image;
        }

        return FileType.Unsupported;
    }
}