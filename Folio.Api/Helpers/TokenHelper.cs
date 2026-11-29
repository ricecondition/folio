using System.Security.Cryptography;
using System.Text;

namespace Folio.Api.Helpers;

public static class TokenHelper
{
    private static readonly int _byteSize = 32;

    public static string NewToken()
    {
        return Convert.ToBase64String(RandomNumberGenerator.GetBytes(_byteSize)).TrimEnd('=').Replace('+', '-').Replace('/', '_');
    }

    public static string HashToken(string token)
    {
        byte[] tokenBytes = Encoding.UTF8.GetBytes(token);
        byte[] hashBytes = SHA256.HashData(tokenBytes);
        return Convert.ToHexString(hashBytes).ToLowerInvariant();
    }
}
