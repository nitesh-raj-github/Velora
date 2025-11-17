using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class UploadController : ControllerBase
{
    [HttpPost("video")]
    public async Task<IActionResult> UploadVideo(IFormFile file)
    {
        return await SaveFile(file, "videos");
    }

    [HttpPost("image")]
    public async Task<IActionResult> UploadImage(IFormFile file)
    {
        return await SaveFile(file, "images");
    }

    private async Task<IActionResult> SaveFile(IFormFile file, string folderName)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded.");

        var root = Path.Combine(Directory.GetCurrentDirectory(), $"wwwroot/{folderName}");
        if (!Directory.Exists(root))
            Directory.CreateDirectory(root);

        var filePath = Path.Combine(root, file.FileName);

        using (var stream = System.IO.File.Create(filePath))
        {
            await file.CopyToAsync(stream);
        }

        // Return URL: /videos/xxx.mp4 or /images/xxx.jpg
        var url = $"/{folderName}/{file.FileName}";
        return Ok(new { url });
    }
}
